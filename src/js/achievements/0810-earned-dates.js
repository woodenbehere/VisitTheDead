/* Working out when each achievement was earned */
function earnedDates() {
  const R = sortedVisits(),
    V = R.filter(r => r.kind === 'visit'),
    m = byDay(),
    days = Object.keys(m).sort(),
    e = {};
  if (V.length) e.first = V[0].at;
  {
    const a = R.find(r => r.src === 'app');
    if (a) e.prayed1 = a.at;
  }
  const pins = state.loved
    .filter(hasPin)
    .map(l => l.pinnedAt || l.createdAt)
    .sort();
  if (pins.length) e.pin1 = pins[0];
  if (pins.length >= 5) e.pin5 = pins[4];
  const ph = R.flatMap(r => (r.photos || []).map(p => p.at)).sort();
  if (ph.length) e.photo1 = ph[0];
  if (ph.length >= 25) e.photo25 = ph[24];
  for (const n of [10, 25, 50, 100]) if (V.length >= n) e['visits' + n] = V[n - 1].at;
  for (const n of [30, 100, 365]) if (R.length >= n) e['prayers' + n] = R[n - 1].at;
  let run = 0,
    prev = null;
  for (const k of days) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    prev = k;
    for (const n of [3, 7, 30]) if (run === n && !e['streak' + n]) e['streak' + n] = m[k][0].at;
  }
  {
    const wk = k => Math.floor(daysBetween('1970-01-04', k) / 7); // weeks from a Sunday, in whole days, so daylight saving can't shift them
    let r = 0,
      p = null;
    for (const v of V) {
      const w = wk(v.day);
      if (w === p) continue;
      r = p !== null && w === p + 1 ? r + 1 : 1;
      p = w;
      if (r === 4) {
        e.weeks4 = v.at;
        break;
      }
    }
  }
  if (state.loved.length >= 2) {
    const f = state.loved.map(l => V.find(v => v.ids.includes(l.id)));
    if (f.every(Boolean))
      e.allLoved = f
        .map(v => v.at)
        .sort()
        .pop();
  }
  for (const v of V) {
    const L = v.ids.map(lovedById).filter(Boolean);
    if (!e.anniv && L.some(l => annivOn(l.died, v.day))) e.anniv = v.at;
    if (!e.bday && L.some(l => annivOn(l.born, v.day))) e.bday = v.at;
    const md = v.day.slice(5);
    if (!e.allSouls && md === '11-02') e.allSouls = v.at;
    if (!e.christmas && (md >= '12-25' || md === '01-01')) e.christmas = v.at;
    if (!e.easter) {
      const y = +v.day.slice(0, 4),
        ea = dk(easterDate(y));
      if (v.day >= ea && v.day <= addDays(ea, 7)) e.easter = v.at;
    }
  }
  const vd = {};
  V.forEach(v => (vd[v.day] = v));
  const years = [...new Set(days.map(k => +k.slice(0, 4)))];
  for (const y of years) {
    if (!e.octave) {
      let ok = true;
      for (let d = 1; d <= 8; d++)
        if (!vd[`${y}-11-${pad(d)}`]) {
          ok = false;
          break;
        }
      if (ok) e.octave = vd[`${y}-11-08`].at;
    }
    if (!e.november) {
      let ok = true;
      for (let d = 1; d <= 30; d++)
        if (!m[`${y}-11-${pad(d)}`]) {
          ok = false;
          break;
        }
      if (ok) e.november = m[`${y}-11-30`][0].at;
    }
  }
  {
    const r = R.find(r => r.lang === 'la');
    if (r) e.latin = r.at;
  }
  const refl = Object.values(state.reflections)
    .filter(r => r && r.text)
    .map(r => r.updatedAt)
    .sort();
  if (refl.length) e.refl1 = refl[0];
  if (refl.length >= 10) e.refl10 = refl[9];
  return e;
}
function evalBadges(announce) {
  const e = earnedDates(),
    fresh = [];
  let changed = false;
  for (const b of BADGES) {
    if (e[b.id] === state.badges[b.id]) continue;
    if (e[b.id] && !state.badges[b.id]) fresh.push(b);
    if (e[b.id]) state.badges[b.id] = e[b.id];
    else delete state.badges[b.id];
    changed = true;
  }
  if (changed) save();
  drawBadges();
  if (announce && fresh.length) showBadges(fresh, true);
}
