const sampleListings = [
  {
    address: "801 Brickell Bay Drive",
    city: "Miami",
    state: "FL",
    zipCode: "33131",
    status: "Expired",
    leadType: "expired",
    expiredDate: "2026-05-04",
    auctionDate: "",
    foreclosureDate: "",
    saleDate: "",
    salePrice: "",
    listPrice: "925000",
    ownerName: "Maya Chen",
    phone: "(305) 555-0141",
    email: "maya@example.com",
  },
  {
    address: "1200 Brickell Avenue",
    city: "Miami",
    state: "FL",
    zipCode: "33131",
    status: "Expired",
    leadType: "expired",
    expiredDate: "2026-05-11",
    auctionDate: "",
    foreclosureDate: "",
    saleDate: "",
    salePrice: "",
    listPrice: "1149000",
    ownerName: "Daniel Ortiz",
    phone: "(305) 555-0198",
    email: "daniel@example.com",
  },
  {
    address: "311 Meridian Avenue",
    city: "Miami Beach",
    state: "FL",
    zipCode: "33139",
    status: "Auction",
    leadType: "auction",
    expiredDate: "",
    auctionDate: "2026-05-08",
    foreclosureDate: "",
    saleDate: "",
    salePrice: "",
    listPrice: "839000",
    ownerName: "Priya Raman",
    phone: "(305) 555-0170",
    email: "priya@example.com",
  },
  {
    address: "445 Northeast 31st Street",
    city: "Miami",
    state: "FL",
    zipCode: "33137",
    status: "Sold",
    leadType: "sold",
    expiredDate: "2026-04-29",
    auctionDate: "",
    foreclosureDate: "",
    saleDate: "2026-05-02",
    salePrice: "720000",
    listPrice: "749000",
    ownerName: "Evan Ross",
    phone: "(305) 555-0155",
    email: "evan@example.com",
  },
  {
    address: "212 South Federal Highway",
    city: "Fort Lauderdale",
    state: "FL",
    zipCode: "33301",
    status: "Foreclosure",
    leadType: "foreclosure",
    expiredDate: "",
    auctionDate: "",
    foreclosureDate: "2026-05-10",
    saleDate: "",
    salePrice: "",
    listPrice: "612000",
    ownerName: "Ari Brooks",
    phone: "(954) 555-0182",
    email: "ari@example.com",
  },
  {
    address: "406 East Las Olas Boulevard",
    city: "Fort Lauderdale",
    state: "FL",
    zipCode: "33301",
    status: "Pre-Foreclosure",
    leadType: "foreclosure",
    expiredDate: "",
    auctionDate: "",
    foreclosureDate: "2026-05-06",
    saleDate: "",
    salePrice: "",
    listPrice: "1295000",
    ownerName: "Nora Patel",
    phone: "(954) 555-0133",
    email: "nora@example.com",
  },
  {
    address: "1801 South Orange Avenue",
    city: "Orlando",
    state: "FL",
    zipCode: "32806",
    status: "Auction",
    leadType: "auction",
    expiredDate: "",
    auctionDate: "2026-05-12",
    foreclosureDate: "",
    saleDate: "",
    salePrice: "",
    listPrice: "765000",
    ownerName: "Jon Bell",
    phone: "(407) 555-0149",
    email: "jon@example.com",
  },
  {
    address: "32 Bayshore Boulevard",
    city: "Tampa",
    state: "FL",
    zipCode: "33606",
    status: "Expired",
    leadType: "expired",
    expiredDate: "2026-04-19",
    auctionDate: "",
    foreclosureDate: "",
    saleDate: "",
    salePrice: "",
    listPrice: "1325000",
    ownerName: "Sofia Hale",
    phone: "(813) 555-0119",
    email: "sofia@example.com",
  },
];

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
    listPrice: "",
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
    listPrice: "",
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
    listPrice: "",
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
    listPrice: "",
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
    listPrice: "",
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
    listPrice: "",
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
    listPrice: "",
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
    listPrice: "",
    openingBid: "289000",
    sourceName: "Orange County Clerk foreclosure sales",
    sourceUrl: "https://www.myorangeclerk.com",
  },
];

let currentResults = [];
let activeTab = "mls";
let selectedAuctionMarket = "hillsborough";
let currentSort = { key: "leadDate", direction: "desc" };

const auctionMarketLabels = {
  hillsborough: "Hillsborough",
  pinellas: "Pinellas",
  sarasota: "Sarasota",
  manatee: "Manatee",
  venice: "Venice",
  naples: "Naples",
};

const form = document.querySelector("#lead-form");
const auctionForm = document.querySelector("#auction-form");
const tabButtons = [...document.querySelectorAll(".tab-button")];
const tabPanes = [...document.querySelectorAll(".tab-pane")];
const sourceBoxes = [...document.querySelectorAll("[data-source-box]")];
const marketPresetButtons = [...document.querySelectorAll("[data-market]")];
const zipInput = document.querySelector("#zip-code");
const startInput = document.querySelector("#start-date");
const endInput = document.querySelector("#end-date");
const auctionZipInput = document.querySelector("#auction-zip-code");
const auctionStartInput = document.querySelector("#auction-start-date");
const auctionEndInput = document.querySelector("#auction-end-date");
const maxArvPercentInput = document.querySelector("#max-arv-percent");
const rehabBudgetInput = document.querySelector("#rehab-budget");
const leadTypeInputs = [...document.querySelectorAll('input[name="leadType"]')];
const publicLeadTypeInputs = [...document.querySelectorAll('input[name="publicLeadType"]')];
const continueButton = document.querySelector("#continue-button");
const backButton = document.querySelector("#back-button");
const exportButton = document.querySelector("#export-button");
const sourceStatus = document.querySelector("#source-status");
const auctionSourceStatus = document.querySelector("#auction-source-status");
const auctionMarketNote = document.querySelector("#auction-market-note");
const resultTitle = document.querySelector("#result-title");
const matchCount = document.querySelector("#match-count");
const medianDays = document.querySelector("#median-days");
const dataCount = document.querySelector("#data-count");
const dataCountLabel = document.querySelector("#data-count-label");
const ownerColumnHeader = document.querySelector("#owner-column-header");
const amountColumnHeader = document.querySelector("#amount-column-header");
const assessedColumnHeader = document.querySelector("#assessed-column-header");
const bestPriceColumnHeader = document.querySelector("#best-price-column-header");
const emptyState = document.querySelector("#empty-state");
const tableWrap = document.querySelector("#table-wrap");
const resultsBody = document.querySelector("#results-body");
const sortButtons = [...document.querySelectorAll("[data-sort-key]")];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function setStep(stepNumber) {
  document.querySelectorAll(".step").forEach((step) => {
    step.classList.toggle("active", step.dataset.step === String(stepNumber));
  });
  dispatchUiMotion("step-change");
}

function setActiveTab(nextTab) {
  activeTab = nextTab;
  tabButtons.forEach((button) => {
    const isActive = button.dataset.tab === nextTab;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
  tabPanes.forEach((pane) => {
    const isActive = pane.dataset.pane === nextTab;
    pane.classList.toggle("active", isActive);
    pane.hidden = !isActive;
  });
  sourceBoxes.forEach((box) => {
    box.hidden = box.dataset.sourceBox !== nextTab;
  });
  resetResultsForTab(nextTab);
  dispatchUiMotion("tab-change", { tab: nextTab });
}

function resetResultsForTab(tab) {
  currentResults = [];
  matchCount.textContent = "0";
  medianDays.textContent = "0";
  dataCount.textContent = tab === "mls" ? String(sampleListings.length) : String(samplePublicAuctions.length);
  dataCountLabel.textContent = tab === "mls" ? "Listings loaded" : "Public records";
  ownerColumnHeader.textContent = tab === "mls" ? "Owner" : "County";
  amountColumnHeader.textContent = tab === "mls" ? "List price" : "Final judgment";
  assessedColumnHeader.textContent = tab === "mls" ? "Assessed" : "Assessed value";
  bestPriceColumnHeader.textContent = "Best price";
  currentSort = { key: "leadDate", direction: "desc" };
  updateSortIndicators();
  exportButton.disabled = true;
  resultTitle.textContent = tab === "mls" ? "Waiting for Stellar search criteria" : "Waiting for auction search criteria";
  tableWrap.hidden = true;
  emptyState.hidden = false;
  emptyState.innerHTML =
    tab === "mls"
      ? "<h3>Enter a ZIP code, choose lead lists, then select the date range.</h3><p>Stellar MLS handles expired listing leads.</p>"
      : "<h3>Enter a ZIP code and sale date range.</h3><p>Auctions / foreclosures uses county clerk and public sale-calendar sources.</p>";
  dispatchUiMotion("empty-state");
}

function setAuctionMarket(market) {
  selectedAuctionMarket = market;
  marketPresetButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.market === market);
  });
  const marketLabel = auctionMarketLabels[market] || "selected market";
  auctionMarketNote.textContent = `Searching all mapped ${marketLabel} ZIP codes. Enter a ZIP only to narrow the search.`;
}

function setDefaultDates() {
  const today = new Date();
  const thirtyDaysAgo = new Date(today);
  const sixtyDaysAhead = new Date(today);
  thirtyDaysAgo.setDate(today.getDate() - 30);
  sixtyDaysAhead.setDate(today.getDate() + 60);
  startInput.value = toDateInputValue(thirtyDaysAgo);
  endInput.value = toDateInputValue(today);
  auctionStartInput.value = toDateInputValue(today);
  auctionEndInput.value = toDateInputValue(sixtyDaysAhead);
}

function toDateInputValue(date) {
  return date.toISOString().slice(0, 10);
}

function parseLocalDate(value) {
  if (!value) return null;
  const trimmed = normalizeText(value);
  const separator = trimmed.includes("/") ? "/" : "-";
  const parts = trimmed.split(separator).map(Number);
  const [year, month, day] = separator === "/" ? [parts[2], parts[0], parts[1]] : parts;
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

function normalizeText(value) {
  return String(value ?? "").trim();
}

function normalizeZip(value) {
  const match = normalizeText(value).match(/\d{5}/);
  return match ? match[0] : "";
}

function isExpiredWithoutSale(listing) {
  const status = normalizeText(listing.status).toLowerCase();
  const saleDate = normalizeText(listing.saleDate);
  const salePrice = normalizeText(listing.salePrice);
  return status === "expired" && saleDate === "" && salePrice === "";
}

function getSelectedLeadTypes() {
  return leadTypeInputs.filter((input) => input.checked).map((input) => input.value);
}

function getSelectedPublicLeadTypes() {
  return publicLeadTypeInputs.filter((input) => input.checked).map((input) => input.value);
}

function getLeadType(listing) {
  const status = normalizeText(listing.status).toLowerCase();
  const leadType = normalizeText(listing.leadType).toLowerCase();
  const combined = `${leadType} ${status}`;

  if (isExpiredWithoutSale(listing)) return "expired";
  if (combined.includes("auction")) return "auction";
  if (combined.includes("foreclos") || combined.includes("preforeclosure") || combined.includes("pre-foreclosure")) {
    return "foreclosure";
  }

  return leadType || status || "other";
}

function getLeadDate(listing) {
  const type = getLeadType(listing);
  if (type === "auction") return normalizeText(listing.auctionDate) || normalizeText(listing.foreclosureDate) || normalizeText(listing.expiredDate);
  if (type === "foreclosure") return normalizeText(listing.foreclosureDate) || normalizeText(listing.auctionDate) || normalizeText(listing.expiredDate);
  return normalizeText(listing.expiredDate);
}

function filterListings(sourceListings, zipCode, startDate, endDate, selectedLeadTypes, options = {}) {
  const start = parseLocalDate(startDate);
  const end = parseLocalDate(endDate);

  return sourceListings
    .filter((listing) => options.allowAllZips || normalizeZip(listing.zipCode) === zipCode)
    .filter((listing) => selectedLeadTypes.includes(getLeadType(listing)))
    .filter((listing) => {
      const leadDate = parseLocalDate(getLeadDate(listing));
      return leadDate && leadDate >= start && leadDate <= end;
    })
    .sort((a, b) => getLeadDate(b).localeCompare(getLeadDate(a)));
}

function renderResults(results, searchLabel, startDate, endDate, selectedLeadTypes) {
  const leadListLabel = selectedLeadTypes.map(formatLeadType).join(", ");
  currentResults = results;
  resultsBody.innerHTML = "";
  matchCount.textContent = String(results.length);
  dataCount.textContent = String(results.length);
  medianDays.textContent = String(getMedianDaysOld(results));
  exportButton.disabled = results.length === 0;
  resultTitle.textContent = `${results.length} ${results.length === 1 ? "lead" : "leads"} in ${searchLabel}`;

  if (results.length === 0) {
    tableWrap.hidden = true;
    emptyState.hidden = false;
    emptyState.innerHTML = `
      <h3>No matches for ${escapeHtml(searchLabel)} from ${escapeHtml(startDate)} to ${escapeHtml(endDate)}.</h3>
      <p>Try widening the date range, choosing another lead list, or importing a CSV with ${escapeHtml(leadListLabel)} rows for this ZIP.</p>
    `;
    dispatchUiMotion("empty-state");
    return;
  }

  emptyState.hidden = true;
  tableWrap.hidden = false;
  renderSortedRows();
  dispatchUiMotion("results", { count: results.length });
  document.querySelector(".results-panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderSortedRows() {
  updateSortIndicators();
  resultsBody.innerHTML = sortResults(currentResults).map(renderRow).join("");
  dispatchUiMotion("rows");
}

function sortResults(results) {
  return [...results].sort((a, b) => {
    const direction = currentSort.direction === "asc" ? 1 : -1;
    const aValue = getSortValue(a, currentSort.key);
    const bValue = getSortValue(b, currentSort.key);
    const aMissing = aValue === null || aValue === "";
    const bMissing = bValue === null || bValue === "";

    if (aMissing && bMissing) return 0;
    if (aMissing) return 1;
    if (bMissing) return -1;

    if (typeof aValue === "number" && typeof bValue === "number") {
      return (aValue - bValue) * direction;
    }

    return String(aValue).localeCompare(String(bValue), undefined, { numeric: true, sensitivity: "base" }) * direction;
  });
}

function getSortValue(listing, key) {
  if (key === "address") return `${listing.address || ""} ${listing.city || ""} ${listing.zipCode || ""}`;
  if (key === "leadDate") return parseLocalDate(getLeadDate(listing))?.getTime() || null;
  if (key === "type") return formatLeadType(getLeadType(listing));
  if (key === "amount") return parseCurrencyStrict(activeTab === "auction" ? listing.finalJudgment || listing.openingBid : listing.listPrice);
  if (key === "assessed") return parseCurrencyStrict(listing.assessedValue);
  if (key === "bestPrice") return calculateBestPrice(listing);
  if (key === "owner") return activeTab === "auction" ? listing.county || "" : listing.ownerName || "";
  if (key === "contact") return activeTab === "auction" ? `${listing.caseNumber || ""} ${listing.sourceName || ""}` : `${listing.phone || ""} ${listing.email || ""}`;
  return "";
}

function updateSortIndicators() {
  sortButtons.forEach((button) => {
    const isActive = button.dataset.sortKey === currentSort.key;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-sort", isActive ? (currentSort.direction === "asc" ? "ascending" : "descending") : "none");
    button.dataset.direction = isActive ? currentSort.direction : "";
  });
}

function showLoadingState(title, message) {
  currentResults = [];
  resultTitle.textContent = title;
  matchCount.textContent = "0";
  medianDays.textContent = "0";
  dataCount.textContent = "0";
  exportButton.disabled = true;
  emptyState.hidden = false;
  tableWrap.hidden = true;
  emptyState.innerHTML = `
    <div class="loading-state" role="status" aria-live="polite">
      <span class="spinner" aria-hidden="true"></span>
      <div>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(message)}</p>
      </div>
    </div>
  `;
  dispatchUiMotion("loading");
  document.querySelector(".results-panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function dispatchUiMotion(name, detail = {}) {
  window.dispatchEvent(new CustomEvent(`lead-ui:${name}`, { detail }));
}

async function fetchLeadListings(zipCode, startDate, endDate, selectedLeadTypes) {
  if (window.location.protocol === "file:") {
    sourceStatus.textContent = "Live Stellar fetch needs the local server. Showing built-in Florida demo data because this page is open as a file.";
    return filterListings(sampleListings, zipCode, startDate, endDate, selectedLeadTypes);
  }

  const params = new URLSearchParams({
    zip: zipCode,
    startDate,
    endDate,
    leadTypes: selectedLeadTypes.join(","),
  });

  const response = await fetch(`/api/leads?${params.toString()}`);
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "Could not fetch Stellar leads.");
  }

  sourceStatus.textContent = payload.source || "Fetched live leads from configured data source.";
  return payload.leads;
}

async function fetchPublicAuctionListings({ zipCode, market, startDate, endDate, selectedLeadTypes }) {
  if (window.location.protocol === "file:") {
    auctionSourceStatus.textContent = "Live public-record fetch needs the local server. Showing built-in Florida demo records because this page is open as a file.";
    const marketCounty = auctionMarketLabels[market];
    const scopedListings = zipCode
      ? samplePublicAuctions
      : samplePublicAuctions.filter((listing) => normalizeText(listing.county).toLowerCase() === normalizeText(marketCounty).toLowerCase());
    return filterListings(scopedListings, zipCode, startDate, endDate, selectedLeadTypes, { allowAllZips: !zipCode });
  }

  const params = new URLSearchParams({
    market,
    startDate,
    endDate,
    leadTypes: selectedLeadTypes.join(","),
  });
  if (zipCode) params.set("zip", zipCode);

  const response = await fetch(`/api/public-auctions?${params.toString()}`);
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "Could not fetch public auction records.");
  }

  auctionSourceStatus.textContent = payload.source || "Fetched county public-record auction leads.";
  return payload.leads;
}

function renderRow(listing) {
  const address = `${listing.address}, ${listing.city}, ${listing.state} ${listing.zipCode}`;
  const zillowUrl = buildZillowSearchUrl(address);
  const contactItems =
    activeTab === "auction"
      ? [listing.caseNumber, listing.sourceName].filter(Boolean)
      : [listing.phone, listing.email].filter(Boolean);
  const contact = contactItems.map(escapeHtml).join("<br>");
  const countyLink =
    activeTab === "auction" && listing.sourceUrl
      ? `<br><a class="source-link" href="${escapeHtml(listing.sourceUrl)}" target="_blank" rel="noopener noreferrer">County listing</a>`
      : "";
  const leadType = getLeadType(listing);
  const leadDate = getLeadDate(listing);
  const price = activeTab === "auction" ? listing.finalJudgment || listing.openingBid : listing.listPrice;
  const bestPrice = calculateBestPrice(listing);

  return `
    <tr>
      <td>
        <a class="address-link" href="${escapeHtml(zillowUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(listing.address)}</a>
        <span class="secondary-text">${escapeHtml(`${listing.city}, ${listing.state} ${listing.zipCode}`)}</span>
      </td>
      <td>
        ${escapeHtml(formatDate(leadDate))}
        <span class="secondary-text">${escapeHtml(formatRelativeLeadDate(leadDate))}</span>
      </td>
      <td>${escapeHtml(formatLeadType(leadType))}</td>
      <td>${escapeHtml(formatCurrency(price))}</td>
      <td>${escapeHtml(formatCurrency(listing.assessedValue))}</td>
      <td>${escapeHtml(formatBestPrice(bestPrice))}</td>
      <td>${escapeHtml(activeTab === "auction" ? listing.county || "Unknown county" : listing.ownerName || "Unknown")}</td>
      <td aria-label="Contact for ${escapeHtml(address)}">${contact || "No contact"}${countyLink}</td>
    </tr>
  `;
}

function calculateBestPrice(listing) {
  const arv = parseCurrency(listing.arvEstimate || listing.afterRepairValue || listing.comparableArv);
  if (!arv) return null;
  const maxArvPercent = Number(maxArvPercentInput?.value || 70) / 100;
  const rehabBudget = Number(rehabBudgetInput?.value || 0);
  const bestPrice = arv * maxArvPercent - rehabBudget;
  return bestPrice > 0 ? bestPrice : null;
}

function formatBestPrice(value) {
  return value ? formatCurrency(value) : "Needs comps";
}

function buildZillowSearchUrl(address) {
  const slug = address
    .replace(/#/g, "")
    .replace(/[^\w\s,-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

  return `https://www.zillow.com/homes/${encodeURIComponent(slug)}_rb/`;
}

function getMedianDaysOld(results) {
  if (results.length === 0) return 0;
  const sorted = results.map((listing) => daysSince(getLeadDate(listing))).sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? Math.round((sorted[middle - 1] + sorted[middle]) / 2) : sorted[middle];
}

function daysSince(dateValue) {
  const expiredAt = parseLocalDate(dateValue);
  if (!expiredAt) return 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.max(0, Math.round((today - expiredAt) / 86400000));
}

function formatRelativeLeadDate(dateValue) {
  const leadDate = parseLocalDate(dateValue);
  if (!leadDate) return "";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dayDelta = Math.round((leadDate - today) / 86400000);
  if (dayDelta === 0) return "today";
  if (dayDelta > 0) return `in ${dayDelta} day${dayDelta === 1 ? "" : "s"}`;
  const daysAgo = Math.abs(dayDelta);
  return `${daysAgo} day${daysAgo === 1 ? "" : "s"} ago`;
}

function formatDate(dateValue) {
  const date = parseLocalDate(dateValue);
  if (!date) return "Unknown";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatCurrency(value) {
  const amount = parseCurrency(value);
  return Number.isFinite(amount) && amount > 0 ? currencyFormatter.format(amount) : "Unknown";
}

function parseCurrency(value) {
  return Number(String(value ?? "").replace(/[^0-9.-]/g, ""));
}

function parseCurrencyStrict(value) {
  const text = String(value ?? "").replace(/[^0-9.-]/g, "");
  if (!text) return null;
  const amount = Number(text);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

function formatLeadType(type) {
  const labels = {
    expired: "Expired, no sale",
    auction: "Auction",
    foreclosure: "Foreclosure",
  };
  return labels[type] || type || "Other";
}

function escapeHtml(value) {
  return normalizeText(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function exportCsv() {
  if (currentResults.length === 0) return;
  const headers = [
    "address",
    "city",
    "state",
    "zipCode",
    "county",
    "status",
    "leadType",
    "expiredDate",
    "auctionDate",
    "foreclosureDate",
    "caseNumber",
    "openingBid",
    "finalJudgment",
    "assessedValue",
    "arvEstimate",
    "afterRepairValue",
    "comparableArv",
    "sourceName",
    "sourceUrl",
    "listPrice",
    "ownerName",
    "phone",
    "email",
  ];
  const csv = [
    headers.join(","),
    ...currentResults.map((listing) => headers.map((header) => quoteCsv(listing[header])).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  const activeZip = activeTab === "auction" ? auctionZipInput.value : zipInput.value;
  const activeStart = activeTab === "auction" ? auctionStartInput.value : startInput.value;
  const activeEnd = activeTab === "auction" ? auctionEndInput.value : endInput.value;
  link.download = `real-estate-leads-${activeZip}-${activeStart}-to-${activeEnd}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function quoteCsv(value) {
  const text = normalizeText(value);
  return `"${text.replace(/"/g, '""')}"`;
}

continueButton.addEventListener("click", () => {
  if (!zipInput.checkValidity()) {
    zipInput.reportValidity();
    return;
  }

  setStep(2);
  startInput.focus();
});

backButton.addEventListener("click", () => {
  setStep(1);
  zipInput.focus();
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveTab(button.dataset.tab);
  });
});

marketPresetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setAuctionMarket(button.dataset.market);
    auctionZipInput.value = "";
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  if (parseLocalDate(startInput.value) > parseLocalDate(endInput.value)) {
    endInput.setCustomValidity("End date must be after the start date.");
    endInput.reportValidity();
    endInput.setCustomValidity("");
    return;
  }

  const selectedLeadTypes = getSelectedLeadTypes();
  if (selectedLeadTypes.length === 0) {
    leadTypeInputs[0].setCustomValidity("Choose at least one lead list.");
    leadTypeInputs[0].reportValidity();
    leadTypeInputs[0].setCustomValidity("");
    return;
  }

  const zipCode = normalizeZip(zipInput.value);
  showLoadingState("Fetching Stellar leads...", `Searching the configured Stellar MLS data feed for ${zipCode}.`);

  try {
    const results = await fetchLeadListings(zipCode, startInput.value, endInput.value, selectedLeadTypes);
    renderResults(results, zipCode, startInput.value, endInput.value, selectedLeadTypes);
  } catch (error) {
    currentResults = [];
    matchCount.textContent = "0";
    medianDays.textContent = "0";
    dataCount.textContent = "0";
    exportButton.disabled = true;
    resultTitle.textContent = "Stellar fetch needs setup";
    emptyState.hidden = false;
    tableWrap.hidden = true;
    emptyState.innerHTML = `
      <h3>${escapeHtml(error.message)}</h3>
      <p>Add Stellar MLS Grid or Bridge API credentials to the local server, then run the app from http://localhost:4173.</p>
    `;
  }
});

auctionForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!auctionForm.checkValidity()) {
    auctionForm.reportValidity();
    return;
  }

  if (parseLocalDate(auctionStartInput.value) > parseLocalDate(auctionEndInput.value)) {
    auctionEndInput.setCustomValidity("End date must be after the start date.");
    auctionEndInput.reportValidity();
    auctionEndInput.setCustomValidity("");
    return;
  }

  const selectedLeadTypes = getSelectedPublicLeadTypes();
  if (selectedLeadTypes.length === 0) {
    publicLeadTypeInputs[0].setCustomValidity("Choose at least one public record list.");
    publicLeadTypeInputs[0].reportValidity();
    publicLeadTypeInputs[0].setCustomValidity("");
    return;
  }

  const zipCode = normalizeZip(auctionZipInput.value);
  const searchLabel = zipCode || `${auctionMarketLabels[selectedAuctionMarket]} market`;
  showLoadingState("Fetching public auction records...", `Searching county sale calendars for ${searchLabel}.`);

  try {
    const results = await fetchPublicAuctionListings({
      zipCode,
      market: selectedAuctionMarket,
      startDate: auctionStartInput.value,
      endDate: auctionEndInput.value,
      selectedLeadTypes,
    });
    renderResults(results, searchLabel, auctionStartInput.value, auctionEndInput.value, selectedLeadTypes);
  } catch (error) {
    currentResults = [];
    matchCount.textContent = "0";
    medianDays.textContent = "0";
    dataCount.textContent = "0";
    exportButton.disabled = true;
    resultTitle.textContent = "Public auction fetch needs setup";
    emptyState.hidden = false;
    tableWrap.hidden = true;
    emptyState.innerHTML = `
      <h3>${escapeHtml(error.message)}</h3>
      <p>Add county source adapters in the local server, then run the app from http://localhost:4173.</p>
    `;
  }
});

exportButton.addEventListener("click", exportCsv);

sortButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.sortKey;
    currentSort = {
      key,
      direction: currentSort.key === key && currentSort.direction === "asc" ? "desc" : "asc",
    };
    renderSortedRows();
    dispatchUiMotion("sort", { key, direction: currentSort.direction });
  });
});

setDefaultDates();
setAuctionMarket(selectedAuctionMarket);
resetResultsForTab("mls");
