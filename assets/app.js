
const state = {
  top5: [
    { ticker: 'GOLD', score: 92, side: 'SELL', reason: 'Resistance fade' },
    { ticker: 'NAS100', score: 88, side: 'BUY', reason: 'Dip support' },
    { ticker: 'BTCUSD', score: 86, side: 'BUY', reason: 'Momentum hold' },
    { ticker: 'EURUSD', score: 82, side: 'BUY', reason: 'Dollar soft' },
    { ticker: 'WTI', score: 78, side: 'SELL', reason: 'Supply retest' }
  ],
  selected: localStorage.getItem('te_selected') || 'GOLD',
  watchlist: [
    { ticker: 'GOLD', cat: 'Commodities', side: 'SELL', trend: 'Down' },
    { ticker: 'NAS100', cat: 'Indices', side: 'BUY', trend: 'Up' },
    { ticker: 'SPX500', cat: 'Indices', side: 'BUY', trend: 'Up' },
    { ticker: 'EURUSD', cat: 'Forex', side: 'BUY', trend: 'Up' },
    { ticker: 'USDJPY', cat: 'Forex', side: 'BUY', trend: 'Up' },
    { ticker: 'WTI', cat: 'Commodities', side: 'SELL', trend: 'Down' },
    { ticker: 'BTCUSD', cat: 'Crypto', side: 'BUY', trend: 'Up' },
    { ticker: 'ETHUSD', cat: 'Crypto', side: 'SELL', trend: 'Down' }
  ],
  decision: {
    GOLD: { side: 'SELL', confidence: '84%', entry: '2368–2374', stop: '2383', tp1: '2352', tp2: '2338', bias: 'Risk-Off', why: 'Defensive tone favours cleaner fades into resistance.' },
    NAS100: { side: 'BUY', confidence: '81%', entry: '21,880–21,930', stop: '21,760', tp1: '22,040', tp2: '22,180', bias: 'Risk-On', why: 'Dip buyers still supporting growth risk.' },
    BTCUSD: { side: 'BUY', confidence: '79%', entry: '88,200–88,900', stop: '87,300', tp1: '90,100', tp2: '91,400', bias: 'Risk-On', why: 'Crypto still leaning with broader beta appetite.' },
    EURUSD: { side: 'BUY', confidence: '77%', entry: '1.0810–1.0820', stop: '1.0788', tp1: '1.0850', tp2: '1.0875', bias: 'Risk-Off', why: 'Dollar softness helping the pair despite cautious tone.' },
    WTI: { side: 'SELL', confidence: '80%', entry: '81.20–81.80', stop: '82.35', tp1: '79.90', tp2: '78.80', bias: 'Risk-Off', why: 'Supply and headline risk keep rallies vulnerable.' }
  }
};

function mountNav(active) {
  const el = document.getElementById('navMount');
  if (!el) return;
  el.innerHTML = `
    <div class="nav">
      <div class="brand">The Trader <span>Edge</span></div>
      <div class="nav-mini">${active}</div>
    </div>
  `;
}

function saveSelected(ticker) {
  state.selected = ticker;
  localStorage.setItem('te_selected', ticker);
}

function renderTop5(elId) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.innerHTML = state.top5.map(t => `
    <a href="chart.html" class="top5-card" onclick="saveSelected('${t.ticker}')">
      <div>
        <div class="eyebrow">${t.ticker}</div>
        <h3 class="${t.side === 'BUY' ? 'buy' : 'sell'}">${t.side}</h3>
        <div class="note">${t.reason}</div>
      </div>
      <div class="score">${t.score}</div>
    </a>
  `).join('');
}

function renderChart() {
  const inst = state.watchlist.find(x => x.ticker === state.selected) || state.watchlist[0];
  const ticker = document.getElementById('chartTicker');
  const meta = document.getElementById('chartMeta');
  if (ticker) ticker.textContent = inst.ticker;
  if (meta) meta.textContent = `${inst.cat} · Live Chart`;
}

function renderDecision() {
  const d = state.decision[state.selected] || state.decision.GOLD;
  document.getElementById('decisionTitle').textContent = `${d.side} ${state.selected}`;
  document.getElementById('decisionConfidence').textContent = d.confidence;
  document.getElementById('entry').textContent = d.entry;
  document.getElementById('stop').textContent = d.stop;
  document.getElementById('tp1').textContent = d.tp1;
  document.getElementById('tp2').textContent = d.tp2;
  const bias = document.getElementById('decisionBias');
  bias.textContent = d.bias;
  bias.className = `bias-badge ${d.bias === 'Risk-On' ? 'bias-on' : 'bias-off'}`;
  document.getElementById('decisionWhy').textContent = d.why;
}

function renderWatchlist() {
  const market = state.watchlist.filter(x => x.cat !== 'Crypto');
  const crypto = state.watchlist.filter(x => x.cat === 'Crypto');
  const row = x => `
    <a href="chart.html" class="watch-row" onclick="saveSelected('${x.ticker}')">
      <div>
        <strong>${x.ticker}</strong>
        <div class="note">${x.cat}</div>
      </div>
      <div class="chips">
        <span class="chip ${x.side === 'BUY' ? 'buy' : 'sell'}">${x.side}</span>
        <span class="chip">${x.trend}</span>
      </div>
    </a>
  `;
  document.getElementById('marketList').innerHTML = market.map(row).join('');
  document.getElementById('cryptoList').innerHTML = crypto.map(row).join('');
}
