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
    mainMap.on('zoomend resize', drawPins); // pins that touch are joined again at each zoom
  }
  drawPins();
  setTimeout(() => {
    mainMap.invalidateSize();
    if (!mainMap._fitted && pinned.length) {
      fitAll();
      mainMap._fitted = 1;
    }
    drawPins();
  }, 60);
}

/* Pins that would cover each other at this zoom are joined into one pin, with every name stacked above it, one per
   line, so no name is ever hidden. Zooming in splits them; tapping a joined pin zooms in until they separate, or, for
   graves too close to ever separate (side by side in one plot), lists the names to choose from. */
// The space a pin and its names take on screen, in pixels, with the point at the tip of the pin.
function pinBox(pt, names) {
  const half = Math.max(17, (Math.max(...names.map(n => n.length)) * 7 + 18) / 2) + 2;
  return { l: pt.x - half, r: pt.x + half, t: pt.y - 66 - 16 * (names.length - 1), b: pt.y + 2 };
}
const boxesMeet = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
const groupNames = ls => ls.map(l => firstName(l));
// Group the pinned graves by what touches on screen at a zoom (the map's current zoom if none is given).
function pinGroups(pinned, zoom = mainMap.getZoom()) {
  let groups = pinned.map(l => ({ ls: [l] }));
  for (let pass = 0; pass < 8; pass++) {
    // a joined label is taller, so it may now touch another: repeat until nothing changes
    for (const g of groups) {
      g.lat = g.ls.reduce((a, l) => a + l.lat, 0) / g.ls.length;
      g.lng = g.ls.reduce((a, l) => a + l.lng, 0) / g.ls.length;
      g.box = pinBox(mainMap.project([g.lat, g.lng], zoom), groupNames(g.ls));
    }
    let joined = false;
    for (let i = 0; i < groups.length; i++)
      for (let j = i + 1; j < groups.length; j++)
        if (boxesMeet(groups[i].box, groups[j].box)) {
          groups[i].ls.push(...groups[j].ls);
          groups.splice(j--, 1);
          joined = true;
        }
    if (!joined) break;
  }
  // within a group, north to south, so the names read the way the pins sit
  for (const g of groups) g.ls.sort((a, b) => b.lat - a.lat);
  return groups;
}
function drawPins() {
  if (!mainMap || !mainLayer) return;
  mainLayer.clearLayers();
  for (const g of pinGroups(state.loved.filter(hasPin))) {
    const one = g.ls.length === 1;
    L.marker([g.lat, g.lng], {
      icon: pinIcon(groupNames(g.ls).join('\n'), false, one ? 0 : g.ls.length),
      title: g.ls.map(l => l.name).join(', '),
    })
      .on('click', () => (one ? openLo(g.ls[0].id) : openGroup(g)))
      .addTo(mainLayer);
  }
}
// A joined pin: zoom in to the first zoom at which its graves separate; if they stay together even at the closest
// zoom (side by side in one plot), list them to choose from.
function openGroup(g) {
  for (let z = mainMap.getZoom() + 1; z <= mainMap.getMaxZoom(); z++)
    if (pinGroups(g.ls, z).length > 1) {
      mainMap.setView([g.lat, g.lng], z);
      return;
    }
  L.popup({ className: 'pin-choose', closeButton: false, offset: [0, -70 - 16 * (g.ls.length - 1)] })
    .setLatLng([g.lat, g.lng])
    .setContent(
      `<div class="pc-head">Side by side</div>` +
        g.ls.map(l => `<button class="pc-name" data-lo="${l.id}">${esc(l.name)}</button>`).join('')
    )
    .openOn(mainMap);
}
$('mainMap').addEventListener('click', e => {
  const b = e.target.closest('.pc-name');
  if (!b) return;
  mainMap.closePopup();
  openLo(b.dataset.lo);
});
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
