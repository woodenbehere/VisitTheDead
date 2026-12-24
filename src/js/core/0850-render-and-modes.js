/* Loved Ones / Map modes and drawing the whole screen */
/* ---------- render ---------- */
let mode = 'loved';
try {
  mode = localStorage.getItem(LS_KEY + '-mode') === 'map' ? 'map' : 'loved';
} catch (e) {}
function setMode(m) {
  mode = m;
  try {
    localStorage.setItem(LS_KEY + '-mode', m);
  } catch (e) {}
  render();
  window.scrollTo({ top: 0 });
}
$('modeLoved').onclick = () => setMode('loved');
$('modeMap').onclick = () => setMode('map');
function render() {
  document.body.dataset.mode = mode;
  $('modeLoved').setAttribute('aria-pressed', mode === 'loved');
  $('modeMap').setAttribute('aria-pressed', mode === 'map');
  if (mode === 'loved') {
    const st = stats();
    drawToday(st);
    drawLoved();
    drawStats(st);
    drawCal(st);
  } else drawMainMap();
  drawBadges();
}
