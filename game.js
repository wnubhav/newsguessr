const CAPITALS = {
  'Brazil':[-15.78,-47.93],'Japan':[35.68,139.69],'France':[48.85,2.35],
  'Nigeria':[9.07,7.40],'Norway':[59.91,10.75],'Pakistan':[33.72,73.06],
  'India':[28.61,77.21],'Germany':[52.52,13.40],'Australia':[-35.28,149.13],
  'Argentina':[-34.61,-58.38],'Egypt':[30.06,31.25],'Mexico':[19.43,-99.13],
  'South Africa':[-25.74,28.19],'Turkey':[39.93,32.86],'Indonesia':[-6.21,106.85],
  'Iran':[35.69,51.42],'Italy':[41.90,12.50],'Kenya':[-1.29,36.82],
  'Netherlands':[52.37,4.89],'Peru':[-12.05,-77.04],'Philippines':[14.60,120.98],
  'Poland':[52.23,21.01],'Spain':[40.42,-3.70],'Sweden':[59.33,18.07],
  'Thailand':[13.75,100.52],'Ukraine':[50.45,30.52],'Venezuela':[10.49,-66.88],
  'Vietnam':[21.03,105.85],'Colombia':[4.71,-74.07],'Chile':[-33.46,-70.65],
  'Ghana':[5.56,-0.20],'Bangladesh':[23.72,90.41],'Ethiopia':[9.03,38.74],
  'Canada':[45.42,-75.70],'Saudi Arabia':[24.69,46.72],'Morocco':[34.02,-6.85],
  'United Kingdom':[51.50,-0.13],'Russia':[55.75,37.62],'China':[39.90,116.40],
  'United States of America':[38.90,-77.04],'Singapore':[1.35,103.82],
  'New Zealand':[-41.29,174.78],'Portugal':[38.72,-9.14],'Greece':[37.98,23.73],
  'Israel':[31.77,35.22],'Qatar':[25.29,51.53],'Finland':[60.17,24.94],
  'United Arab Emirates':[24.47,54.37],'Lebanon':[33.89,35.50],
  'Sri Lanka':[6.93,79.85],'Nepal':[27.72,85.32],'Cuba':[23.14,-82.36],
  'Bolivia':[-16.50,-68.15],'Ecuador':[-0.22,-78.51],'Kazakhstan':[51.18,71.45],
  'Azerbaijan':[40.41,49.87],'Georgia':[41.69,44.83],'Libya':[32.90,13.18],
  'Tunisia':[36.82,10.17],'Zimbabwe':[-17.83,31.05],'Dem. Rep. Congo':[-4.32,15.32],
  'Senegal':[14.69,-17.44],'Hungary':[47.50,19.04],'Romania':[44.44,26.10],
  'Serbia':[44.80,20.47],'Croatia':[45.81,15.98],'Denmark':[55.68,12.57],
  'Switzerland':[46.95,7.45],'Czechia':[50.09,14.42],'Belgium':[50.85,4.35],
  'Austria':[48.21,16.37],'Jordan':[31.95,35.93],'Mongolia':[47.90,106.91],
  'Cambodia':[11.56,104.92],'Iraq':[33.34,44.40],'Uruguay':[-34.90,-56.19],
  'Angola':[-8.84,13.23],'Mozambique':[-25.96,32.59],'Madagascar':[-18.92,47.54],
  'South Korea':[37.57,126.98],'Republic of Korea':[37.57,126.98],
  'Algeria':[36.74,3.06],'Sudan':[15.55,32.53],'Uganda':[0.32,32.58],
  'Myanmar':[19.74,96.08],'Malaysia':[3.15,101.71],'Afghanistan':[34.53,69.17],
  'Syria':[33.51,36.29],'Syrian Arab Republic':[33.51,36.29],
  'Yemen':[15.37,44.19],'Oman':[23.61,58.59],'Kuwait':[29.37,47.98],
  'Slovakia':[48.15,17.11],'Slovenia':[46.05,14.51],'Belarus':[53.90,27.57],
  'Lithuania':[54.69,25.28],'Latvia':[56.95,24.11],'Estonia':[59.44,24.73],
  'Iceland':[64.13,-21.82],'Ireland':[53.33,-6.25],'Paraguay':[-25.28,-57.64],
  'Panama':[8.99,-79.52],'Costa Rica':[9.94,-84.09],'Honduras':[14.10,-87.22],
  'Guatemala':[14.64,-90.51],'Dominican Republic':[18.48,-69.90],
  'Laos':[17.97,102.60],'Papua New Guinea':[-9.44,147.18],
  'Rwanda':[-1.94,30.06],'Mali':[12.65,-8.00],'Niger':[13.51,2.11],
  'Chad':[12.10,15.04],'Cameroon':[3.86,11.52],'Namibia':[-22.56,17.08],
  'Botswana':[-24.65,25.91],'Zambia':[-15.42,28.28],'Tanzania':[-6.17,35.74],
  'United Rep. of Tanzania':[-6.17,35.74],'Somalia':[2.05,45.34],
  'Eritrea':[15.34,38.93],'Libya':[32.90,13.18],'Liberia':[6.30,-10.80],
  'Senegal':[14.69,-17.44],'Guinea':[9.54,-13.68],'Togo':[6.14,1.22],
  'Benin':[6.37,2.43],'Gabon':[0.39,9.45],'Angola':[-8.84,13.23],
  'Dem. Rep. Korea':[39.02,125.75],'Taiwan':[25.05,121.53],
};


// ── Constants ────────────────────────────────────────────────────────────────

const TOTAL      = 6;
const TIMER_SECS = 30;
const EPOCH      = new Date('2025-01-01');

const GEO_NAME_MAP = {
  'South Korea':    'Republic of Korea',
  'North Korea':    'Dem. Rep. Korea',
  'Czech Republic': 'Czechia',
  'Tanzania':       'United Rep. of Tanzania',
  'Syria':          'Syrian Arab Republic',
  'DRC':            'Dem. Rep. Congo',
};

// ── State ─────────────────────────────────────────────────────────────────────

function fresh(geoData) {
  return {
    mode:'free', idx:0, score:0, streak:0,
    selected:null, result:null,
    hintUsed:false, hintShown:false,
    scores:[], geoData: geoData||null, deck:[],
    timer:TIMER_SECS, timerInt:null,
    zoomBehavior:null, mapSvg:null,
  };
}

let S = fresh(null);

// ── Seeded RNG (mulberry32) ───────────────────────────────────────────────────

function mulberry32(seed) {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function dayNumber() {
  const d = new Date(); d.setHours(0,0,0,0);
  return Math.floor((d - EPOCH) / 86400000);
}

function buildDeck() {
  if (S.mode === 'daily') {
    const rng  = mulberry32(dayNumber());
    const pool = [...PUZZLES];
    for (let i = pool.length-1; i > 0; i--) {
      const j = Math.floor(rng()*(i+1));
      [pool[i],pool[j]] = [pool[j],pool[i]];
    }
    return pool.slice(0, TOTAL);
  }
  return [...PUZZLES].sort(() => Math.random()-0.5).slice(0, TOTAL);
}

// ── Distance scoring ──────────────────────────────────────────────────────────

function haversine(lat1,lon1,lat2,lon2) {
  const R=6371, dLat=(lat2-lat1)*Math.PI/180, dLon=(lon2-lon1)*Math.PI/180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
}

function calcScore(selected, answer, hintUsed) {
  if (selected === answer) return hintUsed ? 500 : 1000;
  const c1 = CAPITALS[selected], c2 = CAPITALS[answer];
  if (!c1 || !c2) return 0;
  const base = Math.max(0, Math.round(900*(1 - haversine(c1[0],c1[1],c2[0],c2[1])/10000)));
  return hintUsed ? Math.round(base/2) : base;
}

// ── Timer ──────────────────────────────────────────────────────────────────────

function startTimer() {
  S.timer = TIMER_SECS;
  updateTimerBar();
  S.timerInt = setInterval(() => {
    S.timer -= 0.1;
    updateTimerBar();
    if (S.timer <= 0) { stopTimer(); onTimerExpire(); }
  }, 100);
}

function stopTimer() {
  if (S.timerInt) { clearInterval(S.timerInt); S.timerInt = null; }
}

function updateTimerBar() {
  const fill = document.getElementById('timer-fill');
  if (!fill) return;
  const pct = Math.max(0, (S.timer/TIMER_SECS)*100);
  fill.style.width = pct+'%';
  fill.style.background = S.timer < 8 ? '#999' : '#1a1a1a';
}

function onTimerExpire() {
  if (S.result) return;
  if (S.selected) { submitGuess(); return; }
  const p = S.deck[S.idx];
  S.result = 'timeout';
  S.scores.push({ correct:false, pts:0, answer:p.answer, cat:p.category, timeout:true });
  const rl = el('result-label');
  rl.textContent = `⏱ Time's up — ${p.answer}`;
  rl.className = 'result-wrong';
  el('submit-btn').style.display = 'none';
  el('hint-btn').style.display   = 'none';
  show('next-btn');
  el('next-btn').textContent = S.idx >= TOTAL-1 ? 'See results →' : 'Next →';
  markDot(S.idx, false);
  updateMapColors();
  zoomToAnswer(p.answer);
}

// ── Map ───────────────────────────────────────────────────────────────────────

function initMap() {
  if (!S.geoData) return;
  const svg   = d3.select('#map-svg');
  const W = 700, H = 340;
  svg.selectAll('*').remove();

  // Ocean fill
  svg.append('rect').attr('width',W).attr('height',H).attr('fill','#cfdce6');

  const g = svg.append('g').attr('id','map-g');
  const proj = d3.geoNaturalEarth1().scale(W/6.4).translate([W/2, H/2]);
  const path = d3.geoPath().projection(proj);
  const tip  = document.getElementById('map-tooltip');

  g.selectAll('path')
    .data(S.geoData.features)
    .join('path')
    .attr('d', path)
    .attr('class','country')
    .attr('fill','#f3efe7')
    .attr('stroke','#8a8580')
    .attr('stroke-width', 0.4)
    .style('cursor','pointer')
    .on('mouseover', function(_,d) {
      if (S.result || d.properties.name === S.selected) return;
      d3.select(this).attr('fill','#e0d9c8');
      tip.textContent = d.properties.name;
      tip.style.opacity = '1';
    })
    .on('mousemove', function(event) {
      const r = document.getElementById('map-svg').parentElement.getBoundingClientRect();
      tip.style.left = (event.clientX - r.left + 14)+'px';
      tip.style.top  = (event.clientY - r.top  - 36)+'px';
    })
    .on('mouseout', function(_,d) {
      if (S.result) return;
      d3.select(this).attr('fill', d.properties.name===S.selected ? '#8b2635' : '#f3efe7');
      tip.style.opacity = '0';
    })
    .on('click', (_,d) => {
      if (S.result) return;
      S.selected = d.properties.name;
      setText('map-status', `Selected: ${S.selected}`);
      el('submit-btn').disabled = false;
      updateMapColors();
    });

  // Zoom behaviour
  const zoom = d3.zoom()
    .scaleExtent([1, 14])
    .on('zoom', event => {
      g.attr('transform', event.transform);
      // Adjust stroke width so borders don't get too thick when zoomed in
      const k = event.transform.k;
      g.selectAll('.country').attr('stroke-width', 0.4 / k);
    });

  svg.call(zoom)
    .on('dblclick.zoom', null); // disable double-click zoom (conflicts with click-to-select)

  S.zoomBehavior = zoom;
  S.mapSvg = svg;
  S.mapProj = proj;
  S.mapPath = path;

  updateMapColors();
}

function updateMapColors() {
  const ans = S.deck[S.idx]?.answer;
  d3.select('#map-g').selectAll('.country')
    .attr('fill', d => {
      const n = d.properties.name;
      if (S.result && n === ans)                    return '#1f6f4a';
      if (S.result === 'wrong' && n === S.selected) return '#8b2635';
      if (S.result === 'timeout' && n === ans)      return '#1f6f4a';
      if (!S.result && n === S.selected)             return '#8b2635';
      return '#f3efe7';
    })
    .attr('stroke', d => {
      const n = d.properties.name;
      if (S.result && n === ans)                    return '#0f3d28';
      if (S.result === 'wrong' && n === S.selected) return '#4a1620';
      if (!S.result && n === S.selected)             return '#4a1620';
      return '#8a8580';
    })
    .attr('stroke-width', d => {
      const n = d.properties.name;
      const k = S.mapSvg ? (d3.zoomTransform(S.mapSvg.node()).k || 1) : 1;
      const hl = (S.result && n===ans) || (!S.result && n===S.selected) || (S.result==='wrong' && n===S.selected);
      return (hl ? 1.5 : 0.4) / k;
    })
    .style('cursor', S.result ? 'default' : 'pointer');
}

function zoomToAnswer(countryName) {
  if (!S.zoomBehavior || !S.mapSvg || !S.mapPath) return;
  const feature = S.geoData.features.find(f => f.properties.name === countryName);
  if (!feature) return;
  const W = 700, H = 340;
  const [[x0,y0],[x1,y1]] = S.mapPath.bounds(feature);
  const dx = x1-x0, dy = y1-y0;
  const cx = (x0+x1)/2,  cy = (y0+y1)/2;
  const scale = Math.min(10, 0.85 / Math.max(dx/W, dy/H));
  const tx = W/2 - scale*cx, ty = H/2 - scale*cy;
  S.mapSvg.transition().duration(800).ease(d3.easeCubicInOut)
    .call(S.zoomBehavior.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
}

// Zoom control buttons
function mapZoomIn()    { S.mapSvg.transition().duration(300).call(S.zoomBehavior.scaleBy, 2); }
function mapZoomOut()   { S.mapSvg.transition().duration(300).call(S.zoomBehavior.scaleBy, 0.5); }
function mapZoomReset() { S.mapSvg.transition().duration(400).call(S.zoomBehavior.transform, d3.zoomIdentity); }

// ── Share link ─────────────────────────────────────────────────────────────────

function encodeHash() {
  const codes = S.scores.map(s => {
    if (s.timeout)  return 'T';
    if (s.correct)  return s.pts === 500 ? 'H' : 'C';
    return s.pts > 0 ? 'P' : 'W';
  }).join('');
  return `#ng/${dayNumber()}/${codes}/${S.score}`;
}

function parseHash() {
  const h = window.location.hash;
  if (!h.startsWith('#ng/')) return null;
  const p = h.slice(4).split('/');
  if (p.length < 3) return null;
  return { day:parseInt(p[0]), codes:p[1], score:parseInt(p[2]) };
}

function checkShareBanner() {
  const shared = parseHash();
  if (!shared || shared.day !== dayNumber()) return;
  const correct = (shared.codes.match(/[CH]/g)||[]).length;
  const banner  = document.createElement('div');
  banner.className = 'share-banner';
  banner.innerHTML = `<span>🏆 Challenge — Daily #${shared.day}: <strong>${shared.score}/6000</strong> (${correct}/6). Beat it?</span><button onclick="this.parentElement.remove()">✕</button>`;
  el('game-view').prepend(banner);
  if (S.mode !== 'daily') {
    S.mode = 'daily';
    el('mode-btn').textContent = 'Free play';
    el('mode-btn').classList.add('active');
  }
}

function copyShareLink() {
  const hash = encodeHash();
  const isFile = window.location.protocol === 'file:';
  const text = isFile
    ? `${shareText()}\n(host on GitHub Pages to share a link)`
    : window.location.origin + window.location.pathname + hash;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.querySelector('.btn-copy-link');
    if (btn) { btn.textContent='✓ Copied!'; setTimeout(()=>btn.textContent='🔗 Copy Link',2000); }
  });
}

function shareText() {
  const emojis = S.scores.map(s => s.correct?'🟩':(s.pts>0?'🟨':'🟥')).join('');
  const header = S.mode==='daily' ? `NewsGuessr Daily #${dayNumber()}` : 'NewsGuessr';
  return `${header}\n${emojis}\n${S.score}/6000`;
}

// ── Game flow ─────────────────────────────────────────────────────────────────

function startGame() {
  S.deck = buildDeck();
  renderPuzzle();
  checkShareBanner();
}

function renderPuzzle() {
  const p = S.deck[S.idx];

  // Step indicators
  el('round-indicator').textContent = `${S.idx+1} / ${TOTAL}`;
  const dots = el('step-dots');
  dots.innerHTML = S.deck.map((_,i) => {
    let c = 'step-dot';
    if (i < S.idx)        c += ' '+(S.scores[i]?.correct ? 'done' : 'wrong');
    else if (i === S.idx) c += ' current';
    return `<div class="${c}"></div>`;
  }).join('');

  // Article card
  const dc          = p.difficulty.toLowerCase();
  const snippetHtml = p.snippet.replace(/\[REDACTED\]/g, '<span class="redacted">██████</span>');
  el('article-card').innerHTML = `
    <div class="card-meta">
      <span class="badge badge-cat">${p.category}</span>
      <span class="badge badge-${dc}">${p.difficulty}</span>
    </div>
    <p class="snippet">${snippetHtml}</p>
    <div id="hint-area"></div>`;
  el('article-card').classList.remove('correct','wrong');

  // Timer bar
  const old = document.getElementById('timer-bar');
  if (old) old.remove();
  const tb = document.createElement('div');
  tb.id = 'timer-bar';
  tb.innerHTML = '<div id="timer-fill"></div>';
  document.querySelector('.map-bar').after(tb);

  // Reset controls
  el('hint-btn').disabled = false;
  el('hint-btn').style.display  = 'flex';
  el('hint-btn').innerHTML = '💡 Hint <span class="hint-cost">−500 pts</span>';
  el('submit-btn').style.display = 'inline-flex';
  el('submit-btn').disabled = true;
  el('next-btn').style.display  = 'none';
  setText('map-status', 'Click to select · Scroll to zoom · Drag to pan');
  setText('result-label', '');
  el('result-label').className = '';

  initMap();
  startTimer();
}

function revealHint() {
  if (S.hintShown) return;
  S.hintUsed = true; S.hintShown = true;
  el('hint-area').innerHTML = `<div class="hint-box"><span class="hint-label">Hint</span>${S.deck[S.idx].hint}</div>`;
  el('hint-btn').disabled = true;
  el('hint-btn').innerHTML = 'Hint used';
}

function submitGuess() {
  if (!S.selected || S.result) return;
  stopTimer();
  const p       = S.deck[S.idx];
  const correct = S.selected === p.answer;
  const pts     = calcScore(S.selected, p.answer, S.hintUsed);
  S.result  = correct ? 'correct' : 'wrong';
  S.streak  = correct ? S.streak+1 : 0;
  S.score  += pts;
  S.scores.push({ correct, pts, answer:p.answer, cat:p.category });

  // Score animation
  el('score-pill').innerHTML = `${S.score} <span>pts</span>`;
  const pill = el('score-pill');
  pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');

  // Card flash
  el('article-card').classList.remove('correct','wrong');
  void el('article-card').offsetWidth;
  el('article-card').classList.add(correct ? 'correct' : 'wrong');

  // Result label
  const rl = el('result-label');
  if (correct) {
    rl.textContent = `✓ Correct! +${pts} pts`;
    rl.className   = 'result-correct';
  } else {
    const c1=CAPITALS[S.selected], c2=CAPITALS[p.answer];
    const distStr = c1&&c2 ? ` · ${Math.round(haversine(c1[0],c1[1],c2[0],c2[1])).toLocaleString()} km` : '';
    rl.textContent = `✗ ${p.answer}${distStr}${pts>0?' · +'+pts+' pts':''}`;
    rl.className   = pts > 0 ? 'result-partial' : 'result-wrong';
  }

  el('submit-btn').style.display = 'none';
  el('hint-btn').style.display   = 'none';
  show('next-btn');
  el('next-btn').textContent = S.idx >= TOTAL-1 ? 'See results →' : 'Next →';

  markDot(S.idx, correct);
  updateMapColors();

  // Zoom to the correct country after a short delay
  setTimeout(() => zoomToAnswer(p.answer), 400);
}

function markDot(i, correct) {
  const dot = el('step-dots').children[i];
  if (dot) dot.className = 'step-dot '+(correct ? 'done' : 'wrong');
}

function nextPuzzle() {
  if (S.idx >= TOTAL-1) { showDone(); return; }
  stopTimer();
  mapZoomReset();
  S.idx++;
  S.selected=null; S.result=null; S.hintUsed=false; S.hintShown=false;
  renderPuzzle();
}

function toggleMode() {
  stopTimer();
  const mode    = S.mode === 'free' ? 'daily' : 'free';
  const geoData = S.geoData;
  S = fresh(geoData);
  S.mode = mode;
  el('mode-btn').textContent = mode==='daily' ? 'Free play' : 'Daily';
  el('mode-btn').classList.toggle('active', mode==='daily');
  el('score-pill').innerHTML = '0 <span>pts</span>';
  el('done-view').style.display = 'none';
  el('game-view').style.display = 'block';
  const old = document.getElementById('timer-bar');
  if (old) old.remove();
  startGame();
}

// ── Done screen ───────────────────────────────────────────────────────────────

function copyShareText() {
  navigator.clipboard.writeText(shareText()).then(() => {
    const btn = document.querySelector('.btn-copy');
    if (btn) { btn.textContent='✓ Copied!'; setTimeout(()=>btn.textContent='📋 Copy Result',2000); }
  });
}

function showDone() {
  stopTimer();
  el('game-view').style.display = 'none';
  const correct  = S.scores.filter(s=>s.correct).length;
  const emojis   = S.scores.map(s => s.correct?'🟩':(s.pts>0?'🟨':'🟥')).join('');
  const isDaily  = S.mode === 'daily';
  const rows     = S.scores.map(s=>`
    <div class="done-row">
      <span class="done-row-cat">${s.cat}</span>
      <span class="${s.correct?'done-row-ok':'done-row-fail'}">
        ${s.timeout ? '⏱ '+s.answer : s.correct ? '+'+s.pts+' pts' : '✗ '+s.answer+(s.pts>0?' (+'+s.pts+')':'')}
      </span>
    </div>`).join('');

  el('done-view').innerHTML = `
    <div class="done-wrap">
      <p class="done-eyebrow">${isDaily ? `Daily #${dayNumber()}` : 'Results'}</p>
      <div class="done-score">${S.score}<span class="done-score-denom">/${TOTAL*1000}</span></div>
      <p class="done-correct">${correct} of ${TOTAL} correct</p>
      <div class="done-emoji-row">${emojis}</div>
      <div class="done-rows">${rows}</div>
      <div class="done-share-card">${shareText()}</div>
      <div class="done-btns">
        <button class="btn-ghost btn-copy" onclick="copyShareText()">📋 Copy Result</button>
        ${isDaily ? `<button class="btn-ghost btn-copy-link" onclick="copyShareLink()">🔗 Copy Link</button>` : ''}
        <button class="btn-primary-action" onclick="restartGame()">Play again</button>
      </div>
    </div>`;
  el('done-view').style.display = 'block';
}

function restartGame() {
  stopTimer();
  const mode    = S.mode;
  const geoData = S.geoData;
  S = fresh(geoData);
  S.mode = mode;
  el('done-view').style.display  = 'none';
  el('game-view').style.display  = 'block';
  el('score-pill').innerHTML     = '0 <span>pts</span>';
  el('mode-btn').textContent     = mode==='daily' ? 'Free play' : 'Daily';
  el('mode-btn').classList.toggle('active', mode==='daily');
  const old = document.getElementById('timer-bar');
  if (old) old.remove();
  startGame();
}

// ── Utils ──────────────────────────────────────────────────────────────────────

function el(id)        { return document.getElementById(id); }
function show(id)      { el(id).style.display=''; }
function setText(id,t) { el(id).textContent=t; }

// ── Init ───────────────────────────────────────────────────────────────────────

window.addEventListener('DOMContentLoaded', () => {
  S.geoData = WORLD_GEO;
  startGame();
});