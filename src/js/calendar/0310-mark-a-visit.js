/* Mark a visit: date, at the grave or from home, for whom */
/* ---------- mark a visit (when you didn't pray in the app) ---------- */
let markK = null,
  markKind = 'visit';
function markHead() {
  const k = markK,
    t = todayK(),
    d = fromDk(k);
  $('markTitle').textContent = k === t ? 'Mark today’s visit' : 'Mark a visit';
  $('markMeta').textContent =
    k === t
      ? `For today, ${fmtLong(d)}.`
      : `For ${d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}.`;
}
$('markDate').addEventListener('change', () => {
  const v = $('markDate').value,
    t = todayK();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) {
    $('markDate').value = markK;
    return;
  }
  if (v > t) {
    toast('That date hasn’t come yet');
    $('markDate').value = markK;
    return;
  }
  markK = v;
  markHead();
});
function openMark(k, preId) {
  markK = k;
  const t = todayK();
  $('markDate').max = t;
  $('markDate').min = '1800-01-01';
  $('markDate').value = k;
  markHead();
  setMarkKind('visit');
  const L = sortedLoved();
  $('markWho').innerHTML =
    L.map(
      l =>
        `<li><label><input type="checkbox" value="${l.id}"${l.id === preId || L.length === 1 ? ' checked' : ''}><span>${esc(l.name)}<small>${esc([l.relation, l.cemetery].filter(Boolean).join(' · '))}</small></span></label></li>`
    ).join('') +
    `<li><label><input type="checkbox" value=""${!L.length ? ' checked' : ''}><span>All the faithful departed<small>A cemetery visit for all the holy souls</small></span></label></li>`;
  show('markOverlay');
}
function setMarkKind(k) {
  markKind = k;
  $('markKind')
    .querySelectorAll('button')
    .forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
}
$('markKind').addEventListener('click', e => {
  const b = e.target.closest('[data-k]');
  if (b) setMarkKind(b.dataset.k);
});
$('markCancel').onclick = () => hide('markOverlay');
$('markGo').onclick = () => {
  const boxes = [...$('markWho').querySelectorAll('input:checked')];
  if (!boxes.length) {
    toast('Choose who you visited');
    return;
  }
  const ids = boxes.map(b => b.value).filter(Boolean),
    key = [...ids].sort().join();
  // the same kind of visit, for the same people, already marked that day?
  const same = state.visits.find(v => v.day === markK && v.kind === markKind && [...v.ids].sort().join() === key);
  if (!same) return markIt(ids);
  hide('markOverlay');
  confirmBox(
    'Already marked',
    `${markKind === 'visit' ? 'A grave visit' : 'Prayers from home'} for ${whoText(same)} ${markKind === 'visit' ? 'is' : 'are'} already marked ${markK === todayK() ? 'today' : 'on that day'}. Mark another one as well?`,
    'Mark another',
    () => markIt(ids),
    () => show('markOverlay'),
    'primary'
  );
};
function markIt(ids) {
  const t = todayK();
  let at;
  if (markK === t) at = new Date().toISOString();
  else {
    const d = fromDk(markK);
    d.setHours(12, 0, 0, 0);
    at = d.toISOString();
  }
  hide('markOverlay');
  if (markK.slice(0, 7) !== t.slice(0, 7)) {
    const d = fromDk(markK);
    calMonth = { y: d.getFullYear(), m: d.getMonth() };
  } // show that month on the calendar
  const r = addVisit({ at, ids, kind: markKind, src: 'mark' });
  toast(
    markKind === 'visit'
      ? 'Visit marked. Eternal rest grant unto them, O Lord.'
      : 'Prayer marked. May they rest in peace.'
  );
  if (markKind === 'visit') setTimeout(() => openMem(r.id), badgeQueue.length ? 0 : 350);
}
