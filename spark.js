// 首頁折線圖：大盤卡片和每檔自選股旁邊畫當日走勢（迷你折線圖）
// 只用現有 Worker 的 K 線功能（type=candles&range=1D），不改 Worker。
// 抓不到真資料就不畫，不用模擬走勢充數。
const SPARK_CACHE = {};          // ysym -> { prices: [...], t: 時間戳 }
const SPARK_TTL_OPEN = 5 * 60 * 1000;     // 盤中 5 分鐘重抓一次
const SPARK_TTL_CLOSED = 60 * 60 * 1000;  // 收盤後 1 小時
let sparkLoading = false;

async function sparkFetch(ysym) {
  try {
    const url = `${MY_PROXY_WORKER_URL}/?symbol=${encodeURIComponent(ysym)}&type=candles&range=1D`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const d = await res.json();
    const prices = (d && Array.isArray(d.prices) ? d.prices : []).map(Number).filter(v => Number.isFinite(v) && v > 0);
    return prices.length >= 2 ? prices : null;
  } catch (e) { return null; }
}

// 依序抓（一次最多 3 檔），不要一口氣打爆 Worker 額度
async function loadSparks(force = false) {
  if (sparkLoading || document.hidden) return;
  sparkLoading = true;
  try {
    const ttl = (typeof isMarketOpen === 'function' && isMarketOpen()) ? SPARK_TTL_OPEN : SPARK_TTL_CLOSED;
    const syms = ['^TWII', ...watchlist.map(w => w.ysym)].filter((s, i, a) => a.indexOf(s) === i)
      .filter(s => force || !SPARK_CACHE[s] || Date.now() - SPARK_CACHE[s].t > ttl);
    const queue = [...syms];
    const worker = async () => {
      while (queue.length) {
        const s = queue.shift();
        const prices = await sparkFetch(s);
        SPARK_CACHE[s] = { prices, t: Date.now() };
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    if (syms.length) { renderWatchlist(); renderTaiexSpark(); }
  } finally { sparkLoading = false; }
}

// 畫一條折線（SVG）。顏色看「現價 vs 昨收」：漲紅、跌綠；虛線是昨收
function sparkSvg(ysym, w = 64, h = 28, cls = 'sc-spark') {
  const c = SPARK_CACHE[ysym];
  if (!c && !sparkLoading) setTimeout(() => loadSparks(), 0);   // 新加入的自選股
  if (!c || !c.prices) return `<div class="${cls} empty"></div>`;
  const q = realMarketPrices[ysym] || {};
  const pts = [...c.prices];
  if (q.price && (typeof isMarketOpen !== 'function' || isMarketOpen())) pts.push(q.price);   // 盤中把最新價接在最後
  const prev = q.adjPrev || (q.price != null && q.change != null ? q.price - q.change : pts[0]);
  const last = pts[pts.length - 1];
  const lo = Math.min(...pts, prev), hi = Math.max(...pts, prev), span = hi - lo || 1, pad = 2;
  const x = i => (pts.length === 1 ? w / 2 : i / (pts.length - 1) * (w - pad * 2) + pad);
  const y = v => h - pad - (v - lo) / span * (h - pad * 2);
  const line = pts.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dir = last > prev ? 'up' : last < prev ? 'down' : 'flat';
  const area = `${pad},${h} ${line} ${x(pts.length - 1).toFixed(1)},${h}`;
  return `<svg class="${cls} ${dir}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <polygon points="${area}" class="sp-area"/>
    <line x1="0" x2="${w}" y1="${y(prev).toFixed(1)}" y2="${y(prev).toFixed(1)}" class="sp-prev"/>
    <polyline points="${line}" class="sp-line" vector-effect="non-scaling-stroke"/>
  </svg>`;
}

function renderTaiexSpark() {
  const box = document.getElementById('taiex-spark');
  if (box) box.innerHTML = sparkSvg('^TWII', 240, 44, 'tc-spark');
}

// 第一次載入、回到網頁、定時（每分鐘檢查一次是否過期）
loadSparks();
setInterval(() => loadSparks(), 60 * 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) loadSparks(); });
// 大盤價格每次刷新時，迷你圖的最後一點也跟著動
setInterval(renderTaiexSpark, 10000);
