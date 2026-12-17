// 首頁折線圖：大盤卡片和每檔自選股旁邊畫當日走勢（迷你折線圖）
// 只用現有 Worker 的 K 線功能（type=candles&range=1D），不改 Worker。
// 抓不到真資料就不畫，不用模擬走勢充數。
const SPARK_CACHE = {};          // ysym -> { prices: [...], t: 時間戳 }
const SPARK_DRAWN = {};          // ysym -> 目前畫出來的點（點擊時查價用）
const SPARK_TTL_OPEN = 5 * 60 * 1000;     // 盤中 5 分鐘重抓一次
const SPARK_TTL_CLOSED = 60 * 60 * 1000;  // 收盤後 1 小時
let sparkLoading = false;

async function sparkFetch(ysym) {
  try {
    const url = `${MY_PROXY_WORKER_URL}/?symbol=${encodeURIComponent(ysym)}&type=candles&range=1D`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const d = await res.json();
    const raw = d && Array.isArray(d.prices) ? d.prices : [];
    const labs = d && Array.isArray(d.labels) ? d.labels : [];
    const prices = [], labels = [];
    raw.forEach((v, i) => { const n = Number(v); if (Number.isFinite(n) && n > 0) { prices.push(n); labels.push(labs[i] != null ? String(labs[i]) : ''); } });
    return prices.length >= 2 ? { prices, labels } : null;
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
        const got = await sparkFetch(s);
        SPARK_CACHE[s] = { prices: got && got.prices, labels: got && got.labels, t: Date.now() };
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
  const pts = [...c.prices], labels = [...(c.labels || [])];
  const live = q.realPrice && (typeof isMarketOpen !== 'function' || isMarketOpen());
  if (live) labels.push('現在');
  if (q.realPrice && (typeof isMarketOpen !== 'function' || isMarketOpen())) pts.push(q.realPrice);   // 盤中把 Worker 給的最新真實價接在最後（不用模擬跳動的價格）
  const prev = q.adjPrev || pts[0];
  const last = pts[pts.length - 1];
  const lo = Math.min(...pts, prev), hi = Math.max(...pts, prev), span = hi - lo || 1, pad = 2;
  const x = i => (pts.length === 1 ? w / 2 : i / (pts.length - 1) * (w - pad * 2) + pad);
  const y = v => h - pad - (v - lo) / span * (h - pad * 2);
  const line = pts.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dir = last > prev ? 'up' : last < prev ? 'down' : 'flat';
  const area = `${pad},${h} ${line} ${x(pts.length - 1).toFixed(1)},${h}`;
  SPARK_DRAWN[ysym] = { pts, labels, prev, w, h, pad, lo, span };
  return `<svg class="${cls} ${dir}" data-sym="${ysym}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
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

// ── 點一下／按住滑動折線圖：顯示那個時間點的價格 ──
const sparkTip = document.createElement('div');
sparkTip.className = 'spark-tip';
document.body.appendChild(sparkTip);
let sparkTipTimer = null, sparkActive = null;

function sparkShowAt(svg, clientX) {
  const sym = svg.dataset.sym, d = SPARK_DRAWN[sym];
  if (!d) return;
  const r = svg.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
  const i = Math.round(ratio * (d.pts.length - 1));
  const v = d.pts[i];
  const px = d.pts.length === 1 ? d.w / 2 : i / (d.pts.length - 1) * (d.w - d.pad * 2) + d.pad;
  const py = d.h - d.pad - (v - d.lo) / d.span * (d.h - d.pad * 2);
  // 在線上畫一條直線和圓點
  svg.querySelector('.sp-cursor')?.remove();
  svg.insertAdjacentHTML('beforeend', `<g class="sp-cursor"><line x1="${px}" x2="${px}" y1="0" y2="${d.h}" vector-effect="non-scaling-stroke"/><circle cx="${px}" cy="${py}" r="${svg.classList.contains('tc-spark') ? 2.2 : 1.8}" vector-effect="non-scaling-stroke"/></g>`);
  const diff = v - d.prev, pct = d.prev ? diff / d.prev * 100 : 0;
  const cls = diff > 0 ? 'up' : diff < 0 ? 'down' : '';
  const name = sym === '^TWII' ? '加權指數' : (watchlist.find(w => w.ysym === sym)?.name || sym);
  const dec = sym === '^TWII' ? 0 : 2;
  const esc = t => String(t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  sparkTip.innerHTML = `<div class="st-time">${esc(name)}　${esc(d.labels[i] || '')}</div>
    <div class="st-price">${formatMoney(v, dec)}</div>
    <div class="st-chg ${cls}">${diff > 0 ? '+' : ''}${formatMoney(diff, dec)}（${diff > 0 ? '+' : ''}${pct.toFixed(2)}%）<span>比昨收</span></div>`;
  sparkTip.classList.add('show');
  const tw = sparkTip.offsetWidth, th = sparkTip.offsetHeight;
  const x = Math.min(window.innerWidth - tw - 8, Math.max(8, r.left + px / d.w * r.width - tw / 2));
  const y = r.top - th - 8 < 8 ? r.bottom + 8 : r.top - th - 8;
  sparkTip.style.left = x + 'px'; sparkTip.style.top = y + 'px';
  clearTimeout(sparkTipTimer);
  sparkTipTimer = setTimeout(sparkHide, 4000);
}
function sparkHide() {
  sparkTip.classList.remove('show');
  document.querySelectorAll('.sp-cursor').forEach(g => g.remove());
  sparkActive = null;
}
document.addEventListener('pointerdown', e => {
  const svg = e.target.closest && e.target.closest('svg[data-sym]');
  if (!svg) { if (!e.target.closest('.spark-tip')) sparkHide(); return; }
  sparkActive = svg;
  sparkShowAt(svg, e.clientX);
}, true);
document.addEventListener('pointermove', e => {
  if (!sparkActive) return;
  if (e.pointerType === 'mouse' && e.buttons === 0) {   // 電腦：滑鼠移過去就顯示
    const svg = e.target.closest && e.target.closest('svg[data-sym]');
    if (svg) sparkShowAt(svg, e.clientX);
    return;
  }
  if (document.body.contains(sparkActive)) sparkShowAt(sparkActive, e.clientX);
}, { passive: true });
document.addEventListener('mouseover', e => {
  const svg = e.target.closest && e.target.closest('svg[data-sym]');
  if (svg) { sparkActive = svg; }
});
// 點折線圖時不要同時打開那一檔的詳情
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('svg[data-sym]')) e.stopPropagation(); }, true);
window.addEventListener('scroll', sparkHide, { passive: true });
