/* A loved one's page: photo, map, buttons, visits and their photos */
/* =====================================================================
   A loved one's page
   ===================================================================== */
let loId = null,
  loMap = null,
  loMarker = null;
function openLo(id) {
  loId = id;
  drawLo();
  show('loOverlay');
  $('loOverlay').querySelector('.sheet').scrollTop = 0;
}
function refreshLo() {
  if (!$('loOverlay').hidden && loId) drawLo();
}
function drawLo() {
  const l = lovedById(loId);
  if (!l) {
    hide('loOverlay');
    return;
  }
  $('loTitle').textContent = l.name;
  const vis = visitsFor(l.id).reverse(),
    photos = vis.flatMap(r => (r.photos || []).map(p => ({ p, r })));
  const him = l.sex === 'f' ? 'her' : 'him';
  const lines = [
    l.relation && l.relation !== 'Other' ? l.relation : '',
    l.born ? `Born ${fmtYMD(l.born)}` : '',
    l.died ? `Died ${fmtYMD(l.died)}` : '',
  ].filter(Boolean);
  $('loBody').innerHTML =
    `${l.photo ? `<img class="lo-photo" data-ph="h:${l.id}" alt="Headstone of ${esc(l.name)}" id="loPhoto">` : ''}
    <div class="facts">${lines.length ? `<span class="f-line">${esc(lines.join(' · '))}</span>` : ''}${l.cemetery ? `<span class="f-big">${esc(l.cemetery)}</span>` : ''}${l.plot ? `<span class="f-line">${esc(l.plot)}</span>` : ''}${l.notes ? `<p class="f-note">${esc(l.notes)}</p>` : ''}</div>
    ${hasPin(l) ? `<div class="map mini" id="loMap"></div><p class="hint" style="margin:6px 0 0">Pinned${l.acc ? ` to ${fmtAcc(l.acc)}` : ''} · ${fmtDec(l.lat, l.lng)}<br>${fmtDMS(l.lat, l.lng)}</p>` : `<div class="note">No exact grave pinned yet. Tap Edit, then stand at the headstone and tap Use my location.</div>`}
    <div class="act-grid">
      <button class="btn primary wide" id="loPray">Pray for ${esc(firstName(l))}</button>
      ${hasPin(l) ? `<button class="btn gold" id="loFind">Walk to the grave</button>` : ''}
      <button class="btn${hasPin(l) ? '' : ' wide'}" id="loDir">${NAV_ICON}Navigate</button>
      <button class="btn" id="loMark">Mark a visit</button><button class="btn" id="loShare">Share with family</button>
      <button class="btn wide" id="loEdit">Edit ${him}${hasPin(l) ? '' : ' and pin the grave'}</button>
    </div>
    <div class="j-head">Photos from your visits (${photos.length})</div>
    ${photos.length ? `<div class="mem-grid" id="loPhotos">${photos.map(({ p, r }) => memPhotoHtml(p, fmtShort(r.at))).join('')}</div>` : `<p class="j-empty">Photos you take at each visit will gather here.</p>`}
    <div class="j-head" style="margin-top:18px">Visits and prayers (${vis.length})</div>
    ${
      vis.length
        ? `<div>${vis
            .map(
              r => `<div class="visit-row"><div class="visit-top"><div><div class="r-main" style="font-family:var(--f-body);font-size:18px">${r.kind === 'visit' ? 'Visited the grave' : 'Prayed from home'}</div><div class="r-sub" style="font-family:var(--f-ui);font-size:12.5px;color:var(--muted)">${fmtDate(r.at)} · ${fmtTime(r.at)}${r.src === 'app' ? ' · prayers said here' : ''}</div></div>
      <span style="display:flex;gap:16px;flex:none"><button class="link-btn" data-mem="${r.id}">Edit</button><button class="link-btn danger-link" data-delv="${r.id}">Delete</button></span></div>
      ${(r.photos || []).length ? `<div class="visit-strip">${r.photos.map(p => memPhotoHtml(p, '')).join('')}</div>` : ''}${r.note ? `<p class="visit-note">${esc(r.note)}</p>` : ''}</div>`
            )
            .join('')}</div>`
        : `<p class="j-empty">No visits yet.</p>`
    }
    <div class="lo-actions-foot"><button class="link-btn danger-link" id="loDel">Remove ${esc(firstName(l))} from Visit the Dead</button></div>`;
  hydrate($('loBody'));
  $('loPray').onclick = () => {
    hide('loOverlay');
    openPrayers({ id: l.id });
  };
  if ($('loFind')) $('loFind').onclick = () => openFind(l.id);
  $('loDir').onclick = () => navigate(l);
  $('loMark').onclick = () => openMark(todayK(), l.id);
  $('loShare').onclick = () => shareLoved(l);
  $('loEdit').onclick = () => openEdit(l.id);
  if ($('loPhoto')) $('loPhoto').onclick = () => openPhoto('h:' + l.id);
  $('loDel').onclick = () =>
    confirmBox(
      `Remove ${l.name}?`,
      'This removes them, their pin and headstone photo from this phone. Visits stay on your calendar.',
      'Remove',
      async () => {
        state.loved = state.loved.filter(x => x.id !== l.id);
        if (l.photo)
          try {
            await PH.del('h:' + l.id);
          } catch (e) {}
        save();
        hide('loOverlay');
        render();
        evalBadges(false);
        toast('Removed');
      },
      () => show('loOverlay')
    );
  $('loBody')
    .querySelectorAll('[data-mem]')
    .forEach(b => (b.onclick = () => openMem(b.dataset.mem)));
  $('loBody')
    .querySelectorAll('[data-delv]')
    .forEach(
      b =>
        (b.onclick = () => {
          const r = state.visits.find(x => x.id === b.dataset.delv);
          if (!r) return;
          hide('loOverlay');
          const n = (r.photos || []).length;
          confirmBox(
            'Delete this visit?',
            `${r.kind === 'visit' ? 'Visit' : 'Prayer'} for ${whoText(r)}, ${fmtDate(r.at)}.${n ? ` Its ${n === 1 ? 'photo' : n + ' photos'} will be deleted too.` : ''} This can’t be undone.`,
            'Delete',
            async () => {
              await removeVisit(r.id);
              toast('Visit deleted');
              openLo(l.id);
            },
            () => show('loOverlay')
          );
        })
    );
  $('loBody')
    .querySelectorAll('.mem-ph')
    .forEach(b => (b.onclick = () => openPhoto(b.dataset.k)));
  if (hasPin(l))
    loadLeaflet().then(() => {
      const el = $('loMap');
      if (!el) return;
      loMap = makeMap(el, {
        zoomControl: false,
        dragging: false,
        scrollWheelZoom: false,
        doubleClickZoom: false,
        touchZoom: false,
        boxZoom: false,
        keyboard: false,
      });
      if (!loMap) return;
      loMap.setView([l.lat, l.lng], 19);
      L.marker([l.lat, l.lng], { icon: pinIcon('') }).addTo(loMap);
      setTimeout(() => loMap.invalidateSize(), 60);
    });
}
$('loClose').onclick = () => hide('loOverlay');
