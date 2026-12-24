/* File helpers and Share loved ones with family */
/* ---------- backup / restore (photos included) ---------- */
const blobToData = b =>
  new Promise(res => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = () => res(null);
    r.readAsDataURL(b);
  });
function saveFile(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 800);
}

/* ---------- share loved ones with family: a separate file with only the people, no visits or prayers ---------- */
const LOVED_FIELDS = ['name', 'sex', 'relation', 'born', 'died', 'cemetery', 'plot', 'notes', 'lat', 'lng', 'acc'];
function openShareLoved() {
  $('shareLWho').innerHTML = sortedLoved()
    .map(
      l =>
        `<li><label><input type="checkbox" value="${l.id}" checked><span>${esc(l.name)}<small>${esc([l.relation, lifeSpan(l), l.cemetery, hasPin(l) ? 'grave pinned' : ''].filter(Boolean).join(' · '))}</small></span></label></li>`
    )
    .join('');
  $('shareLAll').textContent = 'Select none';
  show('shareLOverlay');
}
$('shareLAll').onclick = () => {
  const b = [...$('shareLWho').querySelectorAll('input')],
    all = b.every(x => x.checked);
  b.forEach(x => (x.checked = !all));
  $('shareLAll').textContent = all ? 'Select all' : 'Select none';
};
$('shareLClose').onclick = $('shareLCancel').onclick = () => hide('shareLOverlay');
$('shareLGo').onclick = async () => {
  const ids = [...$('shareLWho').querySelectorAll('input:checked')].map(b => b.value);
  if (!ids.length) {
    toast('Choose at least one person');
    return;
  }
  const withPhotos = $('shareLPhotos').checked,
    people = [];
  for (const id of ids) {
    const l = lovedById(id);
    if (!l) continue;
    const o = {};
    for (const k of LOVED_FIELDS) if (l[k] !== undefined && l[k] !== '') o[k] = l[k];
    if (withPhotos && l.photo) {
      try {
        const b = await PH.get('h:' + l.id);
        if (b) o.photo = await blobToData(b);
      } catch (e) {}
    }
    people.push(o);
  }
  const name =
    people.length === 1
      ? `${people[0].name
          .replace(/[^\w\s-]/g, '')
          .trim()
          .replace(/\s+/g, '-')}-visit-the-dead.json`
      : `loved-ones-visit-the-dead-${todayK()}.json`;
  const blob = new Blob(
    [JSON.stringify({ app: 'visit-the-dead-loved-ones', v: 1, shared: new Date().toISOString(), loved: people })],
    { type: 'application/json' }
  );
  hide('shareLOverlay');
  try {
    const file = new File([blob], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: 'Loved ones for Visit the Dead',
        text: 'Open Visit the Dead, tap “Add from a family file” under Your Loved Ones, and choose this file.',
      });
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  saveFile(blob, name);
  toast('Saved to your downloads. Send it to family by text or email.');
};
