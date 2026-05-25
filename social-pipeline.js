'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const https = require('https');
const os = require('os');
const crypto = require('crypto');

const TEMP_DIR = path.join(os.tmpdir(), 'social-video');

const jobs = new Map();

function createJob() {
  const jobId = crypto.randomUUID();
  jobs.set(jobId, { status: 'pending', step: 'waiting', progress: 0 });
  return jobId;
}

function updateJob(jobId, updates) {
  const job = jobs.get(jobId);
  if (job) jobs.set(jobId, { ...job, ...updates });
}

function getJob(jobId) {
  return jobs.get(jobId) || null;
}

async function concatenateClips(clipPaths, outputPath) {
  if (clipPaths.length === 1) {
    fs.copyFileSync(clipPaths[0], outputPath);
    return;
  }
  const inputs = clipPaths.flatMap((p) => ['-i', p]);
  const filterInputs = clipPaths.map((_, i) => `[${i}:v][${i}:a]`).join('');
  await runFfmpeg([
    ...inputs,
    '-filter_complex', `${filterInputs}concat=n=${clipPaths.length}:v=1:a=1[v][a]`,
    '-map', '[v]', '-map', '[a]',
    '-c:v', 'libx264', '-crf', '23', '-preset', 'fast',
    '-c:a', 'aac',
    '-y', outputPath,
  ]);
}

// clipPaths: array of one or more clip paths in playback order
async function processVideo(jobId, clipPaths, contentType, details) {
  const jobDir = path.join(TEMP_DIR, jobId);
  fs.mkdirSync(jobDir, { recursive: true });

  try {
    // Concatenate if multiple clips were provided
    const inputPath = path.join(jobDir, 'input.mp4');
    if (Array.isArray(clipPaths) && clipPaths.length > 1) {
      updateJob(jobId, { status: 'processing', step: 'combining-clips', progress: 5 });
      await concatenateClips(clipPaths, inputPath);
    } else {
      const src = Array.isArray(clipPaths) ? clipPaths[0] : clipPaths;
      if (src !== inputPath) fs.copyFileSync(src, inputPath);
    }

    updateJob(jobId, { status: 'processing', step: 'extracting-audio', progress: 10 });
    const audioPath = path.join(jobDir, 'audio.m4a');
    await runFfmpeg([
      '-i', inputPath,
      '-vn', '-acodec', 'aac', '-ar', '16000', '-ac', '1',
      '-y', audioPath,
    ]);

    updateJob(jobId, { step: 'transcribing', progress: 22 });
    const transcript = await transcribeAudio(audioPath);

    updateJob(jobId, { step: 'generating-subtitles', progress: 35 });
    const srtPath = path.join(jobDir, 'subtitles.srt');
    const srtContent = generateSRT(transcript.segments || []);
    fs.writeFileSync(srtPath, srtContent);

    updateJob(jobId, { step: 'processing-vertical', progress: 45 });
    const verticalPath = path.join(jobDir, 'vertical.mp4');
    await encodeFormat(inputPath, srtPath, srtContent, verticalPath, 1080, 1920);

    updateJob(jobId, { step: 'processing-square', progress: 62 });
    const squarePath = path.join(jobDir, 'square.mp4');
    await encodeFormat(inputPath, srtPath, srtContent, squarePath, 1080, 1080);

    updateJob(jobId, { step: 'processing-horizontal', progress: 76 });
    const horizontalPath = path.join(jobDir, 'horizontal.mp4');
    await encodeFormat(inputPath, srtPath, srtContent, horizontalPath, 1920, 1080);

    const thumbPath = path.join(jobDir, 'thumb.jpg');
    await runFfmpeg(['-i', verticalPath, '-ss', '00:00:03', '-vframes', '1', '-y', thumbPath]).catch(() => {});

    updateJob(jobId, { step: 'generating-copy', progress: 86 });
    const copy = await generateCopy(transcript.text || '', contentType, details);

    updateJob(jobId, {
      status: 'done',
      step: 'complete',
      progress: 100,
      result: {
        transcript: transcript.text || '',
        hasSubs: Boolean(srtContent.trim()),
        copy,
        thumb: fs.existsSync(thumbPath) ? 'thumb.jpg' : null,
        formats: {
          vertical: 'vertical.mp4',
          square: 'square.mp4',
          horizontal: 'horizontal.mp4',
        },
      },
    });
  } catch (err) {
    updateJob(jobId, { status: 'error', step: 'error', error: err.message, progress: 0 });
  }
}

async function encodeFormat(input, srtPath, srtContent, output, w, h) {
  const scaleAndCrop = `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`;

  if (srtContent.trim()) {
    const marginV = h >= 1920 ? 80 : 40;
    const fontSize = h >= 1920 ? 22 : 18;
    const esc = srtPath.replace(/\\/g, '/').replace(/'/g, "\\'").replace(/\[/g, '\\[').replace(/\]/g, '\\]');
    const style = `FontName=Arial,FontSize=${fontSize},PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,Outline=2,Shadow=1,Bold=1,MarginV=${marginV}`;
    try {
      await runFfmpeg([
        '-i', input,
        '-vf', `${scaleAndCrop},subtitles='${esc}':force_style='${style}'`,
        '-c:v', 'libx264', '-crf', '23', '-preset', 'fast',
        '-c:a', 'aac', '-b:a', '128k',
        '-movflags', '+faststart',
        '-y', output,
      ]);
      return;
    } catch {
      // Fall through to encode without subtitles
    }
  }

  await runFfmpeg([
    '-i', input,
    '-vf', scaleAndCrop,
    '-c:v', 'libx264', '-crf', '23', '-preset', 'fast',
    '-c:a', 'aac', '-b:a', '128k',
    '-movflags', '+faststart',
    '-y', output,
  ]);
}

async function transcribeAudio(audioPath) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return { text: '', segments: [] };

  const fileBuffer = fs.readFileSync(audioPath);
  const boundary = `----WB${crypto.randomUUID().replace(/-/g, '')}`;
  const CRLF = '\r\n';

  const head = Buffer.from([
    `--${boundary}${CRLF}`,
    `Content-Disposition: form-data; name="file"; filename="audio.m4a"${CRLF}`,
    `Content-Type: audio/mp4${CRLF}${CRLF}`,
  ].join(''));
  const tail = Buffer.from([
    `${CRLF}--${boundary}${CRLF}`,
    `Content-Disposition: form-data; name="model"${CRLF}${CRLF}whisper-1`,
    `${CRLF}--${boundary}${CRLF}`,
    `Content-Disposition: form-data; name="response_format"${CRLF}${CRLF}verbose_json`,
    `${CRLF}--${boundary}--${CRLF}`,
  ].join(''));
  const body = Buffer.concat([head, fileBuffer, tail]);

  return new Promise((resolve) => {
    const req = https.request({
      hostname: 'api.openai.com',
      path: '/v1/audio/transcriptions',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': `multipart/form-data; boundary=${boundary}`,
        'Content-Length': body.length,
      },
    }, (res) => {
      let data = '';
      res.on('data', (c) => { data += c; });
      res.on('end', () => {
        try {
          const p = JSON.parse(data);
          resolve({ text: p.text || '', segments: p.segments || [] });
        } catch {
          resolve({ text: '', segments: [] });
        }
      });
    });
    req.on('error', () => resolve({ text: '', segments: [] }));
    req.write(body);
    req.end();
  });
}

function generateSRT(segments) {
  if (!segments.length) return '';
  return segments.map((seg, i) => {
    const start = toSRTTime(seg.start || 0);
    const end = toSRTTime(seg.end || (seg.start || 0) + 2);
    return `${i + 1}\n${start} --> ${end}\n${(seg.text || '').trim()}`;
  }).join('\n\n');
}

function toSRTTime(s) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  const ms = Math.round((s - Math.floor(s)) * 1000);
  return `${pad2(h)}:${pad2(m)}:${pad2(sec)},${String(ms).padStart(3, '0')}`;
}

function pad2(n) { return String(n).padStart(2, '0'); }

async function generateCopy(transcript, contentType, details) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return buildFallbackCopy(contentType, details);

  const ctx = buildContextString(contentType, details);
  const prompt = `You are a social media expert for a luxury Florida real estate and lifestyle brand.

Content type: ${contentType}
${ctx}
Video transcript: ${transcript.slice(0, 2000) || '(no transcript available)'}

Return ONLY valid JSON matching this exact shape — no extra text:
{
  "tiktok": { "caption": "...", "hashtags": ["#tag"] },
  "instagram_reels": { "caption": "...", "hashtags": ["#tag"] },
  "instagram_feed": { "caption": "...", "hashtags": ["#tag"] },
  "youtube": { "title": "...", "description": "...", "tags": ["tag"] },
  "facebook": { "caption": "..." }
}

Platform guidelines:
- TikTok: casual hook, under 150 chars, high energy, trending feel
- Instagram Reels: aspirational, 150-200 chars, lifestyle-forward
- Instagram Feed: polished and professional, 200-300 chars
- YouTube: SEO title under 60 chars, description 200-400 chars, 10-15 plain tags (no #)
- Facebook: conversational, community-focused, 200-300 chars
- All: Florida luxury angle, 10-15 hashtags per platform mixing broad and niche
- Property tours: weave in address/price/features if provided
- Golf content: highlight course prestige and Florida golf lifestyle
- Lifestyle: aspirational Florida living`;

  return new Promise((resolve) => {
    const body = JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const req = https.request({
      hostname: 'api.openai.com',
      path: '/v1/chat/completions',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    }, (res) => {
      let data = '';
      res.on('data', (c) => { data += c; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          const content = parsed.choices?.[0]?.message?.content || '';
          resolve(JSON.parse(content));
        } catch {
          resolve(buildFallbackCopy(contentType, details));
        }
      });
    });
    req.on('error', () => resolve(buildFallbackCopy(contentType, details)));
    req.write(body);
    req.end();
  });
}

function buildContextString(contentType, details) {
  if (contentType === 'property') {
    return [
      details.address && `Address: ${details.address}`,
      details.price && `Price: ${details.price}`,
      details.beds && `Beds: ${details.beds}`,
      details.baths && `Baths: ${details.baths}`,
      details.features && `Key features: ${details.features}`,
    ].filter(Boolean).join('\n');
  }
  if (contentType === 'golf') return details.course ? `Golf course: ${details.course}` : '';
  return details.description || '';
}

function buildFallbackCopy(contentType, details) {
  const isProperty = contentType === 'property';
  const isGolf = contentType === 'golf';
  const baseTags = isProperty
    ? ['#LuxuryRealEstate', '#FloridaHomes', '#DreamHome', '#FloridaLiving', '#RealEstate', '#LuxuryHomes', '#HomeTour', '#ForSale', '#Florida', '#LuxuryLife']
    : isGolf
    ? ['#FloridaGolf', '#GolfLife', '#Golf', '#GolfCourse', '#LuxuryGolf', '#FloridaLiving', '#GolfersOfInstagram', '#Golf', '#GolfSwing', '#LuxuryLifestyle']
    : ['#FloridaLiving', '#LuxuryLifestyle', '#Florida', '#LuxuryLife', '#FloridaLife', '#SunshineState', '#LuxuryLiving', '#Lifestyle', '#FloridaStyle', '#Dream'];

  const subject = isProperty ? (details.address || 'this stunning property') : isGolf ? (details.course || 'this incredible course') : 'Florida living';

  return {
    tiktok: { caption: `Florida living at its finest ✨ ${isProperty ? "This one won't last long!" : isGolf ? 'Golf goals unlocked 🏌️' : 'The lifestyle you deserve 🌴'}`, hashtags: baseTags },
    instagram_reels: { caption: `Discover the ultimate Florida ${isProperty ? 'home' : isGolf ? 'golf experience' : 'lifestyle'}. ${isProperty ? 'DM for details.' : 'Double tap if this is your vibe.'}`, hashtags: baseTags },
    instagram_feed: { caption: `Experience the best of Florida. ${isProperty ? `${subject} is ready for its new owners — contact us to schedule your private showing.` : `${subject} — because life is better in Florida.`}`, hashtags: baseTags },
    youtube: {
      title: isProperty ? `Luxury Florida Home Tour${details.address ? ` | ${details.address}` : ''}` : isGolf ? `Florida Golf${details.course ? ` | ${details.course}` : ''}` : 'Florida Luxury Lifestyle',
      description: `Explore ${subject} in beautiful Florida. ${isProperty ? 'Contact us for more information or to schedule a private showing.' : 'Florida offers the ultimate luxury lifestyle — see it for yourself.'}`,
      tags: isProperty ? ['Florida Real Estate', 'Luxury Homes', 'Property Tour', 'Florida Living', 'Home Tour'] : isGolf ? ['Florida Golf', 'Golf Course', 'Golf Life', 'Luxury Golf', 'Florida'] : ['Florida Lifestyle', 'Luxury Living', 'Florida', 'Luxury Lifestyle'],
    },
    facebook: { caption: `Check out ${subject} in Florida! ${isProperty ? 'Contact us today to learn more about this incredible opportunity.' : 'Florida living at its absolute finest — come see what you\'re missing.'}` },
  };
}

function runFfmpeg(args) {
  return new Promise((resolve, reject) => {
    const proc = spawn('ffmpeg', args);
    let stderr = '';
    proc.stderr.on('data', (d) => { stderr += d; });
    proc.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited ${code}: ${stderr.slice(-400)}`));
    });
    proc.on('error', (e) => reject(new Error(`ffmpeg not found — install ffmpeg and add to PATH (${e.message})`)));
  });
}

module.exports = { createJob, updateJob, getJob, processVideo, TEMP_DIR };
