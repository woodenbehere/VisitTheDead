/* Version, PIN setting, storage keys, small helpers, and loading saved data */
const APP_VERSION = '@@VERSION@@';
const REQUIRE_PIN = false; // no PIN until you choose one (Set a PIN at the bottom of the page)
const LS_KEY = 'visitdead-data',
  THEME_KEY = 'visitdead-theme',
  PIN_KEY = 'visitdead-pin';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const uidGen = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const RELATIONS = [
  ['Father', 'm'],
  ['Mother', 'f'],
  ['Husband', 'm'],
  ['Wife', 'f'],
  ['Son', 'm'],
  ['Daughter', 'f'],
  ['Brother', 'm'],
  ['Sister', 'f'],
  ['Grandfather', 'm'],
  ['Grandmother', 'f'],
  ['Uncle', 'm'],
  ['Aunt', 'f'],
  ['Cousin', ''],
  ['Friend', ''],
  ['Priest', 'm'],
  ['Godparent', ''],
  ['Other', ''],
];

function blankState() {
  return { v: 1, loved: [], visits: [], reflections: {}, badges: {}, updatedAt: 0 };
}
/** @type {AppState} */
let state = blankState();
try {
  const raw = localStorage.getItem(LS_KEY);
  if (raw) {
    const s = JSON.parse(raw);
    if (s && Array.isArray(s.loved)) state = Object.assign(blankState(), s);
  }
} catch (e) {}
