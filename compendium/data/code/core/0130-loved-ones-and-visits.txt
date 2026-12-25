/* Looking up loved ones and visits, adding and removing visits, stats */
/* ---------- loved ones and visits ---------- */
const lovedById = id => state.loved.find(l => l.id === id) || null;
const hasPin = l => l && typeof l.lat === 'number' && typeof l.lng === 'number';
const firstName = l => String(l.name).trim().split(/\s+/)[0];
function lifeSpan(l) {
  const a = yearOf(l.born),
    b = yearOf(l.died);
  return a || b ? `${a || '?'} – ${b || '?'}` : '';
}
function sortedLoved() {
  return [...state.loved].sort((a, b) => a.name.localeCompare(b.name));
}
function byDay() {
  const m = {};
  for (const r of state.visits) (m[r.day] = m[r.day] || []).push(r);
  for (const k in m) m[k].sort((a, b) => (a.at < b.at ? -1 : 1));
  return m;
}
function sortedVisits() {
  return [...state.visits].sort((a, b) => (a.at < b.at ? -1 : 1));
}
function visitsFor(id, kind) {
  return sortedVisits().filter(r => r.ids.includes(id) && (!kind || r.kind === kind));
}
function addVisit(o) {
  const at = o.at || new Date().toISOString();
  const r = {
    id: uidGen(),
    at,
    day: dk(at),
    ids: o.ids || [],
    kind: o.kind || 'visit',
    src: o.src || 'mark',
    lang: o.lang || 'en',
    photos: [],
    note: '',
  };
  state.visits.push(r);
  save();
  render();
  evalBadges(true);
  return r;
}
async function removeVisit(id) {
  const gone = state.visits.find(r => r.id === id);
  if (!gone) return;
  state.visits = state.visits.filter(r => r.id !== id);
  for (const p of gone.photos || [])
    try {
      await PH.del(p.k);
    } catch (e) {}
  for (const k in hmState.rec)
    if (hmState.rec[k] === id) {
      delete hmState.rec[k];
      resetPrayerProgress(k);
    }
  hmSave();
  save();
  render();
  evalBadges(false);
}
// The day a date (a death or a birthday) is remembered in year y: February 29 falls on February 28 in other years.
function annivIn(date, y) {
  const md = date.slice(5),
    leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  return `${y}-${md === '02-29' && !leap ? '02-28' : md}`;
}
// Is day k an anniversary of that date?
function annivOn(date, k) {
  return !!date && annivIn(date, +k.slice(0, 4)) === k;
}
function anniversaries(k) {
  return state.loved.filter(l => annivOn(l.died, k));
}
function stats() {
  const m = byDay(),
    days = Object.keys(m).sort(),
    t = todayK();
  let longest = 0,
    run = 0,
    prev = null;
  for (const k of days) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = k;
  }
  let k = m[t] ? t : m[addDays(t, -1)] ? addDays(t, -1) : null,
    cur = 0;
  while (k && m[k]) {
    cur++;
    k = addDays(k, -1);
  }
  const visits = state.visits.filter(r => r.kind === 'visit').length,
    photos = state.visits.reduce((n, r) => n + (r.photos || []).length, 0);
  return { m, days, today: (m[t] || []).length, cur, longest, total: state.visits.length, visits, photos };
}
