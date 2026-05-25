'use strict';
const https = require('https');
const fs = require('fs');
const path = require('path');

async function postToInstagram(videoPath, caption, type = 'reels') {
  const token = process.env.META_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;
  const publicUrl = process.env.PUBLIC_BASE_URL;
  if (!token || !userId) throw new Error('Set META_ACCESS_TOKEN and INSTAGRAM_USER_ID in .env');
  if (!publicUrl) throw new Error('Set PUBLIC_BASE_URL in .env (the publicly accessible URL of this server)');

  const jobId = path.basename(path.dirname(videoPath));
  const videoUrl = `${publicUrl}/api/social/files/${jobId}/${path.basename(videoPath)}`;

  const container = await graphPost(`/${userId}/media`, {
    video_url: videoUrl,
    caption,
    media_type: type === 'reels' ? 'REELS' : 'VIDEO',
    ...(type === 'reels' ? { share_to_feed: 'true' } : {}),
    access_token: token,
  });
  if (!container.id) throw new Error(`Instagram container failed: ${JSON.stringify(container.error || container)}`);

  // Poll until Meta finishes processing (up to 3 min)
  for (let i = 0; i < 36; i++) {
    await sleep(5000);
    const s = await graphGet(`/${container.id}`, { fields: 'status_code', access_token: token });
    if (s.status_code === 'FINISHED') break;
    if (s.status_code === 'ERROR') throw new Error('Instagram video processing failed');
    if (i === 35) throw new Error('Instagram timed out after 3 minutes');
  }

  return graphPost(`/${userId}/media_publish`, { creation_id: container.id, access_token: token });
}

async function postToFacebook(videoPath, caption) {
  const token = process.env.META_ACCESS_TOKEN;
  const pageId = process.env.FACEBOOK_PAGE_ID;
  const publicUrl = process.env.PUBLIC_BASE_URL;
  if (!token || !pageId) throw new Error('Set META_ACCESS_TOKEN and FACEBOOK_PAGE_ID in .env');
  if (!publicUrl) throw new Error('Set PUBLIC_BASE_URL in .env (the publicly accessible URL of this server)');

  const jobId = path.basename(path.dirname(videoPath));
  const videoUrl = `${publicUrl}/api/social/files/${jobId}/${path.basename(videoPath)}`;

  return graphPost(`/${pageId}/videos`, {
    file_url: videoUrl,
    description: caption,
    access_token: token,
  });
}

async function postToYouTube(videoPath, title, description, tags) {
  const clientId = process.env.YOUTUBE_CLIENT_ID;
  const clientSecret = process.env.YOUTUBE_CLIENT_SECRET;
  const refreshToken = process.env.YOUTUBE_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error('Set YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, YOUTUBE_REFRESH_TOKEN in .env');
  }

  const { access_token } = await refreshYouTubeToken(clientId, clientSecret, refreshToken);
  const fileSize = fs.statSync(videoPath).size;
  const metadata = {
    snippet: { title, description, tags: tags || [], categoryId: '22' },
    status: { privacyStatus: 'public' },
  };

  const uploadUrl = await initYouTubeUpload(access_token, metadata, fileSize);
  return streamPut(uploadUrl, videoPath, fileSize, { 'Content-Type': 'video/mp4' });
}

async function postToTikTok(videoPath, caption) {
  const accessToken = process.env.TIKTOK_ACCESS_TOKEN;
  if (!accessToken) throw new Error('Set TIKTOK_ACCESS_TOKEN in .env');

  const fileSize = fs.statSync(videoPath).size;
  const body = JSON.stringify({
    post_info: {
      title: caption.slice(0, 150),
      privacy_level: 'PUBLIC_TO_EVERYONE',
      disable_duet: false,
      disable_comment: false,
      disable_stitch: false,
    },
    source_info: {
      source: 'FILE_UPLOAD',
      video_size: fileSize,
      chunk_size: fileSize,
      total_chunk_count: 1,
    },
  });

  const init = await tiktokPost('/v2/post/publish/video/init/', body, accessToken);
  if (!init.data?.upload_url) throw new Error(`TikTok init failed: ${JSON.stringify(init.error || init)}`);

  await streamPut(init.data.upload_url, videoPath, fileSize, {
    'Content-Type': 'video/mp4',
    'Content-Range': `bytes 0-${fileSize - 1}/${fileSize}`,
  });
  return { publish_id: init.data.publish_id };
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function graphPost(apiPath, params) {
  const body = new URLSearchParams(params).toString();
  return jsonRequest({
    hostname: 'graph.facebook.com',
    path: `/v20.0${apiPath}`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Length': Buffer.byteLength(body),
    },
  }, body);
}

function graphGet(apiPath, params) {
  const qs = new URLSearchParams(params).toString();
  return new Promise((resolve, reject) => {
    https.get(`https://graph.facebook.com/v20.0${apiPath}?${qs}`, (res) => {
      let data = '';
      res.on('data', (c) => { data += c; });
      res.on('end', () => { try { resolve(JSON.parse(data)); } catch { reject(new Error('Graph API invalid JSON')); } });
    }).on('error', reject);
  });
}

function refreshYouTubeToken(clientId, clientSecret, refreshToken) {
  const body = new URLSearchParams({
    client_id: clientId, client_secret: clientSecret,
    refresh_token: refreshToken, grant_type: 'refresh_token',
  }).toString();
  return jsonRequest({
    hostname: 'oauth2.googleapis.com',
    path: '/token',
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Content-Length': Buffer.byteLength(body) },
  }, body);
}

function initYouTubeUpload(accessToken, metadata, fileSize) {
  const body = JSON.stringify(metadata);
  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'www.googleapis.com',
      path: '/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
        'X-Upload-Content-Type': 'video/mp4',
        'X-Upload-Content-Length': fileSize,
      },
    }, (res) => {
      if (res.statusCode === 200) {
        resolve(res.headers.location);
      } else {
        let data = '';
        res.on('data', (c) => { data += c; });
        res.on('end', () => reject(new Error(`YouTube upload init failed (${res.statusCode}): ${data.slice(0, 200)}`)));
      }
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function streamPut(uploadUrl, filePath, fileSize, headers = {}) {
  const url = new URL(uploadUrl);
  return new Promise((resolve, reject) => {
    const req = https.request(
      { hostname: url.hostname, path: url.pathname + url.search, method: 'PUT', headers: { 'Content-Length': fileSize, ...headers } },
      (res) => {
        let data = '';
        res.on('data', (c) => { data += c; });
        res.on('end', () => { try { resolve(JSON.parse(data)); } catch { resolve({ status: res.statusCode }); } });
      },
    );
    req.on('error', reject);
    fs.createReadStream(filePath).pipe(req);
  });
}

function tiktokPost(apiPath, body, accessToken) {
  return jsonRequest({
    hostname: 'open.tiktokapis.com',
    path: apiPath,
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json; charset=UTF-8',
      'Content-Length': Buffer.byteLength(body),
    },
  }, body);
}

function jsonRequest(options, body = null) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (c) => { data += c; });
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch { reject(new Error(`Invalid JSON response: ${data.slice(0, 200)}`)); }
      });
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

module.exports = { postToInstagram, postToFacebook, postToYouTube, postToTikTok };
