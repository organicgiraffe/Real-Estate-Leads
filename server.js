const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");

const rootDir = __dirname;
const port = Number(process.env.PORT || 4173);

loadDotEnv(path.join(rootDir, ".env"));

const pipeline = require("./social-pipeline");
const poster = require("./social-poster");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

const samplePublicAuctions = [
  {
    id: "hillsborough-2026-05-22-001",
    address: "1208 East Frierson Avenue",
    city: "Tampa",
    state: "FL",
    zipCode: "33602",
    county: "Hillsborough",
    status: "Scheduled foreclosure sale",
    leadType: "auction",
    auctionDate: "2026-05-22",
    foreclosureDate: "",
    caseNumber: "2025-CA-008314",
    openingBid: "247000",
    sourceName: "Hillsborough County foreclosure auction calendar",
    sourceUrl: "https://www.hillsborough.realforeclose.com",
  },
  {
    id: "pinellas-2026-05-29-001",
    address: "1835 10th Street North",
    city: "St. Petersburg",
    state: "FL",
    zipCode: "33701",
    county: "Pinellas",
    status: "Scheduled foreclosure sale",
    leadType: "auction",
    auctionDate: "2026-05-29",
    foreclosureDate: "",
    caseNumber: "2025-CA-003219",
    openingBid: "318000",
    sourceName: "Pinellas County foreclosure auction calendar",
    sourceUrl: "https://www.pinellas.realforeclose.com",
  },
  {
    id: "sarasota-2026-06-02-001",
    address: "1735 Bay Street",
    city: "Sarasota",
    state: "FL",
    zipCode: "34236",
    county: "Sarasota",
    status: "Scheduled foreclosure sale",
    leadType: "auction",
    auctionDate: "2026-06-02",
    foreclosureDate: "",
    caseNumber: "2025-CA-001774",
    openingBid: "431000",
    sourceName: "Sarasota County foreclosure auction calendar",
    sourceUrl: "https://www.sarasota.realforeclose.com",
  },
  {
    id: "manatee-2026-06-09-001",
    address: "2215 8th Avenue West",
    city: "Bradenton",
    state: "FL",
    zipCode: "34205",
    county: "Manatee",
    status: "Scheduled foreclosure sale",
    leadType: "auction",
    auctionDate: "2026-06-09",
    foreclosureDate: "",
    caseNumber: "2025-CA-002408",
    openingBid: "276000",
    sourceName: "Manatee County foreclosure auction calendar",
    sourceUrl: "https://www.manatee.realforeclose.com",
  },
  {
    id: "miami-2026-05-21-001",
    address: "92 Southwest 3rd Street",
    city: "Miami",
    state: "FL",
    zipCode: "33131",
    county: "Miami-Dade",
    status: "Scheduled foreclosure sale",
    leadType: "auction",
    auctionDate: "2026-05-21",
    foreclosureDate: "",
    caseNumber: "2025-CA-004218",
    openingBid: "382000",
    sourceName: "Miami-Dade Clerk foreclosure sale calendar",
    sourceUrl: "https://www.miamidade.realforeclose.com",
  },
  {
    id: "miami-2026-06-04-001",
    address: "1451 Brickell Avenue",
    city: "Miami",
    state: "FL",
    zipCode: "33131",
    county: "Miami-Dade",
    status: "Scheduled foreclosure sale",
    leadType: "auction",
    auctionDate: "2026-06-04",
    foreclosureDate: "",
    caseNumber: "2025-CA-007104",
    openingBid: "615000",
    sourceName: "Miami-Dade Clerk foreclosure sale calendar",
    sourceUrl: "https://www.miamidade.realforeclose.com",
  },
  {
    id: "broward-2026-05-28-001",
    address: "101 South Fort Lauderdale Beach Boulevard",
    city: "Fort Lauderdale",
    state: "FL",
    zipCode: "33316",
    county: "Broward",
    status: "Foreclosure filing",
    leadType: "foreclosure",
    auctionDate: "",
    foreclosureDate: "2026-05-28",
    caseNumber: "CACE-26-001842",
    openingBid: "",
    sourceName: "Broward Clerk court records",
    sourceUrl: "https://www.browardclerk.org",
  },
  {
    id: "orange-2026-05-26-001",
    address: "55 West Church Street",
    city: "Orlando",
    state: "FL",
    zipCode: "32801",
    county: "Orange",
    status: "Scheduled foreclosure sale",
    leadType: "auction",
    auctionDate: "2026-05-26",
    foreclosureDate: "",
    caseNumber: "2025-CA-006711",
    openingBid: "289000",
    sourceName: "Orange County Clerk foreclosure sales",
    sourceUrl: "https://www.myorangeclerk.com",
  },
];

const floridaCountySources = {
  "33131": {
    county: "Miami-Dade",
    auctionUrl: "https://www.miamidade.realforeclose.com",
    clerkUrl: "https://www.miamidadeclerk.gov",
  },
  "33316": {
    county: "Broward",
    auctionUrl: "https://www.broward.realforeclose.com",
    clerkUrl: "https://www.browardclerk.org",
  },
  "32801": {
    county: "Orange",
    auctionUrl: "https://www.myorangeclerk.com",
    clerkUrl: "https://www.myorangeclerk.com",
  },
};

const focusCountySources = {
  Hillsborough: {
    county: "Hillsborough",
    auctionUrl: "https://www.hillsborough.realforeclose.com",
    clerkUrl: "https://www.hillsclerk.com",
  },
  Pinellas: {
    county: "Pinellas",
    auctionUrl: "https://www.pinellas.realforeclose.com",
    clerkUrl: "https://www.pinellasclerk.org",
  },
  Sarasota: {
    county: "Sarasota",
    auctionUrl: "https://www.sarasota.realforeclose.com",
    clerkUrl: "https://www.sarasotaclerk.com",
  },
  Manatee: {
    county: "Manatee",
    auctionUrl: "https://www.manatee.realforeclose.com",
    clerkUrl: "https://www.manateeclerk.com",
  },
  Collier: {
    county: "Collier",
    auctionUrl: "https://cms.collierclerk.com",
    clerkUrl: "https://www.collierclerk.com/court-divisions/civil-court/foreclosures/foreclosure-sales/",
    adapter: "collierClerk",
  },
};

const focusMarketCountyMap = {
  hillsborough: "Hillsborough",
  pinellas: "Pinellas",
  sarasota: "Sarasota",
  manatee: "Manatee",
  venice: "Sarasota",
  naples: "Collier",
};

const focusMarketZipMap = {
  venice: new Set(["34275", "34285", "34292", "34293"]),
  naples: new Set(["34102", "34103", "34104", "34105", "34108", "34109", "34110", "34112", "34113", "34114", "34116", "34117", "34119", "34120"]),
};

const focusZipCountyMap = new Map(
  [
    ["Hillsborough", ["33510", "33511", "33527", "33534", "33547", "33548", "33549", "33556", "33558", "33559", "33563", "33565", "33566", "33567", "33569", "33570", "33572", "33573", "33578", "33579", "33584", "33592", "33594", "33596", "33598", "33602", "33603", "33604", "33605", "33606", "33607", "33609", "33610", "33611", "33612", "33613", "33614", "33615", "33616", "33617", "33618", "33619", "33620", "33621", "33624", "33625", "33626", "33629", "33634", "33635", "33637", "33647"]],
    ["Pinellas", ["33701", "33702", "33703", "33704", "33705", "33706", "33707", "33708", "33709", "33710", "33711", "33712", "33713", "33714", "33715", "33716", "33755", "33756", "33759", "33760", "33761", "33762", "33763", "33764", "33765", "33767", "33770", "33771", "33772", "33773", "33774", "33776", "33777", "33778", "33781", "33782", "34677", "34683", "34684", "34685", "34688", "34689", "34695", "34698"]],
    ["Sarasota", ["34228", "34229", "34230", "34231", "34232", "34233", "34234", "34235", "34236", "34237", "34238", "34239", "34240", "34241", "34242", "34243", "34275", "34285", "34286", "34287", "34288", "34289", "34292", "34293"]],
    ["Manatee", ["34201", "34202", "34203", "34204", "34205", "34206", "34207", "34208", "34209", "34210", "34211", "34212", "34215", "34216", "34217", "34219", "34221", "34222"]],
  ].flatMap(([county, zips]) => zips.map((zip) => [zip, county])),
);

http
  .createServer(async (request, response) => {
    try {
      const url = new URL(request.url, `http://${request.headers.host}`);

      if (url.pathname === "/api/health") {
        sendJson(response, 200, getHealthPayload());
        return;
      }

      // ── Social media automation routes ──────────────────────────────

      // Create job (multi-clip flow step 1)
      if (url.pathname === "/api/social/job" && request.method === "POST") {
        const jobId = pipeline.createJob();
        const jobDir = path.join(pipeline.TEMP_DIR, jobId);
        fs.mkdirSync(jobDir, { recursive: true });
        sendJson(response, 200, { jobId });
        return;
      }

      // Upload a single clip into an existing job (multi-clip flow step 2)
      const clipMatch = url.pathname.match(/^\/api\/social\/clip\/([a-zA-Z0-9-]+)\/(\d+)$/);
      if (clipMatch && request.method === "POST") {
        await handleClipUpload(clipMatch[1], Number(clipMatch[2]), request, response);
        return;
      }

      // Start processing once all clips are uploaded (multi-clip flow step 3)
      const processMatch = url.pathname.match(/^\/api\/social\/process\/([a-zA-Z0-9-]+)$/);
      if (processMatch && request.method === "POST") {
        await handleStartProcess(processMatch[1], request, response);
        return;
      }

      // Single-file legacy upload (kept for compatibility)
      if (url.pathname === "/api/social/upload" && request.method === "POST") {
        await handleSocialUpload(request, response);
        return;
      }

      const statusMatch = url.pathname.match(/^\/api\/social\/status\/([a-zA-Z0-9-]+)$/);
      if (statusMatch) {
        const job = pipeline.getJob(statusMatch[1]);
        sendJson(response, job ? 200 : 404, job || { error: "Job not found" });
        return;
      }

      const fileMatch = url.pathname.match(/^\/api\/social\/files\/([a-zA-Z0-9-]+)\/([a-zA-Z0-9._-]+)$/);
      if (fileMatch) {
        serveSocialFile(fileMatch[1], fileMatch[2], response);
        return;
      }

      if (url.pathname === "/api/social/post" && request.method === "POST") {
        await handleSocialPost(request, response);
        return;
      }
      // ────────────────────────────────────────────────────────────────

      if (url.pathname === "/api/leads") {
        const leads = await fetchStellarLeads(url.searchParams);
        sendJson(response, 200, {
          source: `Fetched from ${process.env.STELLAR_PROVIDER || "Stellar RESO API"}`,
          leads,
        });
        return;
      }

      if (url.pathname === "/api/public-auctions") {
        const payload = await fetchPublicAuctionLeads(url.searchParams);
        sendJson(response, 200, payload);
        return;
      }

      serveStatic(url.pathname, response);
    } catch (error) {
      sendJson(response, error.statusCode || 500, { error: error.message || "Server error" });
    }
  })
  .listen(port, () => {
    console.log(`Real Estate Lead Finder running at http://localhost:${port}`);
  });

async function handleClipUpload(jobId, index, request, response) {
  const job = pipeline.getJob(jobId);
  if (!job) { sendJson(response, 404, { error: "Job not found" }); return; }

  const jobDir = path.join(pipeline.TEMP_DIR, jobId);
  const clipPath = path.join(jobDir, `clip-${index}.mp4`);

  try {
    await streamToFile(request, clipPath);
    sendJson(response, 200, { ok: true, index });
  } catch (err) {
    sendJson(response, 500, { error: err.message });
  }
}

async function handleStartProcess(jobId, request, response) {
  const job = pipeline.getJob(jobId);
  if (!job) { sendJson(response, 404, { error: "Job not found" }); return; }

  const body = await readBody(request);
  let payload;
  try { payload = JSON.parse(body); } catch { sendJson(response, 400, { error: "Invalid JSON" }); return; }

  const { contentType = "property", details = {}, clipCount = 1, clipOrder } = payload;
  const jobDir = path.join(pipeline.TEMP_DIR, jobId);

  // Resolve clip paths in the requested order
  const order = clipOrder || Array.from({ length: clipCount }, (_, i) => i);
  const clipPaths = order.map((i) => path.join(jobDir, `clip-${i}.mp4`));

  const missing = clipPaths.filter((p) => !fs.existsSync(p));
  if (missing.length) {
    sendJson(response, 400, { error: `Missing clips: ${missing.map((p) => path.basename(p)).join(", ")}` });
    return;
  }

  pipeline.updateJob(jobId, { status: "processing", step: "queued", progress: 2 });
  setImmediate(() => pipeline.processVideo(jobId, clipPaths, contentType, details).catch(console.error));
  sendJson(response, 200, { ok: true });
}

async function handleSocialUpload(request, response) {
  const jobId = pipeline.createJob();
  const jobDir = path.join(pipeline.TEMP_DIR, jobId);
  fs.mkdirSync(jobDir, { recursive: true });
  const inputPath = path.join(jobDir, "input.mp4");

  const contentType = request.headers["x-content-type"] || "property";
  let details = {};
  try { details = JSON.parse(request.headers["x-details"] || "{}"); } catch {}

  pipeline.updateJob(jobId, { status: "processing", step: "uploading", progress: 2 });

  try {
    await streamToFile(request, inputPath);
    pipeline.updateJob(jobId, { step: "queued", progress: 8 });
    setImmediate(() => pipeline.processVideo(jobId, inputPath, contentType, details).catch(console.error));
    sendJson(response, 200, { jobId });
  } catch (err) {
    pipeline.updateJob(jobId, { status: "error", error: err.message });
    sendJson(response, 500, { error: err.message });
  }
}

function streamToFile(readable, filePath) {
  return new Promise((resolve, reject) => {
    const write = fs.createWriteStream(filePath);
    readable.pipe(write);
    write.on("finish", resolve);
    write.on("error", reject);
    readable.on("error", reject);
  });
}

function serveSocialFile(jobId, filename, response) {
  if (!/^[a-zA-Z0-9._-]+$/.test(filename)) { sendJson(response, 400, { error: "Invalid filename" }); return; }
  const filePath = path.join(pipeline.TEMP_DIR, jobId, filename);
  const safeTempDir = pipeline.TEMP_DIR;
  if (!filePath.startsWith(safeTempDir)) { sendJson(response, 403, { error: "Forbidden" }); return; }

  fs.stat(filePath, (err, stat) => {
    if (err) { sendJson(response, 404, { error: "File not found" }); return; }
    const ext = path.extname(filename);
    const mime = mimeTypes[ext] || "application/octet-stream";
    response.writeHead(200, {
      "Content-Type": mime,
      "Content-Length": stat.size,
      "Accept-Ranges": "bytes",
    });
    fs.createReadStream(filePath).pipe(response);
  });
}

async function handleSocialPost(request, response) {
  const body = await readBody(request);
  let payload;
  try { payload = JSON.parse(body); } catch { sendJson(response, 400, { error: "Invalid JSON" }); return; }

  const { jobId, platforms = [], captions = {} } = payload;
  if (!jobId || !platforms.length) { sendJson(response, 400, { error: "jobId and platforms required" }); return; }

  const job = pipeline.getJob(jobId);
  if (!job || job.status !== "done") { sendJson(response, 400, { error: "Job not ready" }); return; }

  const formats = job.result.formats;
  const jobDir = path.join(pipeline.TEMP_DIR, jobId);

  const results = await Promise.all(platforms.map(async (platform) => {
    try {
      let result;
      switch (platform) {
        case "tiktok":
          result = await poster.postToTikTok(path.join(jobDir, formats.vertical), captions.tiktok || "");
          break;
        case "instagram_reels":
          result = await poster.postToInstagram(path.join(jobDir, formats.vertical), captions.instagram_reels || "", "reels");
          break;
        case "instagram_feed":
          result = await poster.postToInstagram(path.join(jobDir, formats.square), captions.instagram_feed || "", "feed");
          break;
        case "youtube":
          result = await poster.postToYouTube(
            path.join(jobDir, formats.vertical),
            captions.youtube?.title || "Florida Lifestyle",
            captions.youtube?.description || "",
            [],
          );
          break;
        case "facebook":
          result = await poster.postToFacebook(path.join(jobDir, formats.horizontal), captions.facebook || "");
          break;
        default:
          throw new Error(`Unknown platform: ${platform}`);
      }
      return { platform, success: true, result };
    } catch (err) {
      return { platform, success: false, error: err.message };
    }
  }));

  sendJson(response, 200, { results });
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => { body += chunk; });
    request.on("end", () => resolve(body));
    request.on("error", reject);
  });
}

function getHealthPayload() {
  return {
    configured: Boolean(process.env.STELLAR_API_BASE_URL && process.env.STELLAR_API_TOKEN),
    provider: process.env.STELLAR_PROVIDER || "",
    baseUrl: redactUrl(process.env.STELLAR_API_BASE_URL || ""),
  };
}

async function fetchStellarLeads(searchParams) {
  const baseUrl = process.env.STELLAR_API_BASE_URL;
  const token = process.env.STELLAR_API_TOKEN;

  if (!baseUrl || !token) {
    const error = new Error("Missing STELLAR_API_BASE_URL or STELLAR_API_TOKEN.");
    error.statusCode = 501;
    throw error;
  }

  const zip = cleanZip(searchParams.get("zip"));
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");
  const leadTypes = String(searchParams.get("leadTypes") || "expired")
    .split(",")
    .map((type) => type.trim())
    .filter(Boolean);

  if (!zip || !startDate || !endDate || leadTypes.length === 0) {
    const error = new Error("zip, startDate, endDate, and leadTypes are required.");
    error.statusCode = 400;
    throw error;
  }

  const batches = await Promise.all(
    leadTypes.map((leadType) => fetchLeadTypeBatch({ baseUrl, token, zip, startDate, endDate, leadType })),
  );

  return dedupeLeads(batches.flat()).sort((a, b) => getLeadDate(b).localeCompare(getLeadDate(a)));
}

async function fetchPublicAuctionLeads(searchParams) {
  const zip = cleanZip(searchParams.get("zip"));
  const market = cleanMarket(searchParams.get("market"));
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");
  const leadTypes = String(searchParams.get("leadTypes") || "auction,foreclosure")
    .split(",")
    .map((type) => type.trim())
    .filter(Boolean);

  if ((!zip && !market) || !startDate || !endDate || leadTypes.length === 0) {
    const error = new Error("zip or market, startDate, endDate, and leadTypes are required.");
    error.statusCode = 400;
    throw error;
  }

  const countyName = zip ? resolveFloridaCountyName(zip) : focusMarketCountyMap[market];
  const countySource = countyName ? focusCountySources[countyName] || resolveFloridaCountySource(zip) : resolveFloridaCountySource(zip);

  if (!countySource) {
    const error = new Error("Public auction source adapter not configured for this ZIP or market yet.");
    error.statusCode = 404;
    throw error;
  }

  const zipsToSearch = zip ? new Set([zip]) : getMarketZips(market);
  const realAuctionLeads = countySource.adapter === "collierClerk"
    ? await fetchCollierClerkLeads({ countySource, startDate, endDate, zipsToSearch })
    : await fetchRealForecloseLeads({
      countySource,
      startDate,
      endDate,
      zipsToSearch,
    });

  const leads = realAuctionLeads
    .filter((lead) => leadTypes.includes(lead.leadType))
    .sort((a, b) => getLeadDate(b).localeCompare(getLeadDate(a)));

  return {
    source: `${countySource.county} public records: ${countySource.auctionUrl}`,
    countySource,
    leads,
  };
}

async function fetchRealForecloseLeads({ countySource, startDate, endDate, zipsToSearch }) {
  const leads = [];

  for (const saleDate of listDates(startDate, endDate)) {
    const auctionDate = toRealForecloseDate(saleDate);
    const previewPath = `/index.cfm?zaction=AUCTION&Zmethod=PREVIEW&AuctionDate=${auctionDate}`;
    const preview = await requestRealForeclose(countySource.auctionUrl, previewPath);
    const updatePath = `/index.cfm?zaction=AUCTION&Zmethod=UPDATE&FNC=LOAD&AREA=W&PageDir=0&doR=1&bypassPage=1`;
    const update = await requestRealForeclose(countySource.auctionUrl, updatePath, {
      cookie: preview.cookie,
      referer: `${countySource.auctionUrl}${previewPath}`,
    });
    const rows = parseRealForecloseItems(update.body, countySource, saleDate);
    leads.push(...rows.filter((lead) => zipsToSearch.has(cleanZip(lead.zipCode))));
  }

  return dedupeLeads(leads);
}

async function fetchCollierClerkLeads({ countySource, startDate, endDate, zipsToSearch }) {
  const token = await getCollierPublicToken(countySource.auctionUrl);
  const summary = await requestCollierJson(countySource.auctionUrl, "/showcaseweb/sci/calendar/summary", token, {
    eventDate: toRealForecloseDate(startDate),
    eventEndDate: toRealForecloseDate(endDate),
    view: "2",
    maxPerDay: "100",
    courtEventTypeID: "77",
  });

  if (!Array.isArray(summary)) return [];

  const start = parseDateOnly(startDate);
  const end = parseDateOnly(endDate);
  const leads = [];

  for (const event of summary) {
    const saleDate = dateOnly(event.courtEventDate);
    const parsedSaleDate = parseDateOnly(saleDate);
    if (!saleDate || parsedSaleDate < start || parsedSaleDate > end) continue;

    const detailRows = await requestCollierJson(countySource.auctionUrl, "/showcaseweb/sci/calendar/details", token, {
      searchDate: event.courtEventDate,
      startTime: formatCollierEventTime(event.courtEventDate),
      courtLocationID: String(event.courtLocationID || 0),
      courtEventTypeID: "77",
      eventView: "month",
      courtTypeID: "0",
      judgeID: "0",
      divisionID: "0",
    });

    if (!Array.isArray(detailRows)) continue;

    for (const detail of detailRows) {
      const address = await findCollierPropertyAddress(countySource.auctionUrl, token, detail.sid, zipsToSearch);
      if (!address) continue;

      leads.push({
        id: `Collier-${saleDate}-${detail.sid || detail.caseNumber}`,
        address: toTitleCase(address.address),
        city: toTitleCase(address.city),
        state: "FL",
        zipCode: address.zipCode,
        county: countySource.county,
        status: detail.caseStatus || "Scheduled foreclosure sale",
        leadType: "auction",
        auctionDate: saleDate,
        foreclosureDate: "",
        caseNumber: detail.caseNumber || "",
        parcelId: "",
        finalJudgment: "",
        assessedValue: "",
        openingBid: "",
        sourceName: `${countySource.county} Clerk foreclosure sale calendar`,
        sourceUrl: detail.sid
          ? `${countySource.auctionUrl}/showcaseweb/casedetails/${encodeURIComponent(detail.sid)}`
          : `${countySource.auctionUrl}/showcaseweb/calendar`,
        plaintiff: cleanPartyName(detail.name),
      });
    }
  }

  return dedupeLeads(leads);
}

async function getCollierPublicToken(baseUrl) {
  const response = await requestJson(new URL("/showcaseweb/sci/account/authenticate", baseUrl), {
    method: "POST",
    body: JSON.stringify({ username: "Public" }),
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
  });
  if (!response.access_token) {
    const error = new Error("Collier Clerk did not return a public access token.");
    error.statusCode = 502;
    throw error;
  }
  return response.access_token;
}

function requestCollierJson(baseUrl, pathName, token, params = {}) {
  const url = new URL(pathName, baseUrl);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, value);
  });
  return requestJson(url, {
    headers: {
      "Accept": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });
}

async function findCollierPropertyAddress(baseUrl, token, sid, zipsToSearch) {
  if (!sid) return null;
  const rows = await requestCollierJson(baseUrl, "/showcaseweb/sci/case/search", token, {
    sid,
    OneRowPerCase: "false",
  });
  if (!Array.isArray(rows)) return null;

  const candidates = rows
    .filter((row) => String(row.partyType || "").toLowerCase() === "defendant")
    .map((row) => ({
      address: row.address1 || "",
      city: row.city || "",
      state: row.state || "FL",
      zipCode: cleanZip(row.zipCode || row.fullAddress),
    }))
    .filter((row) => row.address && zipsToSearch.has(row.zipCode));

  if (!candidates.length) return null;

  const counts = new Map();
  candidates.forEach((candidate) => {
    const key = `${candidate.address}|${candidate.city}|${candidate.zipCode}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  });

  return candidates.sort((a, b) => {
    const aKey = `${a.address}|${a.city}|${a.zipCode}`;
    const bKey = `${b.address}|${b.city}|${b.zipCode}`;
    return counts.get(bKey) - counts.get(aKey);
  })[0];
}

function parseRealForecloseItems(responseBody, countySource, saleDate) {
  const jsonMatch = responseBody.match(/\{\s*"retHTML"[\s\S]*\}\s*$/);
  if (!jsonMatch) return [];

  let payload;
  try {
    payload = JSON.parse(jsonMatch[0]);
  } catch {
    return [];
  }

  const html = String(payload.retHTML || "");
  if (!html) return [];

  return html
    .split(/<div id="AITEM_/)
    .slice(1)
    .map((chunk) => parseRealForecloseItem(chunk, countySource, saleDate))
    .filter(Boolean);
}

function parseRealForecloseItem(chunk, countySource, saleDate) {
  const id = readUntil(chunk, '"');
  const caseNumber = stripTags(extractField(chunk, "Case #:"));
  const finalJudgment = stripTags(extractField(chunk, "Final Judgment Amount:"));
  const parcelId = stripTags(extractField(chunk, "Parcel ID:"));
  const propertyAddress = stripTags(extractField(chunk, "Property Address:"));
  const assessedValue = stripTags(extractField(chunk, "Assessed Value:"));
  const locationLine = stripTags(extractLocationAfterPropertyAddress(chunk));
  const location = parseRealForecloseLocation(locationLine);

  if (!propertyAddress || !location.zipCode) return null;

  return {
    id: `${countySource.county}-${saleDate}-${id || caseNumber || propertyAddress}`,
    address: toTitleCase(propertyAddress),
    city: toTitleCase(location.city),
    state: "FL",
    zipCode: location.zipCode,
    county: countySource.county,
    status: "Scheduled foreclosure sale",
    leadType: "auction",
    auctionDate: saleDate,
    foreclosureDate: "",
    caseNumber,
    parcelId,
    finalJudgment,
    assessedValue,
    openingBid: finalJudgment,
    sourceName: `${countySource.county} County foreclosure auction calendar`,
    sourceUrl: id
      ? `${countySource.auctionUrl}/index.cfm?zaction=auction&zmethod=details&AID=${encodeURIComponent(id)}`
      : `${countySource.auctionUrl}/index.cfm?zaction=AUCTION&Zmethod=PREVIEW&AuctionDate=${toRealForecloseDate(saleDate)}`,
  };
}

function extractField(chunk, label) {
  const labelIndex = chunk.indexOf(label);
  if (labelIndex === -1) return "";
  const afterLabel = chunk.slice(labelIndex + label.length);
  const dataMarker = '@CAD_DTA">';
  const dataIndex = afterLabel.indexOf(dataMarker);
  if (dataIndex === -1) return "";
  return readUntil(afterLabel.slice(dataIndex + dataMarker.length), "@G");
}

function extractLocationAfterPropertyAddress(chunk) {
  const propertyIndex = chunk.indexOf("Property Address:");
  if (propertyIndex === -1) return "";
  const afterProperty = chunk.slice(propertyIndex);
  const firstEnd = afterProperty.indexOf("@G");
  if (firstEnd === -1) return "";
  const afterFirst = afterProperty.slice(firstEnd + 2);
  const dataMarker = '@CAD_DTA">';
  const dataIndex = afterFirst.indexOf(dataMarker);
  if (dataIndex === -1) return "";
  return readUntil(afterFirst.slice(dataIndex + dataMarker.length), "@G");
}

function parseRealForecloseLocation(value) {
  const match = String(value || "").match(/(.+?),\s*(?:FL-?\s*)?(\d{5})/i);
  return {
    city: match ? match[1].trim() : "",
    zipCode: match ? match[2] : "",
  };
}

function requestRealForeclose(baseUrl, pathName, options = {}) {
  const url = new URL(pathName, baseUrl);
  const headers = {
    "Accept": "text/html,application/json;q=0.9,*/*;q=0.8",
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
  };
  if (options.cookie) headers.Cookie = options.cookie;
  if (options.referer) headers.Referer = options.referer;

  return new Promise((resolve, reject) => {
    https
      .get(url, { headers }, (response) => {
        let body = "";
        response.setEncoding("utf8");
        response.on("data", (chunk) => {
          body += chunk;
        });
        response.on("end", () => {
          if (response.statusCode >= 400) {
            const error = new Error(`RealForeclose returned ${response.statusCode} for ${url.hostname}`);
            error.statusCode = response.statusCode;
            reject(error);
            return;
          }
          resolve({
            body,
            cookie: parseSetCookie(response.headers["set-cookie"]),
          });
        });
      })
      .on("error", reject);
  });
}

function requestJson(url, options = {}) {
  const target = url instanceof URL ? url : new URL(url);
  const body = options.body || "";
  const headers = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    ...(options.headers || {}),
  };
  if (body) headers["Content-Length"] = Buffer.byteLength(body);

  return new Promise((resolve, reject) => {
    const request = https.request(target, { method: options.method || "GET", headers }, (response) => {
      let responseBody = "";
      response.setEncoding("utf8");
      response.on("data", (chunk) => {
        responseBody += chunk;
      });
      response.on("end", () => {
        if (response.statusCode >= 400) {
          const error = new Error(`${target.hostname} returned ${response.statusCode}: ${responseBody.slice(0, 240)}`);
          error.statusCode = response.statusCode;
          reject(error);
          return;
        }

        try {
          resolve(JSON.parse(responseBody || "null"));
        } catch {
          const error = new Error(`${target.hostname} returned invalid JSON.`);
          error.statusCode = 502;
          reject(error);
        }
      });
    });

    request.on("error", reject);
    if (body) request.write(body);
    request.end();
  });
}

function resolveFloridaCountySource(zip) {
  const focusCounty = resolveFloridaCountyName(zip);
  if (focusCounty) return focusCountySources[focusCounty];
  return floridaCountySources[zip] || null;
}

function resolveFloridaCountyName(zip) {
  return focusZipCountyMap.get(zip);
}

function getMarketZips(market) {
  if (focusMarketZipMap[market]) return focusMarketZipMap[market];
  const county = focusMarketCountyMap[market];
  return new Set(
    [...focusZipCountyMap.entries()]
      .filter(([, mappedCounty]) => mappedCounty === county)
      .map(([zip]) => zip),
  );
}

async function fetchLeadTypeBatch({ baseUrl, token, zip, startDate, endDate, leadType }) {
  const resourceUrl = buildResourceUrl(baseUrl);
  resourceUrl.searchParams.set("$top", process.env.STELLAR_RESULT_LIMIT || "100");
  resourceUrl.searchParams.set("$filter", buildODataFilter({ zip, startDate, endDate, leadType }));
  resourceUrl.searchParams.set(
    "$select",
    [
      "ListingKey",
      "UnparsedAddress",
      "City",
      "StateOrProvince",
      "PostalCode",
      "StandardStatus",
      "MlsStatus",
      "ExpirationDate",
      "CloseDate",
      "ClosePrice",
      "ListPrice",
      "ModificationTimestamp",
      "SpecialListingConditions",
    ].join(","),
  );

  const response = await fetch(addBridgeTokenIfNeeded(resourceUrl, token), {
    headers: buildHeaders(token),
  });

  if (!response.ok) {
    const body = await response.text();
    const error = new Error(`Stellar API returned ${response.status}: ${body.slice(0, 240)}`);
    error.statusCode = response.status;
    throw error;
  }

  const payload = await response.json();
  const rows = Array.isArray(payload.value) ? payload.value : [];
  return rows.map((row) => mapResoListing(row, leadType));
}

function buildResourceUrl(baseUrl) {
  const normalized = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
  const resourcePath = process.env.STELLAR_PROPERTY_RESOURCE || "Property";
  return new URL(`${normalized}/${resourcePath}`);
}

function buildODataFilter({ zip, startDate, endDate, leadType }) {
  if (leadType === "expired") {
    return [
      `PostalCode eq '${zip}'`,
      "StandardStatus eq 'Expired'",
      `ExpirationDate ge ${startDate}`,
      `ExpirationDate le ${endDate}`,
      "CloseDate eq null",
      "ClosePrice eq null",
    ].join(" and ");
  }

  if (leadType === "auction") {
    return [
      `PostalCode eq '${zip}'`,
      `ModificationTimestamp ge ${startDate}T00:00:00Z`,
      `ModificationTimestamp le ${endDate}T23:59:59Z`,
      "(contains(tolower(MlsStatus),'auction') or contains(tolower(SpecialListingConditions),'auction'))",
    ].join(" and ");
  }

  return [
    `PostalCode eq '${zip}'`,
    `ModificationTimestamp ge ${startDate}T00:00:00Z`,
    `ModificationTimestamp le ${endDate}T23:59:59Z`,
    "(contains(tolower(MlsStatus),'foreclos') or contains(tolower(SpecialListingConditions),'foreclos') or contains(tolower(SpecialListingConditions),'real estate owned'))",
  ].join(" and ");
}

function addBridgeTokenIfNeeded(url, token) {
  if (String(process.env.STELLAR_AUTH_MODE || "").toLowerCase() === "query") {
    url.searchParams.set("access_token", token);
  }
  return url;
}

function buildHeaders(token) {
  if (String(process.env.STELLAR_AUTH_MODE || "").toLowerCase() === "query") {
    return { Accept: "application/json" };
  }

  return {
    Accept: "application/json",
    Authorization: `Bearer ${token}`,
  };
}

function mapResoListing(row, requestedLeadType) {
  const status = row.StandardStatus || row.MlsStatus || "";
  const address = row.UnparsedAddress || row.StreetAddress || "";
  const leadType = detectLeadType(status, row.SpecialListingConditions, requestedLeadType);

  return {
    id: row.ListingKey || row.ListingId || address,
    address,
    city: row.City || "",
    state: row.StateOrProvince || "FL",
    zipCode: row.PostalCode || "",
    status,
    leadType,
    expiredDate: dateOnly(row.ExpirationDate),
    auctionDate: leadType === "auction" ? dateOnly(row.ModificationTimestamp) : "",
    foreclosureDate: leadType === "foreclosure" ? dateOnly(row.ModificationTimestamp) : "",
    saleDate: dateOnly(row.CloseDate),
    salePrice: row.ClosePrice || "",
    listPrice: row.ListPrice || "",
    ownerName: "",
    phone: "",
    email: "",
  };
}

function detectLeadType(status, conditions, fallback) {
  const text = `${status || ""} ${Array.isArray(conditions) ? conditions.join(" ") : conditions || ""}`.toLowerCase();
  if (text.includes("auction")) return "auction";
  if (text.includes("foreclos") || text.includes("real estate owned")) return "foreclosure";
  if (text.includes("expired")) return "expired";
  return fallback;
}

function dedupeLeads(leads) {
  const seen = new Set();
  return leads.filter((lead) => {
    const key = lead.id || `${lead.address}-${lead.zipCode}-${getLeadDate(lead)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function listDates(startDate, endDate) {
  const dates = [];
  const start = parseDateOnly(startDate);
  const end = parseDateOnly(endDate);

  for (const current = new Date(start); current <= end; current.setDate(current.getDate() + 1)) {
    dates.push(dateOnly(current.toISOString()));
  }

  return dates;
}

function parseDateOnly(value) {
  const [year, month, day] = String(value).split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toRealForecloseDate(value) {
  const [year, month, day] = String(value).split("-");
  return `${month}/${day}/${year}`;
}

function formatCollierEventTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const suffix = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${suffix}`;
}

function parseSetCookie(setCookie) {
  if (!Array.isArray(setCookie)) return "";
  return setCookie.map((cookie) => cookie.split(";")[0]).join("; ");
}

function readUntil(value, marker) {
  const index = String(value).indexOf(marker);
  return index === -1 ? String(value) : String(value).slice(0, index);
}

function stripTags(value) {
  return String(value || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\\\//g, "/")
    .replace(/\\"/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function toTitleCase(value) {
  return String(value || "").toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

function cleanPartyName(value) {
  return String(value || "").replace(/\s*,\s*$/, "").replace(/\s+/g, " ").trim();
}

function getLeadDate(lead) {
  if (lead.leadType === "auction") return lead.auctionDate || lead.foreclosureDate || lead.expiredDate || "";
  if (lead.leadType === "foreclosure") return lead.foreclosureDate || lead.auctionDate || lead.expiredDate || "";
  return lead.expiredDate || "";
}

function dateOnly(value) {
  return value ? String(value).slice(0, 10) : "";
}

function cleanZip(value) {
  const match = String(value || "").match(/\d{5}/);
  return match ? match[0] : "";
}

function cleanMarket(value) {
  return String(value || "").toLowerCase().replace(/[^a-z]/g, "");
}

function serveStatic(pathname, response) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.normalize(path.join(rootDir, safePath));

  if (!filePath.startsWith(rootDir)) {
    sendJson(response, 403, { error: "Forbidden" });
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      sendJson(response, 404, { error: "Not found" });
      return;
    }

    response.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
    });
    response.end(content);
  });
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

function loadDotEnv(filePath) {
  if (!fs.existsSync(filePath)) return;

  fs.readFileSync(filePath, "utf8")
    .split(/\r?\n/)
    .forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const separatorIndex = trimmed.indexOf("=");
      if (separatorIndex === -1) return;
      const key = trimmed.slice(0, separatorIndex).trim();
      const rawValue = trimmed.slice(separatorIndex + 1).trim();
      process.env[key] = process.env[key] || rawValue.replace(/^["']|["']$/g, "");
    });
}

function redactUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return `${url.origin}${url.pathname}`;
  } catch {
    return value;
  }
}
