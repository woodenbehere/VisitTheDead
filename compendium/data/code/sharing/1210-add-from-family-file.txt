/* Add loved ones from a family file */
/* ---------- add loved ones from a family file (or the people in someone's full backup) ---------- */
let impPeople = [];
const sameName = (a, b) =>
  String(a).trim().toLowerCase().replace(/\s+/g, ' ') === String(b).trim().toLowerCase().replace(/\s+/g, ' ');
function findSame(p) {
  return state.loved.find(
    l =>
      (sameName(l.name, p.name) && (!l.died || !p.died || l.died === p.died)) ||
      (hasPin(l) &&
        typeof p.lat === 'number' &&
        distM(l.lat, l.lng, p.lat, p.lng) < 3 &&
        sameName(l.name.split(' ').pop(), String(p.name).split(' ').pop()))
  );
}
const FILL_NAMES = {
  pin: 'grave pin',
  photo: 'headstone photo',
  cemetery: 'cemetery',
  plot: 'plot',
  born: 'birth date',
  died: 'date of death',
};
const validDay = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '');
const filePin = p =>
  typeof p.lat === 'number' && typeof p.lng === 'number' && Math.abs(p.lat) <= 90 && Math.abs(p.lng) <= 180;
function fillsFor(l, p) {
  const f = [];
  if (!hasPin(l) && filePin(p)) f.push('pin');
  if (!l.photo && typeof p.photo === 'string' && p.photo.startsWith('data:image/')) f.push('photo');
  for (const k of ['cemetery', 'plot']) if (!l[k] && p[k]) f.push(k);
  for (const k of ['born', 'died']) if (!l[k] && validDay(p[k])) f.push(k);
  return f;
}
function openImpLoved(people, fromBackup) {
  impPeople = people
    .filter(p => p && p.name)
    .map(p => {
      const dup = findSame(p);
      return { p, dup, fill: dup ? fillsFor(dup, p) : [] };
    });
  if (!impPeople.length) {
    toast('There’s no one in that file to add');
    return;
  }
  const n = impPeople.filter(x => !x.dup || x.fill.length).length;
  $('impLMeta').textContent =
    (fromBackup
      ? 'This is a full backup. Only the people in it can be added here; your own visits and prayers aren’t touched. '
      : '') +
    (n
      ? 'Choose who to add. For anyone already in your list, only details you’re missing are filled in; nothing of yours is changed.'
      : 'Everyone in this file is already in your list, with nothing new to add.');
  $('impLWho').innerHTML = impPeople
    .map(
      ({ p, dup, fill }, i) =>
        `<li><label${dup && !fill.length ? ' style="opacity:.6"' : ''}><input type="checkbox" value="${i}"${dup && !fill.length ? ' disabled' : ' checked'}><span>${esc(p.name)}<small>${dup ? (fill.length ? `Already in your list · adds the ${fill.map(f => FILL_NAMES[f]).join(', ')}` : 'Already in your list') : esc([p.relation, lifeSpan(p), p.cemetery, typeof p.lat === 'number' ? 'grave pinned' : '', p.photo ? 'headstone photo' : ''].filter(Boolean).join(' · '))}</small></span></label></li>`
    )
    .join('');
  $('impLGo').disabled = !n;
  show('impLOverlay');
}
$('impLClose').onclick = $('impLCancel').onclick = () => hide('impLOverlay');
$('impLGo').onclick = async () => {
  const sel = [...$('impLWho').querySelectorAll('input:checked')].map(b => impPeople[+b.value]);
  if (!sel.length) {
    toast('Choose at least one person');
    return;
  }
  hide('impLOverlay');
  let added = 0,
    filled = 0;
  for (const { p, dup, fill } of sel.filter(x => x.dup)) {
    // already in the list: fill in only what's missing
    for (const f of fill) {
      if (f === 'pin') {
        dup.lat = p.lat;
        dup.lng = p.lng;
        dup.acc = +p.acc || 0;
        dup.pinnedAt = new Date().toISOString();
      } else if (f === 'photo') {
        try {
          const b = await (await fetch(p.photo)).blob();
          await PH.put('h:' + dup.id, b);
          dup.photo = true;
        } catch (e) {}
      } else dup[f] = String(p[f]).slice(0, 200);
    }
    if (fill.length) filled++;
  }
  const pick = sel.filter(x => !x.dup).map(x => x.p);
  for (const p of pick) {
    const l = {
      id: uidGen(),
      createdAt: new Date().toISOString(),
      photo: false,
      name: String(p.name).slice(0, 120),
      sex: p.sex === 'f' ? 'f' : 'm',
      relation: p.relation || 'Other',
      born: /^\d{4}-\d{2}-\d{2}$/.test(p.born || '') ? p.born : '',
      died: /^\d{4}-\d{2}-\d{2}$/.test(p.died || '') ? p.died : '',
      cemetery: String(p.cemetery || '').slice(0, 200),
      plot: String(p.plot || '').slice(0, 200),
      notes: String(p.notes || '').slice(0, 4000),
    };
    if (typeof p.lat === 'number' && typeof p.lng === 'number' && Math.abs(p.lat) <= 90 && Math.abs(p.lng) <= 180) {
      l.lat = p.lat;
      l.lng = p.lng;
      l.acc = +p.acc || 0;
      l.pinnedAt = new Date().toISOString();
    }
    if (typeof p.photo === 'string' && p.photo.startsWith('data:image/')) {
      try {
        const b = await (await fetch(p.photo)).blob();
        await PH.put('h:' + l.id, b);
        l.photo = true;
      } catch (e) {}
    }
    state.loved.push(l);
    added++;
  }
  save();
  if (mainMap) mainMap._fitted = 0;
  render();
  evalBadges(true);
  toast(
    [
      added ? (added === 1 ? `${pick[0].name} added` : `${added} loved ones added`) : '',
      filled ? `${filled} updated` : '',
    ]
      .filter(Boolean)
      .join(' · ')
  );
};
function readJson(f, cb) {
  const r = new FileReader();
  r.onload = () => {
    let d = null;
    try {
      d = JSON.parse(r.result);
    } catch (e) {}
    cb(d);
  };
  r.readAsText(f);
}
$('lovedFile').onchange = e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  readJson(f, d => {
    if (d && d.app === 'visit-the-dead-loved-ones' && Array.isArray(d.loved)) return openImpLoved(d.loved, false);
    if (d && d.state && Array.isArray(d.state.loved)) {
      // a full backup: offer only its people, with their headstone photos
      const ph = d.photos || {};
      return openImpLoved(
        d.state.loved.map(l => Object.assign({}, l, { photo: l.photo ? ph['h:' + l.id] : undefined })),
        true
      );
    }
    toast('That file isn’t a Visit the Dead loved-ones file');
  });
};
