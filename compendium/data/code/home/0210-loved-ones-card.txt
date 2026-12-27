/* The Your Loved Ones list */
/* ---------- loved ones card ---------- */
function thumbHtml(l) {
  return l.photo
    ? `<img data-ph="h:${l.id}" alt="">`
    : `<svg viewBox="-26 -26 52 52" class="ico" aria-hidden="true">${GRAVE_ICON}</svg>`;
}
// Photos added since the last backup (all of them, if there's never been one).
function unbackedPhotos() {
  let at = null;
  try {
    at = localStorage.getItem(LS_KEY + '-backup-at');
  } catch (e) {}
  let n = state.loved.filter(l => l.photo && (!at || (l.photoAt && l.photoAt > at))).length;
  for (const v of state.visits) for (const p of v.photos || []) if (!at || p.at > at) n++;
  return n;
}
function drawLoved() {
  const L = sortedLoved(),
    idx = {};
  for (const r of sortedVisits()) if (r.kind === 'visit') for (const id of r.ids) (idx[id] = idx[id] || []).push(r);
  $('lovedCard').innerHTML =
    `<div class="intent-row"><h2>Your Loved Ones</h2><button class="add-btn" id="addLovedBtn"><span aria-hidden="true">+</span> Add</button></div>
    ${
      L.length
        ? `<ul class="lo-list">${L.map(l => {
            const vs = idx[l.id] || [],
              lv = vs[vs.length - 1],
              n = vs.length;
            const meta = [l.relation && l.relation !== 'Other' ? l.relation : '', lifeSpan(l)]
              .filter(Boolean)
              .join(' · ');
            const where = [l.cemetery, l.plot].filter(Boolean).join(' · ');
            return `<li class="lo-item"><button class="lo-btn" data-id="${l.id}"><span class="lo-thumb">${thumbHtml(l)}</span><span class="lo-body"><span class="lo-name">${esc(l.name)}</span><span class="pin-flag${hasPin(l) ? '' : ' no'}">${hasPin(l) ? 'Pinned' : 'No pin'}</span>
        ${meta ? `<span class="lo-meta" style="display:block">${esc(meta)}</span>` : ''}${where ? `<span class="lo-meta" style="display:block">${esc(where)}</span>` : ''}
        <span class="lo-last" style="display:block">${lv ? `Last visit ${ago(lv.day)} · ${n} ${n === 1 ? 'visit' : 'visits'}` : 'Not visited yet'}</span></span><span class="lo-chev" aria-hidden="true">›</span></button></li>`;
          }).join('')}</ul>`
        : `<p class="empty-state">Add the people you pray for: where they rest, the exact grave, and a photo of the headstone. Then you can walk straight to the stone, pray for them, and keep the memory of each visit.</p>`
    }`;
  const nb = unbackedPhotos();
  if (nb)
    $('lovedCard').insertAdjacentHTML(
      'beforeend',
      `<div class="note backup-note"><b>${nb} ${nb === 1 ? 'photo isn’t' : 'photos aren’t'} in a backup yet.</b> Photos are kept only on this phone, so a backup is the copy you can bring them back from. <button class="link-btn" id="backupNowBtn">Save a backup</button></div>`
    );
  $('lovedCard').insertAdjacentHTML(
    'beforeend',
    `<div class="link-row" style="margin-top:10px">${L.length ? `<button class="link-btn" id="shareLBtn">Share loved ones with family</button>` : ''}<button class="link-btn" id="impLBtn">Add from a family file</button></div>`
  );
  if ($('shareLBtn')) $('shareLBtn').onclick = openShareLoved;
  if ($('backupNowBtn')) $('backupNowBtn').onclick = () => $('exportBtn').click();
  $('impLBtn').onclick = () => $('lovedFile').click();
  $('addLovedBtn').onclick = () => openEdit(null);
  $('lovedCard')
    .querySelectorAll('.lo-btn')
    .forEach(b => (b.onclick = () => openLo(b.dataset.id)));
  hydrate($('lovedCard'));
}
