/* The next-prayer box and the candles in the header */
function updateNext() {
  const c = hmCounts(),
    slots = [...$('prayBody').querySelectorAll('.next-slot')];
  const cur = slots.find(sl => (c[sl.dataset.key] || 0) < seqFor(sl.dataset.key).length);
  slots.forEach(sl => {
    if (sl !== cur) {
      sl.innerHTML = '';
      return;
    }
    const seq = seqFor(sl.dataset.key),
      i = c[sl.dataset.key] || 0;
    sl.innerHTML = `<div class="next-prayer" aria-live="polite"><span class="np-label">${T('Next', 'Proxime')} · ${beadLabel(seq, i, true)}<span class="np-hint" aria-hidden="true">‹ ${T('swipe', 'trahe')} ›</span></span>${prayerBody(seq[i])}</div>`;
  });
  drawMeter();
}
/* header: one small candle for each prayer, lit as it is said; all gold when every prayer is said */
function drawMeter() {
  const m = $('candleMeter');
  if (!m) return;
  const r = m.getBoundingClientRect();
  const W = r.width && r.height ? Math.max(60, Math.round((r.width / r.height) * 44)) : 100;
  const base = rowBase(),
    c = hmCounts(),
    rows = [1, 2, 3, 4].map(n => seqFor(base + n).length),
    N = rows.reduce((a, b) => a + b, 0),
    step = W / (N + 3 * 1.1);
  let x = step / 2,
    h = '',
    lit = 0;
  const cw = Math.min(7, step * 0.5),
    f = v => v.toFixed(2);
  rows.forEach((len, ri) => {
    const done = c[base + (ri + 1)] || 0;
    for (let j = 0; j < len; j++) {
      const on = j < done;
      if (on) lit++;
      h += `<g class="${on ? 'on' : ''}"><ellipse class="gl" cx="${f(x)}" cy="12" rx="${f(cw * 1.15)}" ry="8"/><rect class="hd" x="${f(x - cw * 0.95)}" y="39" width="${f(cw * 1.9)}" height="3" rx="1.2"/><rect class="cd" x="${f(x - cw / 2)}" y="20" width="${f(cw)}" height="19" rx="1"/><path class="wk" d="M${f(x)},20 V16.5"/><path class="fl" d="M${f(x)},5 C${f(x - cw * 0.75)},11 ${f(x - cw * 0.6)},16 ${f(x)},17 C${f(x + cw * 0.6)},16 ${f(x + cw * 0.75)},11 ${f(x)},5Z"/><path class="fc" d="M${f(x)},10.5 C${f(x - cw * 0.3)},13 ${f(x - cw * 0.25)},15.6 ${f(x)},16 C${f(x + cw * 0.25)},15.6 ${f(x + cw * 0.3)},13 ${f(x)},10.5Z"/></g>`;
      x += step;
    }
    x += step * 1.1;
  });
  m.setAttribute('viewBox', `0 0 ${W} 44`);
  m.innerHTML = h;
  m.classList.toggle('done', lit === N);
  m.setAttribute('aria-label', T(`Prayers said: ${lit} of ${N}`, `Preces dictae: ${lit} ex ${N}`));
}
if (window.ResizeObserver)
  new ResizeObserver(() => {
    if (!$('prayOverlay').hidden) drawMeter();
  }).observe($('candleMeter'));
