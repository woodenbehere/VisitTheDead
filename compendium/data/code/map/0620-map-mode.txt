/* The Map view: every pinned grave and Nearest to You */
/* ---------- Map mode: every pinned grave ---------- */
let mainMap = null,
  mainLayer = null,
  meMarker = null,
  meFix = null;
async function drawMainMap() {
  const pinned = state.loved.filter(hasPin);
  $('mapCount').textContent = `${pinned.length} pinned`;
  drawNear();
  if (!(await loadLeaflet())) {
    makeMap($('mainMap'));
    return;
  }
  if (!mainMap) {
    mainMap = makeMap($('mainMap'));
    mainLayer = L.layerGroup().addTo(mainMap);
    mainMap.setView([39.8, -95.6], 4);
  }
  mainLayer.clearLayers();
  pinned.forEach(l =>
    L.marker([l.lat, l.lng], { icon: pinIcon(firstName(l)), title: l.name })
      .on('click', () => openLo(l.id))
      .addTo(mainLayer)
  );
  setTimeout(() => {
    mainMap.invalidateSize();
    if (!mainMap._fitted && pinned.length) {
      fitAll();
      mainMap._fitted = 1;
    }
  }, 60);
}
function fitAll() {
  const pinned = state.loved.filter(hasPin);
  if (!mainMap) return;
  const pts = pinned.map(l => [l.lat, l.lng]);
  if (meFix) pts.push([meFix.lat, meFix.lng]);
  if (!pts.length) {
    toast('No graves are pinned yet');
    return;
  }
  if (pts.length === 1) mainMap.setView(pts[0], 19);
  else mainMap.fitBounds(pts, { padding: [40, 40], maxZoom: 19 });
}
$('mapFitBtn').onclick = () => {
  meFix = null;
  fitAll();
};
$('mapMeBtn').onclick = () => {
  if (!geoOK()) {
    toast('This browser can’t find your location');
    return;
  }
  toast('Finding your location…');
  navigator.geolocation.getCurrentPosition(
    p => {
      meFix = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy };
      if (mainMap) {
        if (!meMarker) meMarker = L.marker([meFix.lat, meFix.lng], { icon: meIcon(), interactive: false });
        meMarker.setLatLng([meFix.lat, meFix.lng]).addTo(mainMap);
        fitAll();
      }
      drawNear();
    },
    e => toast(geoErr(e)),
    { enableHighAccuracy: true, timeout: 20000, maximumAge: 30000 }
  );
};
function drawNear() {
  const pinned = state.loved.filter(hasPin);
  if (!pinned.length) {
    $('nearMeta').textContent = 'Pin a grave from a loved one’s page and it will show here.';
    $('nearList').innerHTML = '';
    return;
  }
  const rows = pinned
    .map(l => ({ l, d: meFix ? distM(meFix.lat, meFix.lng, l.lat, l.lng) : null }))
    .sort((a, b) => (meFix ? a.d - b.d : a.l.name.localeCompare(b.l.name)));
  $('nearMeta').textContent = meFix
    ? `From where you are now (${fmtAcc(meFix.acc)}).`
    : 'Tap “Where am I?” to see how far each grave is.';
  $('nearList').innerHTML = rows
    .map(
      ({ l, d }) =>
        `<li><div style="min-width:0"><div class="r-main">${esc(l.name)}</div><div class="r-sub">${esc(l.cemetery || '')}${d !== null ? `${l.cemetery ? ' · ' : ''}${fmtDist(d)} away` : ''}</div></div><span style="display:flex;gap:14px;flex:none"><button class="link-btn" data-nav="${l.id}">Navigate</button><button class="link-btn" data-find="${l.id}">Find</button></span></li>`
    )
    .join('');
}
$('nearList').addEventListener('click', e => {
  const n = e.target.closest('[data-nav]');
  if (n) {
    navigate(lovedById(n.dataset.nav));
    return;
  }
  const b = e.target.closest('[data-find]');
  if (b) openFind(b.dataset.find);
});
