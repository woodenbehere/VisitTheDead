/* Edit a visit: date, kind, people, photos and note; delete it */
/* =====================================================================
   Visit memories: photos and a note for each visit
   ===================================================================== */
let memId = null,
  memBack = null;
/* Edit a visit: fix its date, where you prayed and for whom, and keep its photos and a note */
let memKindV = 'visit';
function setMemKind(k) {
  memKindV = k;
  $('memKind')
    .querySelectorAll('button')
    .forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
}
$('memKind').addEventListener('click', e => {
  const b = e.target.closest('[data-k]');
  if (b) setMemKind(b.dataset.k);
});
function openMem(id, back) {
  const r = state.visits.find(x => x.id === id);
  if (!r) return;
  memId = id;
  memBack = back || null;
  $('memTitle').textContent = 'Edit this visit';
  $('memMeta').textContent =
    `${r.kind === 'visit' ? 'Visited' : 'Prayed for'} ${whoText(r)} · ${fmtDate(r.at)} at ${fmtTime(r.at)}`;
  $('memDate').max = todayK();
  $('memDate').min = '1800-01-01';
  $('memDate').value = r.day;
  setMemKind(r.kind);
  const L = sortedLoved(),
    gone = r.ids.filter(i => !lovedById(i));
  $('memWho').innerHTML =
    L.map(
      l =>
        `<li><label><input type="checkbox" value="${l.id}"${r.ids.includes(l.id) ? ' checked' : ''}><span>${esc(l.name)}<small>${esc([l.relation, l.cemetery].filter(Boolean).join(' · '))}</small></span></label></li>`
    ).join('') +
    `<li><label><input type="checkbox" value=""${!r.ids.length ? ' checked' : ''}><span>All the faithful departed<small>A cemetery visit for all the holy souls</small></span></label></li>`;
  $('memWho').dataset.gone = gone.join(',');
  $('memNote').value = r.note || '';
  drawMemGrid();
  show('memOverlay');
  $('memOverlay').querySelector('.sheet').scrollTop = 0;
}
function memPhotoHtml(p, cap) {
  return `<button class="mem-ph" data-k="${esc(p.k)}" aria-label="Open photo${cap ? ', ' + esc(cap) : ''}"><img data-ph="${esc(p.k)}" alt="">${cap ? `<span class="cap">${esc(cap)}</span>` : ''}</button>`;
}
// A visit photo's caption: the time, if it was taken on the day of the visit; otherwise when it was added.
function photoWhen(r, p) {
  return dk(new Date(p.at)) === r.day ? fmtTime(p.at) : `added ${fmtShort(p.at)}`;
}
function drawMemGrid() {
  const r = state.visits.find(x => x.id === memId);
  if (!r) return;
  $('memGrid').innerHTML = (r.photos || []).map(p => memPhotoHtml(p, photoWhen(r, p))).join('');
  hydrate($('memGrid'));
}
async function addMemPhotos(files) {
  const r = state.visits.find(x => x.id === memId);
  if (!r || !files.length) return;
  if (!Array.isArray(r.photos)) r.photos = [];
  let n = 0;
  for (const f of files) {
    try {
      const b = await shrink(f),
        k = 'v:' + uidGen();
      await PH.put(k, b);
      r.photos.push({ k, at: new Date().toISOString() });
      n++;
    } catch (e) {
      toast('That photo couldn’t be saved');
    }
  }
  save();
  drawMemGrid();
  render();
  if (n) toast(n === 1 ? 'Photo kept with this visit' : `${n} photos kept with this visit`);
  evalBadges(true);
  refreshLo();
}
$('memCamBtn').onclick = () => $('memCam').click();
$('memLibBtn').onclick = () => $('memLib').click();
$('memCam').onchange = e => {
  addMemPhotos([...e.target.files]);
  e.target.value = '';
};
$('memLib').onchange = e => {
  addMemPhotos([...e.target.files]);
  e.target.value = '';
};
function closeMem(quiet) {
  const r = state.visits.find(x => x.id === memId);
  if (r) {
    const day = $('memDate').value,
      t = todayK();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || day > t) {
      toast(day > t ? 'That date hasn’t come yet' : 'Choose the date of the visit');
      $('memDate').value = r.day;
      return false;
    }
    const boxes = [...$('memWho').querySelectorAll('input:checked')];
    if (!boxes.length) {
      toast('Choose who this visit was for');
      return false;
    }
    const gone = ($('memWho').dataset.gone || '').split(',').filter(Boolean); // people since removed stay on the visit
    const ids = boxes
        .map(b => b.value)
        .filter(Boolean)
        .concat(gone),
      note = $('memNote').value.trim();
    let changed = false;
    if (day !== r.day) {
      const old = new Date(r.at),
        d = fromDk(day);
      d.setHours(old.getHours(), old.getMinutes(), old.getSeconds(), 0);
      r.at = d.toISOString();
      r.day = day;
      changed = true;
      calMonth = { y: d.getFullYear(), m: d.getMonth() };
      if (memBack === 'calDayOverlay') calDayK = day;
    }
    if (memKindV !== r.kind) {
      r.kind = memKindV;
      changed = true;
    }
    if (ids.slice().sort().join() !== r.ids.slice().sort().join()) {
      r.ids = ids;
      changed = true;
    }
    if (note !== (r.note || '')) {
      r.note = note;
      changed = true;
    }
    if (changed) {
      save();
      render();
      refreshLo();
      evalBadges(true);
      if (!quiet) toast('Visit updated');
    }
  }
  hide('memOverlay');
  if (memBack === 'calDayOverlay') {
    drawCalDay();
    show('calDayOverlay');
  }
  return true;
}
$('memSave').onclick = () => closeMem();
$('memDel').onclick = () => {
  const r = state.visits.find(x => x.id === memId);
  if (!r) return;
  const back = memBack;
  hide('memOverlay');
  const n = (r.photos || []).length;
  confirmBox(
    'Delete this visit?',
    `${r.kind === 'visit' ? 'Visit' : 'Prayer'} for ${whoText(r)}, ${fmtDate(r.at)}.${n || r.note ? ` Its ${[n ? (n === 1 ? 'photo' : n + ' photos') : '', r.note ? 'note' : ''].filter(Boolean).join(' and ')} will be deleted too.` : ''} This can’t be undone.`,
    'Delete',
    async () => {
      await removeVisit(r.id);
      refreshLo();
      toast('Visit deleted');
      if (back === 'calDayOverlay') {
        drawCalDay();
        show('calDayOverlay');
      }
    },
    () => show('memOverlay')
  );
};
$('memClose').onclick = () => closeMem();
$('memGrid').addEventListener('click', e => {
  const b = e.target.closest('[data-k]');
  if (b) openPhoto(b.dataset.k);
});
