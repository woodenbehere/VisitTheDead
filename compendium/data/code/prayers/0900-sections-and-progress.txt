/* The four sections, their prayers, and today's progress */
/* =====================================================================
   Prayers sheet: four sections, each with a row of icons to tap as you pray
   and a swipeable box showing the next prayer (as in Rose Garden of Mary)
   ===================================================================== */
let prayCtx = { id: null };
let lang = 'en';
try {
  lang = localStorage.getItem(LS_KEY + '-lang') === 'la' ? 'la' : 'en';
} catch (e) {}
const T = (en, la) => (lang === 'la' ? la : en);
const SECTIONS = [
  ['At the Grave', 'Ad sepulcrum'],
  ['Psalm and Scripture', 'Psalmus et Scriptura'],
  ['Prayers for the Holy Souls', 'Preces pro animabus'],
  ['Closing Prayers', 'Orationes conclusivae'],
];
const isParent = l => !!(l && (l.relation === 'Father' || l.relation === 'Mother'));
function lovedOfKey(key) {
  const id = key.split(':')[1];
  return id === 'all' ? null : lovedById(id);
}
function seqFor(key) {
  const n = key.slice(-1);
  if (n === '1') return ['sc', 'er', 'cl'];
  if (n === '2') return ['dp', 'sr'];
  if (n === '3')
    return isParent(lovedOfKey(key)) ? ['of', 'hm', 'rq', 'sg', 'pa', 'fd'] : ['of', 'hm', 'rq', 'sg', 'fd'];
  return ['hq', 'rp', 'sx', 'jm'];
}
function rowBase() {
  return `p:${prayCtx.id || 'all'}:`;
}
let hmState = { day: '', c: {}, rec: {} };
try {
  hmState = JSON.parse(localStorage.getItem(LS_KEY + '-rows') || 'null') || hmState;
} catch (e) {}
function hmCounts() {
  const d = new Date().toDateString();
  if (hmState.day !== d) hmState = { day: d, c: {}, rec: {} };
  if (!hmState.rec) hmState.rec = {};
  return hmState.c;
}
function hmSave() {
  try {
    localStorage.setItem(LS_KEY + '-rows', JSON.stringify(hmState));
  } catch (e) {}
}
function rowFull(key) {
  return (hmCounts()[key] || 0) >= seqFor(key).length;
}
function isComplete(base) {
  for (let k = 1; k <= 4; k++) if (!rowFull(base + k)) return false;
  return true;
}
function resetPrayerProgress(base) {
  const c = hmCounts();
  for (let k = 1; k <= 4; k++) delete c[base + k];
  delete hmState.rec[base];
  hmSave();
  clearSecGold(base);
  if (!$('prayOverlay').hidden) redrawKeepingPlace();
}
