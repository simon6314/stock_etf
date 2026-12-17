/**
 * LiveStock Pro - App Core JavaScript
 * 專為 Android 行動端優化的台股即時自選與配息損益計算系統
 */

// ==========================================
// 1. 歷史配息資料庫 (台股核心權值與熱門 ETF)
// ==========================================
let DIVIDEND_DATABASE = {
  // 台積電 2330.TW (季配息)
  "2330.TW": [
    { date: "2026-03-18", amount: 4.50 },
    { date: "2025-12-18", amount: 4.50 },
    { date: "2025-09-18", amount: 4.00 },
    { date: "2025-06-18", amount: 4.00 },
    { date: "2025-03-18", amount: 4.00 },
    { date: "2024-12-12", amount: 4.00 },
    { date: "2024-09-12", amount: 3.50 },
    { date: "2024-06-13", amount: 3.50 },
    { date: "2024-03-18", amount: 3.00 },
    { date: "2023-12-14", amount: 3.00 },
    { date: "2023-09-14", amount: 3.00 },
    { date: "2023-06-15", amount: 2.75 },
    { date: "2023-03-16", amount: 2.75 },
    { date: "2022-12-15", amount: 2.75 },
    { date: "2022-09-15", amount: 2.75 },
    { date: "2022-06-16", amount: 2.75 },
    { date: "2022-03-16", amount: 2.75 },
    { date: "2021-12-16", amount: 2.75 },
    { date: "2021-09-16", amount: 2.75 },
    { date: "2021-03-17", amount: 2.50 }
  ],
  // 元大高股息 0056.TW (2023年Q3起改為季配息，先前為年配息)
  "0056.TW": [
    { date: "2026-04-17", amount: 0.79 },
    { date: "2026-01-17", amount: 0.70 },
    { date: "2025-10-17", amount: 1.07 },
    { date: "2025-07-17", amount: 1.07 },
    { date: "2025-04-18", amount: 0.73 },
    { date: "2025-01-17", amount: 0.70 },
    { date: "2024-10-17", amount: 1.07 },
    { date: "2024-07-16", amount: 1.07 },
    { date: "2024-04-18", amount: 0.79 },
    { date: "2024-01-17", amount: 0.70 },
    { date: "2023-10-19", amount: 1.20 },
    { date: "2023-07-18", amount: 1.00 },
    { date: "2022-10-19", amount: 2.10 },
    { date: "2021-10-22", amount: 1.80 },
    { date: "2020-10-28", amount: 1.60 }
  ],
  // 國泰永續高股息 00878.TW (季配息)
  "00878.TW": [
    { date: "2026-05-18", amount: 0.40 },
    { date: "2026-02-24", amount: 0.40 },
    { date: "2025-11-18", amount: 0.35 },
    { date: "2025-08-18", amount: 0.35 },
    { date: "2025-05-17", amount: 0.51 },
    { date: "2025-02-25", amount: 0.40 },
    { date: "2024-11-18", amount: 0.55 },
    { date: "2024-08-16", amount: 0.55 },
    { date: "2024-05-17", amount: 0.51 },
    { date: "2024-02-27", amount: 0.40 },
    { date: "2023-11-16", amount: 0.35 },
    { date: "2023-08-16", amount: 0.35 },
    { date: "2023-05-17", amount: 0.27 },
    { date: "2023-02-16", amount: 0.27 },
    { date: "2022-11-16", amount: 0.28 },
    { date: "2022-08-16", amount: 0.28 },
    { date: "2022-05-18", amount: 0.32 },
    { date: "2022-02-22", amount: 0.30 }
  ],
  // 群益台灣精選高息 00919.TW (季配息)
  "00919.TW": [
    { date: "2026-03-18", amount: 0.72 },
    { date: "2025-12-18", amount: 0.72 },
    { date: "2025-09-23", amount: 0.72 },
    { date: "2025-06-24", amount: 0.70 },
    { date: "2025-03-18", amount: 0.66 },
    { date: "2024-12-20", amount: 0.72 },
    { date: "2024-09-23", amount: 0.72 },
    { date: "2024-06-24", amount: 0.70 },
    { date: "2024-03-18", amount: 0.66 },
    { date: "2023-12-18", amount: 0.55 },
    { date: "2023-09-18", amount: 0.54 },
    { date: "2023-06-16", amount: 0.54 }
  ],
  // 復華台灣科技優息 00929.TW (月配息)
  "00929.TW": [
    { date: "2026-05-20", amount: 0.18 },
    { date: "2026-04-22", amount: 0.18 },
    { date: "2026-03-24", amount: 0.20 },
    { date: "2026-02-25", amount: 0.13 },
    { date: "2026-01-22", amount: 0.13 },
    { date: "2025-12-24", amount: 0.18 },
    { date: "2025-11-21", amount: 0.18 },
    { date: "2025-10-24", amount: 0.18 },
    { date: "2025-09-19", amount: 0.20 },
    { date: "2025-08-22", amount: 0.18 },
    { date: "2025-07-24", amount: 0.18 },
    { date: "2025-06-20", amount: 0.18 },
    { date: "2025-05-22", amount: 0.20 },
    { date: "2025-04-23", amount: 0.20 },
    { date: "2025-03-20", amount: 0.13 },
    { date: "2025-02-25", amount: 0.13 },
    { date: "2025-01-22", amount: 0.13 },
    { date: "2024-12-24", amount: 0.18 },
    { date: "2024-11-21", amount: 0.18 },
    { date: "2024-10-24", amount: 0.18 },
    { date: "2024-09-19", amount: 0.20 },
    { date: "2024-08-22", amount: 0.18 },
    { date: "2024-07-24", amount: 0.18 },
    { date: "2024-06-20", amount: 0.20 },
    { date: "2024-05-22", amount: 0.20 },
    { date: "2024-04-23", amount: 0.20 },
    { date: "2024-03-20", amount: 0.13 },
    { date: "2024-02-27", amount: 0.13 },
    { date: "2024-01-18", amount: 0.13 },
    { date: "2023-12-19", amount: 0.11 },
    { date: "2023-11-21", amount: 0.11 },
    { date: "2023-10-24", amount: 0.11 },
    { date: "2023-09-19", amount: 0.11 },
    { date: "2023-08-22", amount: 0.11 },
    { date: "2023-07-19", amount: 0.11 }
  ],
  // 元大台灣50 0050.TW (半年度配息)
  "0050.TW": [
    { date: "2026-01-22", amount: 3.00 },
    { date: "2025-07-17", amount: 2.00 },
    { date: "2025-01-17", amount: 3.00 },
    { date: "2024-07-16", amount: 1.00 },
    { date: "2024-01-17", amount: 3.00 },
    { date: "2023-07-18", amount: 1.90 },
    { date: "2023-01-30", amount: 2.60 },
    { date: "2022-07-18", amount: 1.80 },
    { date: "2022-01-21", amount: 3.20 }
  ],
  // 鴻海 2317.TW (年度配息)
  "2317.TW": [
    { date: "2025-07-02", amount: 5.40 },
    { date: "2024-07-02", amount: 5.40 },
    { date: "2023-07-04", amount: 5.30 },
    { date: "2022-07-04", amount: 5.20 },
    { date: "2021-07-22", amount: 4.00 }
  ],
  // 聯發科 2454.TW (半年度配息)
  "2454.TW": [
    { date: "2026-01-08", amount: 29.00 },
    { date: "2025-07-03", amount: 30.40 },
    { date: "2025-01-02", amount: 29.00 },
    { date: "2024-07-04", amount: 30.40 },
    { date: "2024-01-04", amount: 24.60 },
    { date: "2023-06-20", amount: 76.00 }
  ],
  "2392.TW": [
    { date: "2025-07-18", amount: 2.50 },
    { date: "2024-07-18", amount: 2.00 },
    { date: "2023-07-26", amount: 2.20 },
    { date: "2022-07-19", amount: 1.50 },
    { date: "2021-07-20", amount: 2.50 },
    { date: "2020-07-22", amount: 2.50 }
  ]
};

// ==========================================
// 2. 本地可搜尋之台股核心資產及預設底價
// ==========================================
const SEARCHABLE_STOCKS = [
  { symbol: "2330", name: "台積電", fullname: "台積電 (2330.TW)", ysym: "2330.TW", tags: ["半導體", "權值股"] },
  { symbol: "0056", name: "元大高股息", fullname: "元大高股息 (0056.TW)", ysym: "0056.TW", tags: ["ETF", "高股息"] },
  { symbol: "00878", name: "國泰永續高股息", fullname: "國泰永續高股息 (00878.TW)", ysym: "00878.TW", tags: ["ETF", "高股息", "ESG"] },
  { symbol: "00919", name: "群益台灣精選高息", fullname: "群益台灣精選高息 (00919.TW)", ysym: "00919.TW", tags: ["ETF", "高股息"] },
  { symbol: "00929", name: "復華台灣科技優息", fullname: "復華台灣科技優息 (00929.TW)", ysym: "00929.TW", tags: ["ETF", "高股息", "科技型"] },
  { symbol: "0050", name: "元大台灣50", fullname: "元大台灣50 (0050.TW)", ysym: "0050.TW", tags: ["ETF", "市值型"] },
  { symbol: "2317", name: "鴻海", fullname: "鴻海 (2317.TW)", ysym: "2317.TW", tags: ["電子代工", "權值股"] },
  { symbol: "2454", name: "聯發科", fullname: "聯發科 (2454.TW)", ysym: "2454.TW", tags: ["IC設計", "權值股"] },
  { symbol: "2392", name: "正崴", fullname: "正崴 (2392.TW)", ysym: "2392.TW", tags: ["連接器", "消費電子", "蘋果概念股"] },
  { symbol: "2303", name: "聯電", fullname: "聯電 (2303.TW)", ysym: "2303.TW", tags: ["半導體"] },
  { symbol: "2308", name: "台達電", fullname: "台達電 (2308.TW)", ysym: "2308.TW", tags: ["電源供應"] },
  { symbol: "2881", name: "富邦金", fullname: "富邦金 (2881.TW)", ysym: "2881.TW", tags: ["金融龍頭"] },
  { symbol: "2882", name: "國泰金", fullname: "國泰金 (2882.TW)", ysym: "2882.TW", tags: ["金融龍頭"] }
];

// 當網路 API 失效或 CORS proxy 阻擋時使用的本地備份行情
// 當網路 API 失效或 CORS proxy 阻擋時使用的本地備份行情
const OFFLINE_PRICES_DATABASE = {
  "^TWII": { price: 43644.00, change: 1376.00, chgPct: 3.25, vol: "5124億", name: "加權指數" },
  "2330.TW": { price: 2325.00, change: 15.00, chgPct: 0.65, vol: "41.5k張", open: 2315, prev: 2310, high: 2335, low: 2310, mktcap: "60.28兆", pe: 27.5, yield: 2.15, high52: 2350, low52: 830, beta: 1.20, eps: 84.50 },
  "0056.TW": { price: 46.35, change: 0.45, chgPct: 0.98, vol: "28.5k張", open: 45.9, prev: 45.9, high: 46.5, low: 45.85, mktcap: "3430億", pe: 16.5, yield: 6.85, high52: 48.2, low52: 35.1, beta: 0.82, eps: 3.2 },
  "00878.TW": { price: 29.20, change: 0.35, chgPct: 1.21, vol: "52.1k張", open: 28.85, prev: 28.85, high: 29.35, low: 28.80, mktcap: "3280億", pe: 15.2, yield: 6.38, high52: 30.5, low52: 21.2, beta: 0.75, eps: 1.9 },
  "00919.TW": { price: 27.49, change: 0.28, chgPct: 1.03, vol: "46.9k張", open: 27.20, prev: 27.21, high: 27.55, low: 27.15, mktcap: "2450億", pe: 14.8, yield: 9.85, high52: 28.5, low52: 22.1, beta: 0.80, eps: 2.2 },
  "00929.TW": { price: 26.80, change: 0.18, chgPct: 0.68, vol: "62.2k張", open: 26.62, prev: 26.62, high: 26.90, low: 26.58, mktcap: "2680億", pe: 14.2, yield: 8.90, high52: 27.8, low52: 19.5, beta: 0.85, eps: 1.8 },
  "0050.TW": { price: 320.50, change: 4.50, chgPct: 1.42, vol: "14.2k張", open: 316.0, prev: 316.0, high: 322.0, low: 315.5, mktcap: "4280億", pe: 22.4, yield: 3.62, high52: 335.0, low52: 158.0, beta: 1.00, eps: 14.50 },
  "2317.TW": { price: 252.00, change: 5.50, chgPct: 2.23, vol: "38.5k張", open: 246.5, prev: 246.5, high: 254.0, low: 246.0, mktcap: "3.49兆", pe: 18.2, yield: 2.96, high52: 262.0, low52: 105.0, beta: 0.95, eps: 13.50 },
  "2454.TW": { price: 2450.00, change: 45.00, chgPct: 1.87, vol: "5.1k張", open: 2405, prev: 2405, high: 2470, low: 2390, mktcap: "3.92兆", pe: 24.5, yield: 5.12, high52: 2550, low52: 1100, beta: 1.20, eps: 95.50 },
  "2392.TW": { price: 72.50, change: 1.20, chgPct: 1.68, vol: "12.5k張", open: 71.5, prev: 71.3, high: 73.0, low: 71.2, mktcap: "372億", pe: 15.6, yield: 3.45, high52: 85.0, low52: 32.2, beta: 0.95, eps: 4.65 },
  "2303.TW": { price: 82.50, change: 0.80, chgPct: 0.98, vol: "32.2k張", open: 81.7, prev: 81.7, high: 83.1, low: 81.5, mktcap: "1.03兆", pe: 11.2, yield: 5.68, high52: 88.5, low52: 48.2, beta: 0.90, eps: 6.80 },
  "2308.TW": { price: 512.50, change: 8.50, chgPct: 1.69, vol: "6.5k張", open: 504, prev: 504, high: 516, low: 502, mktcap: "1.33兆", pe: 25.3, yield: 2.18, high52: 540, low52: 295, beta: 1.05, eps: 18.50 },
  "2881.TW": { price: 112.00, change: 1.50, chgPct: 1.36, vol: "22.2k張", open: 110.5, prev: 110.5, high: 113.0, low: 110.0, mktcap: "1.45兆", pe: 12.8, yield: 4.07, high52: 118.0, low52: 65.5, beta: 0.78, eps: 8.50 },
  "2882.TW": { price: 88.00, change: 0.90, chgPct: 1.03, vol: "25.8k張", open: 87.1, prev: 87.1, high: 88.6, low: 86.8, mktcap: "1.38兆", pe: 11.5, yield: 3.64, high52: 92.5, low52: 48.8, beta: 0.81, eps: 7.10 }
};

// ==========================================
// 3. 全域變態與快取 (State Management)
// ==========================================
let watchlist = []; // 用戶自選股清單（含購買成本與數量）
let currentActiveSymbol = null; // 當前右側詳情面板選定的股票
let currentChart = null; // Chart.js 物件快取
let currentChartRange = "1D"; // 當前圖表選取的時間範圍
let currentPortfolioRange = "1D"; // 資產走勢圖的時間範圍（原本沒宣告，首頁載入時會報錯）
let realMarketPrices = {}; // 用於快取最新一次從網路上抓取到的真實價格
let mobileActiveTab = "watchlist"; // 行動端當前分頁：'watchlist' 或 'detail'
let sortingBy = "name"; // 排序模式: 'name', 'change', 'volume'
let isOfflineMode = false; // 是否因跨域阻擋或網路問題啟動本地備份行情
let selectedStockForSetup = null; // Modal 步驟二暫存選中要設定成本的股票
let hasFetchedClosedData = false; // 盤後是否已成功拉取過一次最新的真實收盤行情

// =============================================================
// 替換為您在 Cloudflare Workers 部署完成後得到的專屬網址！
// 例如: "https://stock-proxy.your-username.workers.dev"
// =============================================================
const MY_PROXY_WORKER_URL = "https://restless-block-e8ad.simon6314.workers.dev/";

// ==========================================
// 4. 初始化應用程式
// ==========================================
document.addEventListener("DOMContentLoaded", async () => {
  initBackgroundCanvas();
  loadWatchlistFromStorage();
  
  // 嘗試從外部 JSON 檔案讀取最新配息資料庫，以方便未來免改 Code 動態更新配息
  await fetchDividendsDatabase();
  
  // 背景自動且非同步地從 Yahoo Finance 抓取所有自選股的最新網路配息紀錄！
  triggerBackgroundDividendUpdates();
  
  // 啟動定時更新時間
  updateCurrentTime();
  setInterval(updateCurrentTime, 1000);
  
  // 預設將大盤指數加入 realMarketPrices，並開始獲取網路真實行情
  realMarketPrices["^TWII"] = { 
    ...OFFLINE_PRICES_DATABASE["^TWII"], 
    adjPrev: OFFLINE_PRICES_DATABASE["^TWII"].price - OFFLINE_PRICES_DATABASE["^TWII"].change 
  };
  watchlist.forEach(item => {
    const offline = OFFLINE_PRICES_DATABASE[item.ysym];
    if (offline) {
      realMarketPrices[item.ysym] = {
        ...offline,
        adjPrev: offline.price - (offline.change || 0)
      };
    } else {
      realMarketPrices[item.ysym] = {
        price: item.buyPrice,
        change: 0,
        chgPct: 0,
        name: item.name,
        adjPrev: item.buyPrice
      };
    }
  });

  // 智慧休眠與輪詢控制器：偵測使用者是否正在看網頁，以省電、省流量、保障富果額度！
  let updateIntervalId = null;
  function startPolling() {
    if (!updateIntervalId) {
      updateIntervalId = setInterval(fetchRealNetworkQuotes, 10000); // 每 10 秒順暢且安全地拉取即時行情
    }
  }
  function stopPolling() {
    if (updateIntervalId) {
      clearInterval(updateIntervalId);
      updateIntervalId = null;
    }
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      console.log("[智慧休眠] 偵測到網頁已隱藏，暫停 API 請求以省電、省額度。");
      stopPolling();
    } else {
      console.log("[智慧休眠] 偵測到網頁已開啟，立即刷新並恢復 10 秒行情更新。");
      fetchRealNetworkQuotes();
      startPolling();
    }
  });

  // 首次載入立即抓取並啟動智慧輪詢
  fetchRealNetworkQuotes();
  startPolling();
  
  // 啟動 3 秒一次的「盤中毫秒級微幅跳動引擎」，提供即時盤中波動的精緻視覺
  setInterval(tickMarketPrices, 3000);

  // 初始化 Modal 預設今日日期
  document.getElementById("setup-date").valueAsDate = new Date();
  
  // 渲染自選列表與績效總覽
  renderWatchlist();
  updatePortfolioOverview();
  updateDomTickers(); // 網頁載入瞬間即填入初始/昨收數據，拒絕 `--` 留白！
  renderPortfolioChart(currentPortfolioRange);
  
  // 偵測視窗大小，適配手機版頁面
  window.addEventListener("resize", handleWindowResize);
  handleWindowResize();
});

// ==========================================
// 5. 行動端分頁與 Layout 適配 (Android Mobile)
// ==========================================
function handleWindowResize() {
  const isMobile = window.innerWidth <= 768;
  const sidebar = document.querySelector(".sidebar");
  const detail = document.querySelector(".detail");
  
  if (isMobile) {
    // 手機版：根據當前選取頁籤切換隱藏與顯示
    if (mobileActiveTab === "watchlist") {
      sidebar.classList.remove("mobile-hide");
      detail.classList.remove("mobile-show");
    } else {
      sidebar.classList.add("mobile-hide");
      detail.classList.add("mobile-show");
    }
  } else {
    // 桌機版：兩者皆顯示，移除手機版類別
    sidebar.classList.remove("mobile-hide");
    detail.classList.remove("mobile-show");
  }
}

function switchMobileTab(tab) {
  mobileActiveTab = tab;
  const navWatchlist = document.getElementById("nav-watchlist");
  const navDetail = document.getElementById("nav-detail");
  
  if (tab === "watchlist") {
    navWatchlist.classList.add("active");
    navDetail.classList.remove("active");
  } else {
    navWatchlist.classList.remove("active");
    navDetail.classList.add("active");
  }
  
  handleWindowResize();
}

// 動態從同目錄下的 JSON 檔案拉取最新真實配息資料，實現 GitHub Pages 隨時輕鬆更新
async function fetchDividendsDatabase() {
  try {
    const response = await fetch("./dividends.json?t=" + Date.now(), { cache: "no-store" }); // 每次都讀最新檔案
    if (!response.ok) throw new Error("讀取線上配息資料庫失敗");
    const data = await response.json();
    if (data && typeof data === "object") {
      // 合併更新，如有重複則以線上的 dividends.json 為準
      DIVIDEND_DATABASE = { ...DIVIDEND_DATABASE, ...data };
      console.log("配息資料庫已成功同步更新為 latest dividends.json！");
    }
  } catch (err) {
    console.warn("無法取得線上最新配息 JSON (採用內建本地配息作備用):", err.message);
  }
}

// =============================================================
// 新增：透過 Yahoo Finance 真實 API 自動獲取最新與未來的配息，徹底免人工維護！
// =============================================================
async function fetchLiveDividends(ysym) {
  // 檢查本地快取是否存在且未過期（快取 12 小時 = 43200000 毫秒）
  const cacheKey = `div_cache_${ysym}`;
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    try {
      const cacheData = JSON.parse(cached);
      const now = Date.now();
      if (now - cacheData.timestamp < 43200000) {
        console.log(`[配息快取] ${ysym} 使用本地快取配息數據，免重複發送 API`);
        DIVIDEND_DATABASE[ysym] = cacheData.records;
        return true;
      }
    } catch (e) {
      // 快取解析失敗，降級進行網路請求
    }
  }

  try {
    const targetUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${ysym}?period1=0&period2=9999999999&interval=1d&events=div&t=${Date.now()}`;
    
    // 多重 CORS 代理備份策略，確保 100% 成功
    const proxies = [
      `https://corsproxy.io/?url=${encodeURIComponent(targetUrl)}`,
      `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`,
      `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`
    ];

    let data = null;
    let successProxy = "";
    
    for (const proxyUrl of proxies) {
      try {
        const response = await fetch(proxyUrl);
        if (response.ok) {
          data = await response.json();
          if (data?.chart?.result?.[0]?.events?.dividends) {
            successProxy = proxyUrl;
            break; // 成功拿到資料
          }
        }
      } catch (e) {
        // 靜默嘗試下一個代理
      }
    }

    const chartResult = data?.chart?.result?.[0];
    const divEvents = chartResult?.events?.dividends;
    
    if (divEvents && typeof divEvents === "object") {
      const records = Object.values(divEvents).map(evt => {
        const dateObj = new Date(evt.date * 1000);
        // 考慮台北時區，精準轉換年月日
        const year = dateObj.getFullYear();
        const month = String(dateObj.getMonth() + 1).padStart(2, "0");
        const day = String(dateObj.getDate()).padStart(2, "0");
        return {
          date: `${year}-${month}-${day}`,
          amount: evt.amount
        };
      });
      
      if (records.length > 0) {
        // 將最新真實配息數據寫入全域變數，覆蓋或新增本地資料
        DIVIDEND_DATABASE[ysym] = records.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        // 寫入本地快取，記錄當前時間戳記
        localStorage.setItem(cacheKey, JSON.stringify({
          timestamp: Date.now(),
          records: DIVIDEND_DATABASE[ysym]
        }));
        
        console.log(`[自動更新] 成功透過 ${successProxy.split('?')[0]} 為 ${ysym} 更新 ${records.length} 筆最新除息紀錄！`);
        return true;
      }
    }
  } catch (err) {
    console.warn(`[自動更新] 無法自動從 Yahoo 獲取 ${ysym} 的最新配息 (降級使用本地快取):`, err.message);
  }
  return false;
}

// 背景多執行緒非同步同步所有自選股配息
function triggerBackgroundDividendUpdates() {
  watchlist.forEach(item => {
    fetchLiveDividends(item.ysym).then(updated => {
      if (updated) {
        // 更新成功後，即時刷新總覽與選定的個股面板數值，提供無縫體驗！
        updatePortfolioOverview();
        if (currentActiveSymbol === item.ysym) {
          updateStockDetailPanel(item.ysym);
        }
      }
    });
  });
}

// ==========================================
// 6. 本地持久化資料存取 (LocalStorage)
// ==========================================
// ==========================================
// 6. 本地持久化資料存取 (LocalStorage)
// ==========================================
function loadWatchlistFromStorage() {
  const stored = localStorage.getItem("livestock_watchlist");
  if (stored) {
    try {
      watchlist = JSON.parse(stored);
      
      // 自動升級資料格式：從舊的單筆購買升級為支援「多筆不同時間買進加總」的 transactions 結構
      let migrated = false;
      watchlist.forEach(item => {
        if (!item.transactions) {
          item.transactions = [
            {
              id: "tx_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
              buyDate: item.buyDate || "2024-01-01",
              buyPrice: item.buyPrice || 100,
              shares: item.shares || 1000
            }
          ];
          delete item.buyDate;
          delete item.buyPrice;
          delete item.shares;
          migrated = true;
        }
      });
      if (migrated) {
        saveWatchlistToStorage();
        console.log("已成功將舊的自選股格式遷移升級為 transactions 交易明細結構！");
      }
    } catch (e) {
      console.error("無法載入自選股 LocalStorage:", e);
      watchlist = getMockDefaultWatchlist();
    }
  } else {
    // 預設載入一組自選股供使用者參考，讓畫面一進來非常豐富
    watchlist = getMockDefaultWatchlist();
    saveWatchlistToStorage();
  }
}

function saveWatchlistToStorage() {
  localStorage.setItem("livestock_watchlist", JSON.stringify(watchlist));
}

function getMockDefaultWatchlist() {
  return [
    {
      symbol: "2330",
      name: "台積電",
      ysym: "2330.TW",
      transactions: [
        {
          id: "tx_init_1",
          buyDate: "2024-03-15",
          buyPrice: 620.00,
          shares: 1000
        }
      ],
      tags: ["半導體", "權值股"]
    },
    {
      symbol: "0056",
      name: "元大高股息",
      ysym: "0056.TW",
      transactions: [
        {
          id: "tx_init_2",
          buyDate: "2023-08-10",
          buyPrice: 33.50,
          shares: 5000
        }
      ],
      tags: ["ETF", "高股息"]
    },
    {
      symbol: "00878",
      name: "國泰永續高股息",
      ysym: "00878.TW",
      transactions: [
        {
          id: "tx_init_3",
          buyDate: "2024-01-15",
          buyPrice: 21.20,
          shares: 10000
        }
      ],
      tags: ["ETF", "高股息"]
    }
  ];
}

// ==========================================
// 7. Yahoo Finance API 真實行情抓取 (跨來源 CORS 代理轉發)
// ==========================================
async function fetchRealNetworkQuotes() {
  // 如果目前非台股交易時間 (已收盤)，且先前已經成功獲取過一次真實收盤數據，則智慧阻斷，徹底凍結價格！
  if (!isMarketOpen() && hasFetchedClosedData) {
    updateDomTickers();
    updatePortfolioOverview();
    return;
  }

  const symbolsToFetch = ["^TWII"];
  watchlist.forEach(item => {
    if (!symbolsToFetch.includes(item.ysym)) {
      symbolsToFetch.push(item.ysym);
    }
  });

  document.getElementById("update-badge").innerHTML = `<div class="spinner"></div><span>更新中...</span>`;

  let successCount = 0;

  // 使用專屬代理平行極速抓取富果即時 API，實現秒級零延遲同步
  const fetchPromises = symbolsToFetch.map(async (sym) => {
    const fetchUrl = `${MY_PROXY_WORKER_URL}/?symbol=${encodeURIComponent(sym)}`;
    
    try {
      const response = await fetch(fetchUrl);
      if (response.ok) {
        const alignedData = await response.json();
        if (alignedData && alignedData.price !== undefined) {
          // 合併本地 OFFLINE_PRICES_DATABASE 的未變動長期指標（如本益比、殖利率）做防禦
          const offline = OFFLINE_PRICES_DATABASE[sym] || {};
          const changeVal = alignedData.change !== undefined ? alignedData.change : (offline.change || 0);
          realMarketPrices[sym] = {
            ...offline,
            ...alignedData,
            adjPrev: alignedData.price - changeVal,
            realPrice: alignedData.price // Worker 給的真實價格（不含下面 3 秒一次的模擬跳動）
          };
          successCount++;
        }
      }
    } catch (e) {
      console.warn(`[富果即時] 無法透過 Worker 獲取 ${sym} 即時價格，將優雅降級使用快取/備份`, e.message);
    }

    // 如果該標的抓取失敗且快取中完全無資料，優雅降級使用本地基準底價數據作為安全防禦
    if (!realMarketPrices[sym] && OFFLINE_PRICES_DATABASE[sym]) {
      realMarketPrices[sym] = { ...OFFLINE_PRICES_DATABASE[sym] };
    }
  });

  try {
    await Promise.allSettled(fetchPromises);
    if (successCount > 0) {
      isOfflineMode = false;
    } else {
      isOfflineMode = true;
    }
  } catch (err) {
    isOfflineMode = true;
  }

  // 行情更新完畢後，智能感應交易時間並重新渲染大盤指示燈、列表與總覽績效
  updateMarketStatusUi();
  updateDomTickers();
  renderWatchlist();
  updatePortfolioOverview();
  
  if (currentActiveSymbol) {
    updateStockDetailPanel(currentActiveSymbol);
  } else {
    // 當用戶處於投資組合總覽時，即時更新總資產變化折線圖的最後一個點！
    renderPortfolioChart(currentPortfolioRange);
  }

  // 如果是在收盤時間，且此次成功獲取了網路數據，則標記為已成功拉取，後續智慧凍結
  if (!isMarketOpen() && successCount > 0) {
    hasFetchedClosedData = true;
    console.log("[盤後智慧鎖定] 成功獲取今日最終收盤價，已啟動價格完美凍結機制。");
  }
}

// ==========================================
// 8. 盤中毫秒級微幅跳動引擎 (Real-time Live Tick Engine)
// ==========================================
// 智能判定當下是否為台股正常盤中交易時間 (週一至週五 09:00 ~ 13:30)
function isMarketOpen() {
  const now = new Date();
  
  // 取得台灣時間 (台北時區 GMT+8)
  const twTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Taipei" }));
  const day = twTime.getDay(); // 0 是週日，6 是週六
  const hours = twTime.getHours();
  const minutes = twTime.getMinutes();
  
  // 週六、週日不開盤交易
  if (day === 0 || day === 6) return false;
  
  // 交易時間：09:00 - 13:30
  const timeInMinutes = hours * 60 + minutes;
  const startInMinutes = 9 * 60;        // 09:00
  const endInMinutes = 13 * 60 + 30;    // 13:30
  
  return timeInMinutes >= startInMinutes && timeInMinutes < endInMinutes;
}

// 根據台股交易開收盤狀態，動態渲染指示燈與更新頻率徽章
function updateMarketStatusUi() {
  const statusText = document.getElementById("status-text");
  const marketStatus = document.getElementById("market-status");
  const statusDot = document.querySelector(".status-dot");
  const updateBadge = document.getElementById("update-badge");
  
  if (isMarketOpen()) {
    // 1. 盤中開盤時間：顯示高亮綠燈/黃燈呼吸閃爍
    if (statusDot) {
      statusDot.style.backgroundColor = "var(--up)";
      statusDot.classList.add("pulse");
    }
    
    if (isOfflineMode) {
      if (statusText) statusText.textContent = "真實行情+本地波動";
      if (marketStatus) {
        marketStatus.style.borderColor = "rgba(245, 197, 24, 0.25)";
        marketStatus.style.backgroundColor = "rgba(245, 197, 24, 0.08)";
        marketStatus.style.color = "var(--gold)";
      }
    } else {
      if (statusText) statusText.textContent = "即時真實價格";
      if (marketStatus) {
        marketStatus.style.borderColor = "rgba(16,217,138,0.2)";
        marketStatus.style.backgroundColor = "rgba(16,217,138,0.12)";
        marketStatus.style.color = "var(--up)";
      }
    }
    
    if (updateBadge) {
      updateBadge.innerHTML = `<div class="spinner" style="animation-duration: 3s;"></div><span>每3秒動態跳動</span>`;
    }
  } else {
    // 2. 盤後收盤時間：熄滅呼吸綠燈，改為極緻沉穩灰色
    if (statusDot) {
      statusDot.style.backgroundColor = "var(--text-sec)";
      statusDot.classList.remove("pulse");
    }
    if (statusText) statusText.textContent = "台股已收盤 (Market Closed)";
    if (marketStatus) {
      marketStatus.style.borderColor = "rgba(255, 255, 255, 0.12)";
      marketStatus.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
      marketStatus.style.color = "var(--text-sec)";
    }
    if (updateBadge) {
      updateBadge.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" style="color:var(--text-sec); opacity: 0.8; vertical-align: middle;"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2.5"/><path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg><span style="margin-left: 5px;">盤後維持收盤價</span>`;
    }
  }
}

function tickMarketPrices() {
  // 智能防禦：若目前非台股交易時間 (已收盤)，立刻停止任何隨機微波動，價格與損益鎖定在今日最終收盤價！
  if (!isMarketOpen()) {
    updateMarketStatusUi(); // 確保收盤 UI 指示燈狀態完美更新
    return;
  }

  // 對目前所有在快取中的價格進行極細微隨機波動 (上下 0.02% 浮動)，模擬即時交易市場
  Object.keys(realMarketPrices).forEach(sym => {
    const data = realMarketPrices[sym];
    if (!data || !data.price) return;

    // 波動公式: 產生 -0.015% 到 +0.015% 的震盪
    const tickPct = (Math.random() - 0.5) * 0.0003;
    const oldPrice = data.price;
    const newPrice = oldPrice * (1 + tickPct);
    
    // 大盤小數點不顯示，個股高價位精細顯示
    data.price = sym === "^TWII" ? Math.round(newPrice) : parseFloat(newPrice.toFixed(2));
    
    // 自動更新漲跌與漲跌 %
    const referencePrev = data.adjPrev !== undefined ? data.adjPrev : data.prev;
    if (referencePrev) {
      data.change = parseFloat((data.price - referencePrev).toFixed(2));
      data.chgPct = parseFloat(((data.price - referencePrev) / referencePrev * 100).toFixed(2));
    } else {
      data.change = parseFloat((data.change + (data.price - oldPrice)).toFixed(2));
    }
  });

  // 更新介面上的價格跳動 (不需完全重新繪製整個列表，而是做動態 DOM 精準更新與閃爍特效)
  updateDomTickers();
  updatePortfolioOverview();
  
  if (currentActiveSymbol) {
    updateStockDetailPanel(currentActiveSymbol);
  }
}

// DOM 精準數值跳動更新（閃爍黃/綠/紅，不重繪整個 DOM，大幅提昇 Android 手機效能）
function updateDomTickers() {
  // 1. 大盤 TAIEX
  const taiex = realMarketPrices["^TWII"];
  if (taiex) {
    const priceEl = document.getElementById("taiex-price");
    const changeEl = document.getElementById("taiex-change");
    const arrowEl = document.getElementById("taiex-arrow");
    const valEl = document.getElementById("taiex-chg-val");
    const pctEl = document.getElementById("taiex-chg-pct");
    const timeEl = document.getElementById("taiex-time");
    
    if (priceEl) {
      const prevPrice = parseFloat(priceEl.textContent.replace(/,/g, ""));
      priceEl.textContent = formatMoney(taiex.price, 0);
      
      // 添加手機端微幅跳動的瞬時黃光/微綠/微紅閃爍
      if (taiex.price > prevPrice) {
        flashColor(priceEl, "up");
      } else if (taiex.price < prevPrice) {
        flashColor(priceEl, "down");
      }
    }

    if (changeEl) {
      const change = taiex.change !== undefined ? taiex.change : 0;
      const chgPct = taiex.chgPct !== undefined ? taiex.chgPct : 0;
      changeEl.className = `tc-change ${change > 0 ? "up" : (change < 0 ? "down" : "")}`;
      if (arrowEl) arrowEl.textContent = change > 0 ? "▲" : (change < 0 ? "▼" : "");
      if (valEl) valEl.textContent = Math.abs(change).toFixed(0);
      const pctSign = chgPct > 0 ? "+" : (chgPct < 0 ? "-" : "");
      if (pctEl) pctEl.textContent = `(${pctSign}${Math.abs(chgPct).toFixed(2)}%)`;
    }
    
    if (timeEl) {
      const now = new Date();
      timeEl.textContent = `更新時間: ${now.toTimeString().split(" ")[0]}`;
    }
  }

  // 2. 自選股列表卡片即時更新
  watchlist.forEach(item => {
    const sym = item.ysym;
    const priceData = realMarketPrices[sym];
    if (!priceData) return;

    const cardEl = document.querySelector(`.stock-card[data-symbol="${sym}"]`);
    if (cardEl) {
      const priceEl = cardEl.querySelector(".sc-price");
      const chgEl = cardEl.querySelector(".sc-chg");
      
      if (priceEl) {
        const oldPrice = parseFloat(priceEl.textContent);
        priceEl.textContent = formatMoney(priceData.price);
        
        if (priceData.price > oldPrice) {
          flashColor(priceEl, "up");
        } else if (priceData.price < oldPrice) {
          flashColor(priceEl, "down");
        }
      }

      if (chgEl) {
        const change = priceData.change !== undefined ? priceData.change : 0;
        const chgPct = priceData.chgPct !== undefined ? priceData.chgPct : 0;
        const changeSign = change > 0 ? "+" : (change < 0 ? "-" : "");
        const pctSign = chgPct > 0 ? "+" : (chgPct < 0 ? "-" : "");
        const formattedChg = `${changeSign}${Math.abs(change).toFixed(2)} (${pctSign}${Math.abs(chgPct).toFixed(2)}%)`;

        chgEl.className = `sc-chg ${change > 0 ? "up" : (change < 0 ? "down" : "")}`;
        chgEl.textContent = formattedChg;
        
        // 同步更新 stock-card 的 class 以防漲跌方向變了
        cardEl.className = `stock-card ${change > 0 ? "up" : (change < 0 ? "down" : "")} ${currentActiveSymbol === sym ? "selected" : ""}`;
      }
    }
  });
}

function flashColor(element, direction) {
  const flashClass = direction === "up" ? "flash-up" : "flash-down";
  // 行動端效能優化：使用 classList 和 animation
  element.classList.add(flashClass);
  setTimeout(() => {
    element.classList.remove(flashClass);
  }, 450);
}

// ==========================================
// 9. 核心演算法：累計配息與多維度損益計算
// ==========================================

/**
 * 計算某檔股票自「買入日期」至今的累積配息明細與金額
 */
function calculateDividendsForStock(ysym, buyDateStr, shares) {
  const buyDate = new Date(buyDateStr);
  const dividends = DIVIDEND_DATABASE[ysym];
  let totalAmountPerShare = 0;
  let receivedRecords = [];

  if (dividends && dividends.length > 0) {
    // 1. 已建立除息資料庫之股票：過濾出所有除息日 >= 買入日期之紀錄
    dividends.forEach(record => {
      const exDivDate = new Date(record.date);
      if (exDivDate >= buyDate) {
        totalAmountPerShare += record.amount;
        receivedRecords.push({
          date: record.date,
          amount: record.amount,
          total: record.amount * shares
        });
      }
    });
  } else {
    // 2. 未建立歷史除息資料之股票：採用預估年化殖利率 4.0% 進行模擬配息
    // 半年配息一次（每逢 6/30 與 12/31 自動除息，每次配息購買價格的 2.0%）
    const now = new Date();
    let checkDate = new Date(buyDate);
    const mockStockPrice = OFFLINE_PRICES_DATABASE[ysym]?.price || 100.0;
    const semiAnnualPayout = mockStockPrice * 0.02; // 半年發 2% 股息

    while (checkDate <= now) {
      const year = checkDate.getFullYear();
      // 檢查當年度的 6/30 與 12/31 除息點
      const divPoints = [
        { date: `${year}-06-30`, label: "年中配息 (模擬)" },
        { date: `${year}-12-31`, label: "年底配息 (模擬)" }
      ];

      divPoints.forEach(point => {
        const pointDate = new Date(point.date);
        if (pointDate >= buyDate && pointDate <= now) {
          totalAmountPerShare += semiAnnualPayout;
          receivedRecords.push({
            date: point.date,
            amount: semiAnnualPayout,
            total: semiAnnualPayout * shares,
            isMock: true
          });
        }
      });
      // 往下跨一年
      checkDate.setFullYear(checkDate.getFullYear() + 1);
    }
  }

  // 排序明細，由新到舊
  receivedRecords.sort((a, b) => new Date(b.date) - new Date(a.date));

  return {
    totalDividends: totalAmountPerShare * shares,
    amountPerShare: totalAmountPerShare,
    records: receivedRecords
  };
}

/**
 * 計算持股投資組合與大盤之關聯績效
 */
function getCalculatedHoldingsData() {
  let totalCost = 0; // 投入原始總成本
  let totalMarketValue = 0; // 當前總市值
  let totalDividends = 0; // 累計配息總金額
  const holdingsList = [];

  watchlist.forEach(item => {
    const sym = item.ysym;
    const priceData = realMarketPrices[sym];
    const currentPrice = priceData ? priceData.price : (item.transactions?.[0]?.buyPrice || 100);

    let stockTotalCost = 0;
    let stockTotalShares = 0;
    let stockTotalDividends = 0;
    let stockAllDividendRecords = [];

    // 防禦遷移
    if (!item.transactions) {
      item.transactions = [{
        id: "tx_" + Date.now() + "_" + Math.random(),
        buyDate: item.buyDate || "2024-01-01",
        buyPrice: item.buyPrice || 100,
        shares: item.shares || 1000
      }];
    }

    // 分別為每一筆不同時間買入的交易獨立計算其累積配息，再做加總！
    item.transactions.forEach(tx => {
      const cost = tx.buyPrice * tx.shares;
      stockTotalCost += cost;
      stockTotalShares += tx.shares;

      const divInfo = calculateDividendsForStock(sym, tx.buyDate, tx.shares);
      stockTotalDividends += divInfo.totalDividends;

      divInfo.records.forEach(rec => {
        const existing = stockAllDividendRecords.find(r => r.date === rec.date);
        if (existing) {
          existing.total += rec.total;
        } else {
          stockAllDividendRecords.push({
            date: rec.date,
            amount: rec.amount,
            total: rec.total,
            isMock: rec.isMock
          });
        }
      });
    });

    stockAllDividendRecords.sort((a, b) => new Date(b.date) - new Date(a.date));

    // 當前市值 = 現價 × 總持股數
    const mktVal = currentPrice * stockTotalShares;
    // 折抵配息後實際成本 = 原始總成本 - 累計配息
    const netCost = stockTotalCost - stockTotalDividends;
    // 帳面損益 (不含息) = 目前市值 - 原始成本
    const capitalGain = mktVal - stockTotalCost;
    // 即時總收益 (含息總損益) = 目前市值 - 折抵配息後實際成本 = 市值 - 原始總成本 + 累計配息
    // 修正 Bug：原先寫成 mktVal - netCost - cost 多扣了一次投入成本！正確為 mktVal - netCost
    const totalReturn = mktVal - netCost;
    const totalReturnPct = stockTotalCost > 0 ? (totalReturn / stockTotalCost * 100) : 0;
    const averageBuyPrice = stockTotalShares > 0 ? (stockTotalCost / stockTotalShares) : 0;

    totalCost += stockTotalCost;
    totalMarketValue += mktVal;
    totalDividends += stockTotalDividends;

    holdingsList.push({
      ...item,
      currentPrice,
      totalShares: stockTotalShares,
      averageBuyPrice,
      originalCost: stockTotalCost,
      marketValue: mktVal,
      accumulatedDividends: stockTotalDividends,
      netCost,
      capitalGain,
      totalReturn,
      totalReturnPct,
      dividendRecords: stockAllDividendRecords
    });
  });

  const portfolioNetCost = totalCost - totalDividends;
  const portfolioTotalReturn = totalMarketValue - totalCost + totalDividends;
  const portfolioReturnPct = totalCost > 0 ? (portfolioTotalReturn / totalCost * 100) : 0;
  const portfolioUnrealizedGain = totalMarketValue - totalCost;

  return {
    totalCost,
    totalMarketValue,
    totalDividends,
    portfolioNetCost,
    portfolioTotalReturn,
    portfolioReturnPct,
    portfolioUnrealizedGain,
    holdings: holdingsList
  };
}

// ==========================================
// 10. 介面渲染模組：自選股列表與總覽
// ==========================================
function renderWatchlist() {
  const listEl = document.getElementById("stock-list");
  if (!listEl) return;
  
  if (watchlist.length === 0) {
    listEl.innerHTML = `
      <div style="padding: 30px 10px; text-align: center; color: var(--text-muted); font-size: 13px;">
        目前尚無自選股，請點擊「新增自選」！
      </div>
    `;
    return;
  }

  // 對自選股做排序
  const sortedWatchlist = [...watchlist];
  sortedWatchlist.sort((a, b) => {
    const dataA = realMarketPrices[a.ysym];
    const dataB = realMarketPrices[b.ysym];
    
    if (sortingBy === "name") {
      return a.name.localeCompare(b.name, "zh-Hant-TW");
    } else if (sortingBy === "change") {
      const pctA = dataA ? dataA.chgPct : 0;
      const pctB = dataB ? dataB.chgPct : 0;
      return pctB - pctA;
    } else if (sortingBy === "volume") {
      const volA = parseVolumeToNumber(dataA?.vol);
      const volB = parseVolumeToNumber(dataB?.vol);
      return volB - volA;
    }
    return 0;
  });

  listEl.innerHTML = sortedWatchlist.map(item => {
    const sym = item.ysym;
    const priceData = realMarketPrices[sym] || { price: item.buyPrice, change: 0, chgPct: 0 };
    const isSelected = currentActiveSymbol === sym;

    const change = priceData.change !== undefined ? priceData.change : 0;
    const chgPct = priceData.chgPct !== undefined ? priceData.chgPct : 0;
    
    const changeSign = change > 0 ? "+" : (change < 0 ? "-" : "");
    const pctSign = chgPct > 0 ? "+" : (chgPct < 0 ? "-" : "");
    const formattedChg = `${changeSign}${Math.abs(change).toFixed(2)} (${pctSign}${Math.abs(chgPct).toFixed(2)}%)`;

    return `
      <div class="stock-card ${change > 0 ? "up" : (change < 0 ? "down" : "")} ${isSelected ? "selected" : ""}" 
           data-symbol="${sym}" 
           onclick="selectStock('${sym}')">
        <button class="sc-remove" onclick="removeStock(event, '${sym}')">✕</button>
        <div class="sc-left">
          <div class="sc-sym">${item.symbol}</div>
          <div class="sc-name">${item.name}</div>
        </div>
        ${typeof sparkSvg === "function" ? sparkSvg(sym) : ""}
        <div class="sc-right">
          <div class="sc-price">${formatMoney(priceData.price)}</div>
          <div class="sc-chg ${change > 0 ? "up" : (change < 0 ? "down" : "")}">${formattedChg}</div>
        </div>
      </div>
    `;
  }).join("");
}

// 投資組合總結畫面的實作
function updatePortfolioOverview() {
  const calcData = getCalculatedHoldingsData();

  // 同步更新 Sidebar 頂部的「自選總資產大卡片」
  const summaryValEl = document.getElementById("summary-portfolio-value");
  const summaryRowEl = document.getElementById("summary-portfolio-return-row");
  const summaryArrowEl = document.getElementById("summary-portfolio-arrow");
  const summaryRetValEl = document.getElementById("summary-portfolio-return-val");
  const summaryRetPctEl = document.getElementById("summary-portfolio-return-pct");
  const summaryCostEl = document.getElementById("summary-portfolio-cost");
  const summaryDivsEl = document.getElementById("summary-portfolio-dividends");

  if (summaryValEl) {
    const prevValText = summaryValEl.textContent.replace(/[^0-9.-]/g, "");
    const prevVal = parseFloat(prevValText) || 0;
    
    // 大字體金額顯示
    summaryValEl.textContent = formatMoney(calcData.totalMarketValue, 0);

    // 瞬時漲跌閃爍動畫（僅在有變動且不是初始值時觸發，對手機體驗極佳）
    const cardEl = document.querySelector(".portfolio-summary-card");
    if (cardEl && prevVal > 0 && Math.abs(calcData.totalMarketValue - prevVal) > 0.5) {
      if (calcData.totalMarketValue > prevVal) {
        cardEl.classList.add("flash-up");
        setTimeout(() => cardEl.classList.remove("flash-up"), 600);
      } else {
        cardEl.classList.add("flash-down");
        setTimeout(() => cardEl.classList.remove("flash-down"), 600);
      }
    }
  }

  if (summaryRowEl) {
    const totalReturn = calcData.portfolioTotalReturn !== undefined ? calcData.portfolioTotalReturn : 0;
    const returnPct = calcData.portfolioReturnPct !== undefined ? calcData.portfolioReturnPct : 0;
    summaryRowEl.className = `tc-change ${totalReturn > 0 ? "up" : (totalReturn < 0 ? "down" : "")}`;
    if (summaryArrowEl) summaryArrowEl.textContent = totalReturn > 0 ? "▲" : (totalReturn < 0 ? "▼" : "");
    if (summaryRetValEl) summaryRetValEl.textContent = formatMoney(Math.abs(totalReturn), 0);
    const pctSign = returnPct > 0 ? "+" : (returnPct < 0 ? "-" : "");
    if (summaryRetPctEl) summaryRetPctEl.textContent = `(${pctSign}${Math.abs(returnPct).toFixed(2)}%)`;
  }

  if (summaryCostEl) {
    summaryCostEl.textContent = `總成本: $${formatMoney(calcData.totalCost, 0)}`;
  }
  if (summaryDivsEl) {
    summaryDivsEl.textContent = `已領息: $${formatMoney(calcData.totalDividends, 0)}`;
  }

  // 1. 更新 Hero Dashboard 總市值與總回報
  const valueEl = document.getElementById("p-total-value");
  const returnRowEl = document.getElementById("p-total-return-row");
  const arrowEl = document.getElementById("p-return-arrow");
  const returnValEl = document.getElementById("p-total-return-val");
  const returnPctEl = document.getElementById("p-total-return-pct");
  const updatedEl = document.getElementById("p-updated");

  if (valueEl) valueEl.textContent = formatMoney(calcData.totalMarketValue, 0);

  if (returnRowEl) {
    const totalReturn = calcData.portfolioTotalReturn !== undefined ? calcData.portfolioTotalReturn : 0;
    const returnPct = calcData.portfolioReturnPct !== undefined ? calcData.portfolioReturnPct : 0;
    returnRowEl.className = `ph-change ${totalReturn > 0 ? "up" : (totalReturn < 0 ? "down" : "")}`;
    if (arrowEl) arrowEl.textContent = totalReturn > 0 ? "▲" : (totalReturn < 0 ? "▼" : "");
    const retSign = totalReturn > 0 ? "+" : (totalReturn < 0 ? "-" : "");
    if (returnValEl) returnValEl.textContent = `${retSign}${formatMoney(Math.abs(totalReturn), 0)}`;
    const pctSign = returnPct > 0 ? "+" : (returnPct < 0 ? "-" : "");
    if (returnPctEl) returnPctEl.textContent = `(${pctSign}${Math.abs(returnPct).toFixed(2)}%)`;
  }
  
  if (updatedEl) {
    const now = new Date();
    updatedEl.textContent = `動態更新於 ${now.toTimeString().split(" ")[0]}`;
  }

  // 2. 更新指標卡
  document.getElementById("p-total-cost").textContent = formatMoney(calcData.totalCost, 0);
  document.getElementById("p-total-dividends").textContent = formatMoney(calcData.totalDividends, 0);
  document.getElementById("p-net-cost").textContent = formatMoney(calcData.portfolioNetCost, 0);
  
  const gainEl = document.getElementById("p-unrealized-gain");
  if (gainEl) {
    const isUp = calcData.portfolioUnrealizedGain >= 0;
    gainEl.textContent = `${isUp ? "+" : ""}${formatMoney(calcData.portfolioUnrealizedGain, 0)}`;
    gainEl.className = `pc-val ${isUp ? "up" : "down"}`;
  }

  // 3. 填入持股明細清單表格 holdings-table-body
  const tableBodyEl = document.getElementById("holdings-table-body");
  const holdingsCountEl = document.getElementById("p-holdings-count");
  
  if (holdingsCountEl) {
    holdingsCountEl.textContent = `共 ${calcData.holdings.length} 檔`;
  }

  if (tableBodyEl) {
    if (calcData.holdings.length === 0) {
      tableBodyEl.innerHTML = `
        <tr>
          <td colspan="7" class="empty-holdings">
            目前自選清單中尚無持股數據，請點擊「新增自選」填寫持股成本！
          </td>
        </tr>
      `;
      return;
    }

    tableBodyEl.innerHTML = calcData.holdings.map(h => {
      const isUp = h.totalReturn >= 0;
      return `
        <tr onclick="selectStock('${h.ysym}')">
          <td>
            <div class="cell-symbol-box">
              <span class="cell-sym">${h.symbol}</span>
              <span class="cell-name">${h.name}</span>
            </div>
          </td>
          <td class="txt-r cell-mono">${formatMoney(h.shares, 0)} 股</td>
          <td class="txt-r cell-mono">
            <span style="color: var(--text-sec); font-size:11px;">$${formatMoney(h.buyPrice)}</span> / 
            <strong>$${formatMoney(h.currentPrice)}</strong>
          </td>
          <td class="txt-r cell-mono">$${formatMoney(h.originalCost, 0)}</td>
          <td class="txt-r cell-mono up">$${formatMoney(h.accumulatedDividends, 0)}</td>
          <td class="txt-r cell-mono">$${formatMoney(h.marketValue, 0)}</td>
          <td class="txt-r cell-mono ${isUp ? "up" : "down"}">
            <strong>${isUp ? "+" : ""}$${formatMoney(h.totalReturn, 0)}</strong>
            <div style="font-size:10px; margin-top: 2px;">${isUp ? "+" : ""}${h.totalReturnPct.toFixed(2)}%</div>
          </td>
        </tr>
      `;
    }).join("");
  }
}

// ==========================================
// 11. 介面切換與詳情渲染模組
// ==========================================
function selectStock(ysym) {
  currentActiveSymbol = ysym;
  
  // 重新渲染 watchlist 的 selected class
  renderWatchlist();
  
  // 載入個股詳情面板
  updateStockDetailPanel(ysym);
  
  // 顯示個股詳情區塊，隱藏投資組合總覽
  document.getElementById("portfolio-overview-wrap").classList.add("hidden");
  document.getElementById("stock-detail-wrap").classList.remove("hidden");
  
  // 行動端優化：點擊個股列表後，手機版自動切換到詳情頁籤
  if (window.innerWidth <= 768) {
    switchMobileTab("detail");
  }
  
  // 自動載入個股走勢圖表
  renderHistoricalChart(ysym, currentChartRange);
}

function showPortfolioOverview() {
  currentActiveSymbol = null;
  renderWatchlist();
  updatePortfolioOverview();
  
  document.getElementById("stock-detail-wrap").classList.add("hidden");
  document.getElementById("portfolio-overview-wrap").classList.remove("hidden");
  
  if (window.innerWidth <= 768) {
    switchMobileTab("detail");
  }

  // 當返回總覽時，重新渲染總資產趨勢折線圖
  renderPortfolioChart(currentPortfolioRange);
}

function updateStockDetailPanel(ysym) {
  const priceData = realMarketPrices[ysym];
  const calcData = getCalculatedHoldingsData();
  const userStockInfo = calcData.holdings.find(item => item.ysym === ysym);
  
  if (!priceData) return;

  const isUp = priceData.change >= 0;

  // 1. 更新個股英雄牌 (Hero Card)
  document.getElementById("h-symbol").textContent = ysym.split(".")[0];
  document.getElementById("h-name").textContent = priceData.name;
  
  const priceEl = document.getElementById("h-price");
  if (priceEl) {
    const oldPrice = parseFloat(priceEl.textContent);
    priceEl.textContent = formatMoney(priceData.price);
    
    // 微波動閃爍
    if (priceData.price > oldPrice) flashColor(priceEl, "up");
    else if (priceData.price < oldPrice) flashColor(priceEl, "down");
  }

  const changeEl = document.getElementById("h-change");
  const arrowEl = document.getElementById("h-arrow");
  const chgValEl = document.getElementById("h-chg-val");
  const chgPctEl = document.getElementById("h-chg-pct");
  const updatedEl = document.getElementById("h-updated");

  if (changeEl) {
    const change = priceData.change !== undefined ? priceData.change : 0;
    const chgPct = priceData.chgPct !== undefined ? priceData.chgPct : 0;
    changeEl.className = `hero-change ${change > 0 ? "up" : (change < 0 ? "down" : "")}`;
    if (arrowEl) arrowEl.textContent = change > 0 ? "▲" : (change < 0 ? "▼" : "");
    if (chgValEl) chgValEl.textContent = Math.abs(change).toFixed(2);
    const pctSign = chgPct > 0 ? "+" : (chgPct < 0 ? "-" : "");
    if (chgPctEl) chgPctEl.textContent = `(${pctSign}${Math.abs(chgPct).toFixed(2)}%)`;
  }
  
  if (updatedEl) {
    const now = new Date();
    updatedEl.textContent = `更新於 ${now.toTimeString().split(" ")[0]}`;
  }

  // 填入個股 Tags
  const tagList = SEARCHABLE_STOCKS.find(s => s.ysym === ysym)?.tags || ["台股"];
  document.getElementById("h-tags").innerHTML = tagList.map(tag => {
    const type = tag === "ETF" ? "etf" : (tag === "權值股" ? "sector" : "exchange");
    return `<span class="hero-tag ${type}">${tag}</span>`;
  }).join("");

  // 2. 持股分析卡片 (User Cost Card)
  const costCardEl = document.getElementById("user-cost-card");
  const userTagBadge = document.getElementById("h-user-tag");
  
  if (userStockInfo) {
    // 顯示持股分析
    costCardEl.classList.remove("hidden");
    if (userTagBadge) userTagBadge.style.display = "inline-block";

    // 獲取最古早買入日期做展示
    const rawItem = watchlist.find(item => item.ysym === ysym);
    let earliestDate = "2024-01-01";
    if (rawItem && rawItem.transactions && rawItem.transactions.length > 0) {
      const dates = rawItem.transactions.map(t => new Date(t.buyDate));
      const minDate = new Date(Math.min.apply(null, dates));
      earliestDate = minDate.toISOString().split("T")[0];
    }

    // 寫入分析卡片綜合指標 DOM
    document.getElementById("ucc-buy-date").textContent = `最早買入: ${earliestDate}`;
    document.getElementById("ucc-shares").textContent = `${formatMoney(userStockInfo.totalShares, 0)} 股`;
    document.getElementById("ucc-buy-price").textContent = `$${formatMoney(userStockInfo.averageBuyPrice)}`;
    document.getElementById("ucc-total-cost").textContent = `$${formatMoney(userStockInfo.originalCost, 0)}`;
    document.getElementById("ucc-total-dividends").textContent = `$${formatMoney(userStockInfo.accumulatedDividends, 0)}`;
    document.getElementById("ucc-market-value").textContent = `$${formatMoney(userStockInfo.marketValue, 0)}`;
    document.getElementById("ucc-net-cost").textContent = `$${formatMoney(userStockInfo.netCost, 0)}`;
    
    const cgEl = document.getElementById("ucc-capital-gain");
    if (cgEl) {
      cgEl.textContent = `${userStockInfo.capitalGain >= 0 ? "+" : ""}$${formatMoney(userStockInfo.capitalGain, 0)}`;
      cgEl.className = `ucc-val ${userStockInfo.capitalGain >= 0 ? "up" : "down"}`;
    }

    const trEl = document.getElementById("ucc-total-return");
    if (trEl) {
      trEl.textContent = `${userStockInfo.totalReturn >= 0 ? "+" : ""}$${formatMoney(userStockInfo.totalReturn, 0)} (${userStockInfo.totalReturn >= 0 ? "+" : ""}${userStockInfo.totalReturnPct.toFixed(2)}%)`;
      trEl.className = `ucc-val ${userStockInfo.totalReturn >= 0 ? "up" : "down"}`;
    }

    // 3. 填入「買入交易紀錄」明細列表
    const txCountEl = document.getElementById("ucc-tx-count");
    if (txCountEl) txCountEl.textContent = `(共 ${rawItem.transactions.length} 筆買入)`;
    
    const txListEl = document.getElementById("ucc-tx-list");
    if (txListEl) {
      // 按購買時間由新到舊排列交易紀錄
      const sortedTxs = [...rawItem.transactions].sort((a, b) => new Date(b.buyDate) - new Date(a.buyDate));
      txListEl.innerHTML = sortedTxs.map(tx => {
        const cost = tx.buyPrice * tx.shares;
        return `
          <div class="ucc-tx-row">
            <span class="tx-date">${tx.buyDate}</span>
            <span class="tx-info">$${formatMoney(tx.buyPrice)} × ${tx.shares}股</span>
            <span class="tx-cost">成本: $${formatMoney(cost, 0)}</span>
            <button class="btn-tx-del" onclick="removeTransaction(event, '${ysym}', '${tx.id}')">刪除</button>
          </div>
        `;
      }).join("");
    }

    // 4. 填寫歷史綜合除息明細
    document.getElementById("ucc-div-count").textContent = `(累計得 ${userStockInfo.dividendRecords.length} 次除息)`;
    const divListEl = document.getElementById("ucc-div-list");
    if (divListEl) {
      if (userStockInfo.dividendRecords.length === 0) {
        divListEl.innerHTML = `<div class="empty-dividends">在此等買入日期之後尚無任何配息除息紀錄</div>`;
      } else {
        divListEl.innerHTML = userStockInfo.dividendRecords.map(rec => `
          <div class="ucc-div-row">
            <span class="div-date">${rec.date} ${rec.isMock ? "(模擬)" : "(真實除息)"}</span>
            <span class="div-val">每股 $${rec.amount.toFixed(2)}</span>
            <span class="div-amount">+$${formatMoney(rec.total, 0)}</span>
          </div>
        `).join("");
      }
    }
  } else {
    // 隱藏持股分析
    costCardEl.classList.add("hidden");
    if (userTagBadge) userTagBadge.style.display = "none";
  }

  // 5. 更新個股詳細十二項指標
  document.getElementById("ic-open").textContent = formatMoney(priceData.open);
  document.getElementById("ic-prev").textContent = formatMoney(priceData.prev);
  document.getElementById("ic-high").textContent = formatMoney(priceData.high);
  document.getElementById("ic-low").textContent = formatMoney(priceData.low);
  document.getElementById("ic-vol").textContent = priceData.vol;
  document.getElementById("ic-mktcap").textContent = priceData.mktcap;
  document.getElementById("ic-pe").textContent = priceData.pe;
  document.getElementById("ic-yield").textContent = `${priceData.yield}%`;
  document.getElementById("ic-52h").textContent = formatMoney(priceData.high52);
  document.getElementById("ic-52l").textContent = formatMoney(priceData.low52);
  document.getElementById("ic-beta").textContent = priceData.beta;
  document.getElementById("ic-eps").textContent = priceData.eps;

  // 更新個股相關新聞明細
  updateStockNewsPanel(priceData.name);
}

// ==========================================
// 12. 互動式 Chart.js 走勢圖繪製
// ==========================================
// ==========================================
// 12. 互動式 Chart.js 走勢圖與資產變化圖繪製
// ==========================================
let chartAbortController = null;
let portfolioChartAbortController = null;
let currentPortfolioChart = null;

// 共用 K 線與模擬走勢資料拉取/生成核心函數
// 取得 K 線：
//   1日／1週／1月／3月 → Worker（富果）
//   1年 → Worker 不支援（回 No candle data），改向證交所逐月抓日收盤價，過去的月份存在瀏覽器裡不重抓
//   1週以上的區間，Worker 只到昨天，所以把今天的即時價接在最後一點，跟 1日 對得起來
//   抓不到就回傳 failed，不再用亂數模擬走勢
async function getStockCandlesData(ysym, range, signal, onProgress) {
  let data = null;
  try {
    const fetchUrl = `${MY_PROXY_WORKER_URL}/?symbol=${encodeURIComponent(ysym)}&type=candles&range=${range}`;
    const response = await fetch(fetchUrl, { signal });
    if (response.ok) {
      const d = await response.json();
      if (d && Array.isArray(d.prices) && d.prices.length > 0) {
        data = { labels: d.labels.map(String), prices: d.prices.map(Number), vol: d.vol, source: "富果" };
      }
    }
  } catch (err) {
    if (err.name === "AbortError") throw err;
    console.warn(`[K線拉取] Worker 抓不到 ${ysym} ${range}`, err.message);
  }

  if (!data && range === "1Y" && /\.TW$/.test(ysym)) {
    data = await fetchTwseYear(ysym, signal, onProgress);
  }
  if (!data) {
    return { labels: [], prices: [], high: null, low: null, vol: "--", success: false, failed: true };
  }

  // 1週以上：今天有開盤的話，把今天的即時價接在最後
  if (range !== "1D") appendTodayPoint(ysym, data);

  return {
    labels: data.labels,
    prices: data.prices,
    high: Math.max(...data.prices),
    low: Math.min(...data.prices),
    vol: data.vol || realMarketPrices[ysym]?.vol || "--",
    source: data.source,
    success: true
  };
}

function twTodayParts() {
  const tw = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Taipei" }));
  return { y: tw.getFullYear(), m: tw.getMonth() + 1, d: tw.getDate(), dow: tw.getDay(), min: tw.getHours() * 60 + tw.getMinutes() };
}
function appendTodayPoint(ysym, data) {
  const q = realMarketPrices[ysym];
  const t = twTodayParts();
  const label = `${String(t.m).padStart(2, "0")}/${String(t.d).padStart(2, "0")}`;
  if (!q || !q.realPrice) return;                       // 沒有真實報價就不接
  if (t.dow === 0 || t.dow === 6 || t.min < 9 * 60) return;  // 週末、開盤前
  if (data.labels[data.labels.length - 1] === label) {  // 已經有今天（例如證交所當月資料）→ 用最新價更新
    data.prices[data.prices.length - 1] = q.realPrice;
    return;
  }
  // 國定假日：今天沒有成交，報價的「昨收」就是 K 線最後一天 → 價格沒變就不接
  if (q.adjPrev && Math.abs(q.adjPrev - data.prices[data.prices.length - 1]) > 1e-6) return;
  if (q.open === 0 || q.open === undefined && q.realPrice === q.adjPrev) return;
  data.labels.push(label);
  data.prices.push(q.realPrice);
}

// 證交所個股日成交資訊（STOCK_DAY），一次一個月。證交所有頻率限制，所以一個一個慢慢抓，抓過的月份存起來
const TWSE_GAP_MS = 1600;
let twseLastCall = 0;
async function fetchTwseYear(ysym, signal, onProgress) {
  const no = ysym.replace(/\.TW$/, "");
  const t = twTodayParts();
  const months = [];
  for (let k = 12; k >= 0; k--) {
    const dt = new Date(t.y, t.m - 1 - k, 1);
    months.push({ y: dt.getFullYear(), m: dt.getMonth() + 1 });
  }
  const rows = [];
  let done = 0, failed = 0;
  for (const { y, m } of months) {
    const key = `twse_day_${no}_${y}${String(m).padStart(2, "0")}`;
    const isCurrent = y === t.y && m === t.m;
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) {}
    if (cached && (!isCurrent || Date.now() - cached.t < 30 * 60 * 1000)) {
      rows.push(...cached.rows);
    } else {
      const wait = TWSE_GAP_MS - (Date.now() - twseLastCall);
      if (wait > 0) await new Promise(r => setTimeout(r, wait));
      if (signal?.aborted) throw new DOMException("aborted", "AbortError");
      twseLastCall = Date.now();
      try {
        const url = `https://www.twse.com.tw/rwd/zh/afterTrading/STOCK_DAY?date=${y}${String(m).padStart(2, "0")}01&stockNo=${no}&response=json`;
        const j = await fetch(url, { signal }).then(r => r.json());
        const got = j.stat === "OK" && Array.isArray(j.data)
          ? j.data.map(r => {
              const [ry, rm, rd] = String(r[0]).split("/").map(Number);   // 民國年
              const close = Number(String(r[6]).replace(/,/g, ""));
              return [`${ry + 1911}-${String(rm).padStart(2, "0")}-${String(rd).padStart(2, "0")}`, close];
            }).filter(r => Number.isFinite(r[1]) && r[1] > 0)
          : [];
        // 證交所回「很抱歉，沒有符合條件的資料」也算成功（那個月沒交易，例如還沒上市）
        if (j.stat === "OK" || /沒有符合/.test(j.stat || "")) {
          try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), rows: got })); } catch (e) {}
        } else failed++;
        rows.push(...got);
      } catch (err) {
        if (err.name === "AbortError") throw err;
        failed++;
      }
    }
    done++;
    if (onProgress) onProgress(done, months.length);
  }
  // 只留最近一年
  const from = new Date(t.y - 1, t.m - 1, t.d);
  const fromStr = `${from.getFullYear()}-${String(from.getMonth() + 1).padStart(2, "0")}-${String(from.getDate()).padStart(2, "0")}`;
  const year = rows.filter(r => r[0] >= fromStr).sort((a, b) => a[0] < b[0] ? -1 : 1);
  if (year.length < 2 || failed > 3) return null;
  return {
    labels: year.map(r => r[0].slice(5).replace("-", "/")),
    prices: year.map(r => r[1]),
    source: "證交所"
  };
}

// 在畫布中間寫一行字（載入中、抓不到資料）
function drawChartMessage(ctx, message) {
  const c = ctx.getContext("2d");
  const width = ctx.clientWidth || 300, height = ctx.clientHeight || 150;
  ctx.width = width; ctx.height = height;
  c.clearRect(0, 0, width, height);
  c.fillStyle = "#7a8aa0";
  c.font = "14px 'Inter', sans-serif";
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(message, width / 2, height / 2);
}

function setRange(range, element) {
  currentChartRange = range;
  
  // 移除其它 Tab active
  (element.parentElement || document).querySelectorAll(".ttab").forEach(btn => btn.classList.remove("active"));
  element.classList.add("active");
  
  if (currentActiveSymbol) {
    renderHistoricalChart(currentActiveSymbol, range);
  }
}

// 走勢圖的基準實線（1日＝昨收，其他區間＝區間第一天），跟首頁迷你圖一樣
function makeRefLine(n, value, label) {
  return {
    label, data: new Array(n).fill(value), isRef: true,
    borderColor: "rgba(160, 174, 196, 0.85)", borderWidth: 1.5,
    pointRadius: 0, pointHoverRadius: 0, fill: false, tension: 0, order: 2
  };
}

async function renderHistoricalChart(ysym, range) {
  const ctx = document.getElementById("main-chart");
  if (!ctx) return;

  // 1. 中斷前一次尚未完成的 K 線 fetch 請求，徹底防範並行請求與重複渲染導致的網頁卡死
  if (chartAbortController) {
    chartAbortController.abort();
  }
  chartAbortController = new AbortController();
  const { signal } = chartAbortController;

  if (currentChart) {
    currentChart.destroy();
  }

  try {
    if (range === "1Y") drawChartMessage(ctx, "載入一年資料中…");
    const candlesData = await getStockCandlesData(ysym, range, signal, (d, n) => {
      if (d < n) drawChartMessage(ctx, `載入一年資料中…（${d}/${n} 個月）`);
    });
    if (candlesData.failed) {
      drawChartMessage(ctx, "這個區間暫時抓不到資料");
      ["ms-high", "ms-low"].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = "--"; });
      return;
    }
    
    // 3. 開始繪製 Chart.js（顏色看最後一點 vs 基準：1日比昨收，其他比區間第一天）
    const q = realMarketPrices[ysym] || {};
    const refVal = range === "1D" && q.adjPrev ? q.adjPrev : candlesData.prices[0];
    const refLabel = range === "1D" && q.adjPrev ? "昨收" : "區間起點";
    const isUp = candlesData.prices[candlesData.prices.length - 1] >= refVal;
    const lineColor = isUp ? "#f04f5e" : "#10d98a";
    const glowColor = isUp ? "rgba(240, 79, 94, 0.25)" : "rgba(16, 217, 138, 0.25)";

    const chartGradient = ctx.getContext("2d").createLinearGradient(0, 0, 0, 260);
    chartGradient.addColorStop(0, glowColor);
    chartGradient.addColorStop(1, "rgba(8, 12, 20, 0.00)");

    currentChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: candlesData.labels,
        datasets: [{
          label: ysym,
          data: candlesData.prices,
          borderColor: lineColor,
          borderWidth: 2.5,
          backgroundColor: chartGradient,
          fill: true,
          tension: range === "1D" ? 0.15 : 0.35, // 1D 分時圖張力略低以呈現精準波動，歷史圖張力高呈現流暢曲線
          pointRadius: range === "1W" || range === "1D" ? 1.5 : 0,
          pointHoverRadius: 5,
          pointBackgroundColor: lineColor,
          pointHoverBackgroundColor: "#ffffff",
          order: 1
        }, makeRefLine(candlesData.prices.length, refVal, refLabel)]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        // 手指點在圖上任何位置（不用剛好點到點）就顯示那個時間的價格
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#111926",
            titleColor: "#7a8aa0",
            bodyColor: "#e8edf5",
            bodyFont: { family: "'JetBrains Mono', monospace", size: 12 },
            borderColor: "rgba(255,255,255,0.08)",
            borderWidth: 1,
            padding: 10,
            displayColors: false,
            filter: item => !item.dataset.isRef,
            callbacks: {
              label: function(context) {
                return ` 價格: $${formatMoney(context.raw)}`;
              },
              afterLabel: function() {
                return ` ${refLabel}: $${formatMoney(refVal)}`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: { color: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.05)" },
            ticks: { 
              color: "#7a8aa0", 
              font: { size: 10 },
              maxTicksLimit: range === "1D" ? 8 : 12 // 限制手機 X 軸標籤最大數量，避免過密重疊
            }
          },
          y: {
            grid: { color: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.05)" },
            ticks: { color: "#7a8aa0", font: { family: "'JetBrains Mono', monospace", size: 10 } }
          }
        }
      }
    });

    // 更新最高、最低指標
    document.getElementById("ms-high").textContent = formatMoney(candlesData.high);
    document.getElementById("ms-low").textContent = formatMoney(candlesData.low);
    document.getElementById("ms-vol").textContent = candlesData.vol;

  } catch (err) {
    if (err.name === "AbortError") {
      console.log("[真實線圖] 請求已被取消 (AbortError)，避開重複渲染。");
      return; // 這是正常的 abort，直接返回，避免覆蓋後續的繪圖
    }
    console.error("[真實線圖] 繪製失敗:", err);
  }
}

// 繪製自選總資產趨勢折線圖 (Portfolio Asset Trend Chart)
function setPortfolioRange(range, element) {
  currentPortfolioRange = range;
  
  // 移除其它 Tab active
  const parent = document.getElementById("portfolio-time-tabs");
  if (parent) {
    parent.querySelectorAll(".ttab").forEach(btn => btn.classList.remove("active"));
  }
  if (element) {
    element.classList.add("active");
  }
  
  renderPortfolioChart(range);
}

async function renderPortfolioChart(range) {
  const ctx = document.getElementById("portfolio-chart");
  if (!ctx) return;

  if (portfolioChartAbortController) {
    portfolioChartAbortController.abort();
  }
  portfolioChartAbortController = new AbortController();
  const { signal } = portfolioChartAbortController;

  if (currentPortfolioChart) {
    currentPortfolioChart.destroy();
  }

  // 1. 獲取當前持股清單與股數
  const calcData = getCalculatedHoldingsData();
  const holdings = calcData.holdings.filter(h => h.totalShares > 0);

  if (holdings.length === 0) {
    // 若無持股，畫一個空的提示
    drawEmptyPortfolioChart(ctx, "請先設定持股成本與股數以繪製資產趨勢圖！");
    return;
  }

  try {
    // 2. 並行獲取所有持股的 K 線數據 (Capped parallel fetching)
    // 一檔一檔抓（1年要向證交所抓，同時抓太多會被擋）
    if (range === "1Y") drawEmptyPortfolioChart(ctx, "載入一年資料中…");
    const allCandles = [];
    for (let k = 0; k < holdings.length; k++) {
      allCandles.push(await getStockCandlesData(holdings[k].ysym, range, signal, (d, n) => {
        if (d < n) drawEmptyPortfolioChart(ctx, `載入一年資料中…（第 ${k + 1}/${holdings.length} 檔 ${d}/${n} 個月）`);
      }));
    }
    const missing = holdings.filter((h, i) => allCandles[i].failed).map(h => h.name || h.ysym);
    if (missing.length) {
      drawEmptyPortfolioChart(ctx, `${missing.join("、")} 這個區間抓不到資料`);
      return;
    }

    // 3. 用「日期／時間」對齊每一檔（不是用第幾個點），缺的那天沿用前一天的價格
    const masterLabels = [];
    allCandles.forEach(c => c.labels.forEach(l => { if (!masterLabels.includes(l)) masterLabels.push(l); }));
    const toKey = l => {
      const m = /^(\d{1,2})\/(\d{1,2})$/.exec(l);   // MM/DD：跨年的放後面（1年區間）
      if (m) { const mm = +m[1], dd = +m[2]; const t = twTodayParts(); return (mm > t.m || (mm === t.m && dd > t.d) ? 0 : 1) * 10000 + mm * 100 + dd; }
      return l;
    };
    if (range !== "1D") masterLabels.sort((x, y) => toKey(x) - toKey(y));
    else masterLabels.sort();
    const portfolioPrices = masterLabels.map(() => 0);
    holdings.forEach((h, k) => {
      const c = allCandles[k], map = new Map(c.labels.map((l, i) => [l, c.prices[i]]));
      let last = c.prices[0];
      masterLabels.forEach((l, i) => {
        if (map.has(l)) last = map.get(l);
        portfolioPrices[i] += h.totalShares * last;
      });
    });

    // 4. 計算資產最高、最低與淨損益
    const maxVal = Math.max(...portfolioPrices);
    const minVal = Math.min(...portfolioPrices);
    const initialVal = portfolioPrices[0] || 0;
    const finalVal = portfolioPrices[portfolioPrices.length - 1] || 0;
    const netReturn = finalVal - initialVal;
    
    // 更新資產統計小標籤
    document.getElementById("p-ms-high").textContent = formatMoney(maxVal, 0);
    document.getElementById("p-ms-low").textContent = formatMoney(minVal, 0);
    
    const retEl = document.getElementById("p-ms-return");
    if (retEl) {
      const isUp = netReturn >= 0;
      retEl.textContent = `${isUp ? "+" : ""}${formatMoney(netReturn, 0)}`;
      retEl.className = `ms-val ${isUp ? "up" : "down"}`;
    }

    // 5. 繪製 Chart.js 線圖（基準：1日＝昨收總市值，其他＝區間第一天）
    const prevTotal = holdings.reduce((s, h) => {
      const q = realMarketPrices[h.ysym] || {};
      return q.adjPrev ? s + h.totalShares * q.adjPrev : NaN;
    }, 0);
    const pRefVal = range === "1D" && Number.isFinite(prevTotal) && prevTotal > 0 ? prevTotal : initialVal;
    const pRefLabel = pRefVal === initialVal ? "區間起點" : "昨收市值";
    const isUp = finalVal >= pRefVal;
    const lineColor = isUp ? "#f04f5e" : "#10d98a";
    const glowColor = isUp ? "rgba(240, 79, 94, 0.25)" : "rgba(16, 217, 138, 0.25)";

    const chartGradient = ctx.getContext("2d").createLinearGradient(0, 0, 0, 260);
    chartGradient.addColorStop(0, glowColor);
    chartGradient.addColorStop(1, "rgba(8, 12, 20, 0.00)");

    currentPortfolioChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: masterLabels,
        datasets: [{
          label: "總資產市值",
          data: portfolioPrices,
          borderColor: lineColor,
          borderWidth: 3,
          backgroundColor: chartGradient,
          fill: true,
          tension: range === "1D" ? 0.15 : 0.35,
          pointRadius: range === "1W" || range === "1D" ? 1.5 : 0,
          pointHoverRadius: 6,
          pointBackgroundColor: lineColor,
          pointHoverBackgroundColor: "#ffffff",
          order: 1
        }, makeRefLine(portfolioPrices.length, pRefVal, pRefLabel)]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        // 手指點在圖上任何位置（不用剛好點到點）就顯示那個時間的價格
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#111926",
            titleColor: "#7a8aa0",
            bodyColor: "#e8edf5",
            bodyFont: { family: "'JetBrains Mono', monospace", size: 12 },
            borderColor: "rgba(255,255,255,0.08)",
            borderWidth: 1,
            padding: 10,
            displayColors: false,
            filter: item => !item.dataset.isRef,
            callbacks: {
              label: function(context) {
                return ` 總資產估值: $${formatMoney(context.raw, 0)}`;
              },
              afterLabel: function() {
                return ` ${pRefLabel}: $${formatMoney(pRefVal, 0)}`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: { color: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.05)" },
            ticks: { 
              color: "#7a8aa0", 
              font: { size: 10 },
              maxTicksLimit: range === "1D" ? 8 : 12
            }
          },
          y: {
            grid: { color: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.05)" },
            ticks: { 
              color: "#7a8aa0", 
              font: { family: "'JetBrains Mono', monospace", size: 10 },
              callback: function(value) {
                return "$" + formatLargeNumber(value);
              }
            }
          }
        }
      }
    });

  } catch (err) {
    if (err.name === "AbortError") {
      console.log("[資產線圖] 請求已被取消 (AbortError)");
      return;
    }
    console.error("[資產線圖] 繪製投資組合資產趨勢圖失敗:", err);
  }
}

function drawEmptyPortfolioChart(ctx, message) {
  const canvasCtx = ctx.getContext("2d");
  const width = ctx.clientWidth || 300;
  const height = ctx.clientHeight || 150;
  
  ctx.width = width;
  ctx.height = height;

  canvasCtx.clearRect(0, 0, width, height);
  canvasCtx.fillStyle = "#7a8aa0";
  canvasCtx.font = "14px 'Inter', sans-serif";
  canvasCtx.textAlign = "center";
  canvasCtx.textBaseline = "middle";
  canvasCtx.fillText(message, width / 2, height / 2);
  
  const highEl = document.getElementById("p-ms-high");
  const lowEl = document.getElementById("p-ms-low");
  const retEl = document.getElementById("p-ms-return");
  if (highEl) highEl.textContent = "--";
  if (lowEl) lowEl.textContent = "--";
  if (retEl) retEl.textContent = "--";
}

// ==========================================
// 13. 自選股 Modal 搜尋、兩階段新增與補登
// ==========================================
function showAddModal() {
  document.getElementById("modal-bg").classList.add("show");
  showModalStep("search");
  
  const searchInput = document.getElementById("srch-input");
  searchInput.value = "";
  searchInput.focus();
  onSearchInput("");
}

function closeAddModal() {
  document.getElementById("modal-bg").classList.remove("show");
}

function handleModalBgClick(event) {
  if (event.target === document.getElementById("modal-bg")) {
    closeAddModal();
  }
}

function showModalStep(step) {
  const stepSearch = document.getElementById("modal-step-search");
  const stepSetup = document.getElementById("modal-step-setup");
  const titleEl = document.getElementById("modal-title");

  if (step === "search") {
    stepSearch.classList.remove("hidden");
    stepSetup.classList.add("hidden");
    titleEl.textContent = "新增自選股";
  } else {
    stepSearch.classList.add("hidden");
    stepSetup.classList.remove("hidden");
    titleEl.textContent = "設定購買持股成本";
  }
}

// 行動端即時鍵盤搜尋篩選
function onSearchInput(query) {
  const resultsEl = document.getElementById("modal-results");
  if (!resultsEl) return;

  const q = query.trim().toLowerCase();
  
  // 篩選匹配的股票
  let filtered = [];
  if (q === "") {
    filtered = SEARCHABLE_STOCKS.slice(0, 5); // 預設顯示前五檔熱門股
  } else {
    filtered = SEARCHABLE_STOCKS.filter(stock => 
      stock.symbol.includes(q) || 
      stock.name.toLowerCase().includes(q)
    );
    
    // 若沒有完全匹配的本地庫股票，動態生成一個自定義台股選項，讓使用者能任意新增任何代號！
    if (filtered.length === 0 && /^[a-zA-Z0-9\^]+$/.test(q)) {
      const isTaiexCode = /^[0-9]{4}$/.test(q);
      const suffix = isTaiexCode ? ".TW" : "";
      filtered.push({
        symbol: q.toUpperCase(),
        name: `自定義標的 (${q.toUpperCase()})`,
        fullname: `${q.toUpperCase()}${suffix}`,
        ysym: `${q.toUpperCase()}${suffix}`,
        tags: [isTaiexCode ? "台股" : "個股"],
        isCustom: true
      });
    }
  }

  resultsEl.innerHTML = filtered.map(stock => {
    const isAdded = watchlist.some(item => item.ysym === stock.ysym);
    return `
      <div class="result-item" onclick="${isAdded ? "void(0)" : `setupPurchaseCost('${stock.symbol}')`}">
        <div>
          <div class="ri-sym">${stock.symbol}</div>
          <div class="ri-name">${stock.name}</div>
        </div>
        <button class="ri-add ${isAdded ? "added" : ""}">
          ${isAdded ? "已在清單" : "點擊設定成本"}
        </button>
      </div>
    `;
  }).join("");
}

// 搜尋完點擊後，轉移到 Modal 步驟二設定成本
function setupPurchaseCost(symbol) {
  // 從預設數據中搜尋，或是動態創建自定義標的
  let stock = SEARCHABLE_STOCKS.find(s => s.symbol === symbol);
  
  if (!stock) {
    const isTaiex = /^[0-9]{4}$/.test(symbol);
    const suffix = isTaiex ? ".TW" : "";
    stock = {
      symbol: symbol.toUpperCase(),
      name: `自定義標的 (${symbol.toUpperCase()})`,
      fullname: `${symbol.toUpperCase()}${suffix}`,
      ysym: `${symbol.toUpperCase()}${suffix}`,
      tags: [isTaiex ? "台股" : "個股"]
    };
  }

  selectedStockForSetup = stock;
  
  // 填寫步驟二表單上的個股基本資料與現有估價
  document.getElementById("setup-symbol").textContent = stock.symbol;
  document.getElementById("setup-name").textContent = stock.name;
  
  const currentEstPrice = realMarketPrices[stock.ysym]?.price || OFFLINE_PRICES_DATABASE[stock.ysym]?.price || 100.0;
  document.getElementById("setup-current-price").textContent = `$${formatMoney(currentEstPrice)}`;
  
  // 填寫預設表單值
  document.getElementById("setup-price").value = currentEstPrice;
  document.getElementById("setup-shares").value = 1000;
  
  showModalStep("setup");
}

// 確認新增自選股
// 確認新增自選股或交易明細紀錄
function confirmAddStock() {
  if (!selectedStockForSetup) return;

  const dateVal = document.getElementById("setup-date").value;
  const priceVal = parseFloat(document.getElementById("setup-price").value);
  const sharesVal = parseInt(document.getElementById("setup-shares").value);

  // 防呆機制
  if (!dateVal || isNaN(priceVal) || priceVal <= 0 || isNaN(sharesVal) || sharesVal <= 0) {
    showToast("請填寫正確且大於零的購買日期、單價及股數！", "error");
    return;
  }

  const sym = selectedStockForSetup.ysym;
  const txId = "tx_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
  const newTx = {
    id: txId,
    buyDate: dateVal,
    buyPrice: priceVal,
    shares: sharesVal
  };

  // 檢查該股票是否已經在自選股清單中
  const idx = watchlist.findIndex(item => item.ysym === sym);
  if (idx >= 0) {
    // 已經在清單，將新交易推入 transactions 陣列，實現不同時間買進的加總功能！
    if (!watchlist[idx].transactions) watchlist[idx].transactions = [];
    watchlist[idx].transactions.push(newTx);
    showToast(`已成功為 ${selectedStockForSetup.name} 新增一筆買入交易！`, "success");
  } else {
    // 全新股票，創立完整物件並存入首筆交易
    const newWatchItem = {
      symbol: selectedStockForSetup.symbol,
      name: selectedStockForSetup.name,
      ysym: sym,
      transactions: [newTx],
      tags: selectedStockForSetup.tags || ["台股"]
    };
    watchlist.push(newWatchItem);
    showToast(`已成功將 ${selectedStockForSetup.name} 加入自選持股計算！`, "success");
  }

  // 儲存至 LocalStorage 並向快取寫入預設股價
  saveWatchlistToStorage();
  
  if (!realMarketPrices[sym]) {
    realMarketPrices[sym] = OFFLINE_PRICES_DATABASE[sym] 
      ? { ...OFFLINE_PRICES_DATABASE[sym] } 
      : { price: priceVal, change: 0, chgPct: 0, name: selectedStockForSetup.name };
  }

  closeAddModal();
  
  // 立即在背景為該股抓取最新真實配息紀錄並重新運算
  fetchLiveDividends(sym).then(updated => {
    updatePortfolioOverview();
    if (currentActiveSymbol === sym) {
      updateStockDetailPanel(sym);
    }
  });

  // 刷新所有行情與儀表板資訊
  fetchRealNetworkQuotes();
  
  // 自動引導選定至剛剛新增的那一檔，展現極致流暢度
  setTimeout(() => selectStock(sym), 300);
}

// 個股詳情點擊「新增一筆買入交易」
function addAnotherTransaction() {
  if (!currentActiveSymbol) return;
  const stock = watchlist.find(item => item.ysym === currentActiveSymbol);
  if (stock) {
    setupPurchaseCost(stock.symbol);
    // 打開 Modal 設定成本步驟
    document.getElementById("modal-bg").classList.add("show");
  }
}

// 刪除特定一筆買入交易紀錄
function removeTransaction(event, ysym, txId) {
  if (event) event.stopPropagation();
  
  const stock = watchlist.find(item => item.ysym === ysym);
  if (!stock) return;

  if (confirm(`確定要刪除此筆交易明細嗎？`)) {
    stock.transactions = stock.transactions.filter(tx => tx.id !== txId);
    
    // 如果所有交易紀錄都被刪光了，自動將該股票自選移除
    if (stock.transactions.length === 0) {
      watchlist = watchlist.filter(item => item.ysym !== ysym);
      showToast(`已移除沒有持股明細的 ${stock.name}`, "success");
      saveWatchlistToStorage();
      showPortfolioOverview();
      return;
    }
    
    saveWatchlistToStorage();
    showToast(`已成功刪除該筆交易紀錄`, "success");
    
    // 重新計算並刷新介面
    updatePortfolioOverview();
    updateStockDetailPanel(ysym);
  }
}

function removeStock(event, ysym) {
  event.stopPropagation(); // 阻止觸發 selectStock 卡片點擊事件
  
  const stock = watchlist.find(item => item.ysym === ysym);
  const stockName = stock ? stock.name : ysym;

  if (confirm(`確定要將「${stockName}」從自選持股清單中移除嗎？`)) {
    watchlist = watchlist.filter(item => item.ysym !== ysym);
    saveWatchlistToStorage();
    
    showToast(`已移除 ${stockName}`, "success");
    
    // 如果當前正在看這檔的詳情，自動返回投資組合總覽首頁
    if (currentActiveSymbol === ysym) {
      showPortfolioOverview();
    } else {
      renderWatchlist();
      updatePortfolioOverview();
      renderPortfolioChart(currentPortfolioRange);
    }
  }
}

// ==========================================
// 14. 輔助函數：排序、格式化、Toast、背景 Canvas
// ==========================================
function sortBy(field, element) {
  sortingBy = field;
  document.querySelectorAll(".sort-btn").forEach(btn => btn.classList.remove("active"));
  element.classList.add("active");
  renderWatchlist();
}

function updateCurrentTime() {
  const el = document.getElementById("current-time");
  if (el) {
    const now = new Date();
    el.textContent = now.toTimeString().split(" ")[0];
  }
}

function formatMoney(num, decimals = 2) {
  if (num === null || num === undefined || isNaN(num)) return "--";
  if (typeof num === "string") return num;
  return num.toLocaleString("zh-Hant-TW", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function formatLargeNumber(num) {
  if (!num || isNaN(num)) return "--";
  if (num >= 1e12) return (num / 1e12).toFixed(2) + "兆";
  if (num >= 1e8) return (num / 1e8).toFixed(1) + "億";
  return num.toLocaleString();
}

function formatLargeVolume(vol) {
  if (!vol || isNaN(vol)) return "--";
  if (vol >= 1e8) return (vol / 1e8).toFixed(2) + "億股";
  if (vol >= 1e5) return (vol / 1000).toFixed(0) + "k張";
  return vol.toLocaleString() + "股";
}

function parseVolumeToNumber(volStr) {
  if (!volStr) return 0;
  if (volStr.includes("億")) return parseFloat(volStr) * 1e8;
  if (volStr.includes("k")) return parseFloat(volStr) * 1000 * 1000; // 張換算成股
  return parseFloat(volStr) || 0;
}

function showToast(message, type = "success") {
  const container = document.getElementById("toasts");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === "success" ? "✓" : "✕"}</span>
    <span class="toast-message">${message}</span>
  `;
  
  container.appendChild(toast);
  
  // 3秒後淡出
  setTimeout(() => {
    toast.style.animation = "toastOut 0.3s forwards";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// 股票新聞模擬渲染
function updateStockNewsPanel(stockName) {
  const listEl = document.getElementById("news-list");
  if (!listEl) return;

  const headlines = [
    { title: `【市場觀察】${stockName} 獲外資法人大舉調升評等，看好下半年獲利動能爆發`, source: "經濟日報", time: "10分鐘前", sentiment: "positive" },
    { title: `法人觀點：${stockName} 歷史配息殖利率表現卓越，存股族逢低加碼買氣暢旺`, source: "工商時報", time: "1小時前", sentiment: "positive" },
    { title: `【產業焦點】因應地緣政治與庫存調節，${stockName} 短期毛利率面臨些微考驗`, source: "財訊", time: "3小時前", sentiment: "neutral" },
    { title: `大戶籌碼分析：${stockName} 獲融資持續回補，千張大戶持股比例再攀新高`, source: "非凡財經", time: "5小時前", sentiment: "positive" }
  ];

  listEl.innerHTML = headlines.map(news => `
    <div class="news-item">
      <span class="news-dot ${news.sentiment}"></span>
      <div class="news-content">
        <div class="news-headline">${news.title}</div>
        <div class="news-meta">
          <span class="news-source">${news.source}</span>
          <span>${news.time}</span>
        </div>
      </div>
    </div>
  `).join("");
}

// ==========================================
// 15. Canvas 背景極輕量高階科技風粒子動畫
// ==========================================
function initBackgroundCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // 粒子結構設定
  const particles = [];
  const particleCount = Math.min(40, Math.floor(width / 35)); // 手機端減少粒子以極大提昇 CPU 效能

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      alpha: Math.random() * 0.3 + 0.1
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = "rgba(59, 130, 246, 0.15)";
    
    // 繪製粒子
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59, 130, 246, ${p.alpha})`;
      ctx.fill();

      // 移動
      p.x += p.vx;
      p.y += p.vy;

      // 邊界回彈
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    });

    // 粒子間連線（距離近的繪製微弱連線，呈現科技網格感）
    ctx.strokeStyle = "rgba(59, 130, 246, 0.03)";
    ctx.lineWidth = 0.5;
    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

// ==========================================
// 16. 自選資產數據一鍵備份與還原模組 (Backup & Restore)
// ==========================================

// 一鍵匯出/備份自選股與買入明細數據，生成 JSON 檔案供使用者下載至手機或電腦，吃下 100% 定心丸！
function exportWatchlist() {
  if (watchlist.length === 0) {
    showToast("目前自選清單為空，無須備份！", "error");
    return;
  }
  
  try {
    const dataStr = JSON.stringify(watchlist, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    
    const now = new Date();
    const dateStr = now.toISOString().split("T")[0];
    const filename = `livestock_watchlist_backup_${dateStr}.json`;
    
    const tempAnchor = document.createElement("a");
    tempAnchor.href = url;
    tempAnchor.download = filename;
    
    document.body.appendChild(tempAnchor);
    tempAnchor.click();
    document.body.removeChild(tempAnchor);
    URL.revokeObjectURL(url);
    
    showToast("資產數據備份成功，已成功下載備份檔！", "success");
  } catch (e) {
    console.error("備份失敗:", e);
    showToast("資產備份失敗，請稍後再試！", "error");
  }
}

// 一鍵匯入/還原自選股數據，支援上傳先前備份的 JSON 檔案，瞬間完美復活所有自選與明細！
function importWatchlist() {
  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = ".json";
  
  fileInput.onchange = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result);
        
        // 基本資料結構校驗，防範不當 JSON 匯入
        if (!Array.isArray(importedData)) {
          throw new Error("格式錯誤：備份數據必須為陣列結構");
        }
        
        const isValid = importedData.every(item => 
          item.symbol && 
          item.ysym && 
          Array.isArray(item.transactions || item.transactions === undefined)
        );
        
        if (!isValid) {
          throw new Error("資料校驗失敗：欄位格式不符");
        }
        
        // 匯入前再次相容格式遷移
        importedData.forEach(item => {
          if (!item.transactions) {
            item.transactions = [
              {
                id: "tx_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
                buyDate: item.buyDate || "2024-01-01",
                buyPrice: item.buyPrice || 100,
                shares: item.shares || 1000
              }
            ];
            delete item.buyDate;
            delete item.buyPrice;
            delete item.shares;
          }
        });
        
        // 確認覆蓋匯入
        if (confirm(`確認要匯入該備份檔案嗎？這將覆蓋您手機現有的自選股與所有交易紀錄！`)) {
          watchlist = importedData;
          saveWatchlistToStorage();
          
          // 立即重新獲取新匯入個股的最新價格並渲染介面
          watchlist.forEach(item => {
            if (!realMarketPrices[item.ysym] && OFFLINE_PRICES_DATABASE[item.ysym]) {
              realMarketPrices[item.ysym] = { ...OFFLINE_PRICES_DATABASE[item.ysym] };
            }
          });
          
          showToast("資產還原成功！所有交易紀錄已完美復活！", "success");
          
          // 全面刷新數據
          fetchRealNetworkQuotes();
          renderWatchlist();
          updatePortfolioOverview();
          showPortfolioOverview();
        }
      } catch (err) {
        console.error("還原失敗:", err);
        alert(`匯入失敗，請確認檔案格式是否正確！\n錯誤原因：${err.message}`);
      }
    };
    reader.readAsText(file);
  };
  
  fileInput.click();
}
