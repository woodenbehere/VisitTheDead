/* Loading Leaflet, map layers, grave pins, Navigate, distance and bearing */
/* =====================================================================
   Maps (Leaflet, loaded only when a map is needed)
   ===================================================================== */
const TILES = {
  sat: [
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    'Imagery © Esri, Maxar, Earthstar Geographics',
  ],
  map: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png', '© OpenStreetMap contributors'],
};
let layerPref = 'sat';
try {
  layerPref = localStorage.getItem(LS_KEY + '-layer') === 'map' ? 'map' : 'sat';
} catch (e) {}
let leafletP = null;
function loadLeaflet() {
  if (window.L) return Promise.resolve(true);
  if (leafletP) return leafletP;
  leafletP = new Promise(res => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
    document.head.appendChild(css);
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
    s.onload = () => {
      let n = 0;
      const ck = () => (window.L ? res(true) : n++ < 30 ? setTimeout(ck, 100) : res(false));
      ck();
    };
    s.onerror = () => {
      leafletP = null;
      res(false);
    };
    document.head.appendChild(s);
  });
  return leafletP;
}
function makeMap(el, opts) {
  if (!window.L) {
    el.innerHTML = `<div class="map-off">The map needs an internet connection the first time it opens. Your pins, distances and directions still work without it.</div>`;
    return null;
  }
  el.innerHTML = '';
  const m = L.map(el, Object.assign({ maxZoom: 21, zoomSnap: 0.5 }, opts || {}));
  const layers = {
    'Satellite': L.tileLayer(TILES.sat[0], { maxNativeZoom: 19, maxZoom: 21, attribution: TILES.sat[1] }),
    'Map': L.tileLayer(TILES.map[0], { maxNativeZoom: 19, maxZoom: 21, attribution: TILES.map[1] }),
  };
  (layerPref === 'map' ? layers.Map : layers.Satellite).addTo(m);
  L.control.layers(layers, null, { position: 'topright' }).addTo(m);
  m.on('baselayerchange', e => {
    layerPref = e.name === 'Map' ? 'map' : 'sat';
    try {
      localStorage.setItem(LS_KEY + '-layer', layerPref);
    } catch (err) {}
  });
  return m;
}
// A grave pin with its name above (several names, one per line, for a pin standing for several graves, with
// `count` in a badge).
function pinIcon(name, gold, count) {
  return L.divIcon({
    className: 'grave-pin',
    iconSize: [34, 44],
    iconAnchor: [17, 43],
    html: `${name ? `<span class="gp-name">${esc(name).replace(/\n/g, '<br>')}</span>` : ''}${count > 1 ? `<span class="gp-count">${count}</span>` : ''}<svg width="34" height="44" viewBox="0 0 34 44"><path d="M17,43 C17,43 2,26 2,16 A15,15 0 0 1 32,16 C32,26 17,43 17,43Z" fill="${gold ? '#c9a24a' : '#6a4a8c'}" stroke="#fff" stroke-width="2"/><path d="M11,24 V15 C11,10.5 13.6,8.5 17,8.5 C20.4,8.5 23,10.5 23,15 V24Z" fill="#fffdf9"/><path d="M17,11.5 V20.5 M14,14.5 H20" stroke="${gold ? '#6f5418' : '#6a4a8c'}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  });
}
function meIcon() {
  return L.divIcon({ className: '', iconSize: [18, 18], iconAnchor: [9, 9], html: `<div class="me-dot"></div>` });
}
// iPhone and iPad Safari: only they have navigator.standalone (a touch-screen iPad reports itself as a Mac);
// the name in the user agent is kept as a fallback.
const isIOS =
  ('standalone' in navigator && navigator.maxTouchPoints > 0) || /iphone|ipad|ipod/i.test(navigator.userAgent);
/* Navigate: opens Google Maps (the app if it's installed) with turn-by-turn driving directions from where you are now */
function navUrl(l) {
  const dest = hasPin(l)
    ? `${l.lat},${l.lng}`
    : encodeURIComponent([l.cemetery, l.plot].filter(Boolean).join(' ') || l.name);
  return `https://www.google.com/maps/dir/?api=1&destination=${dest}&travelmode=driving&dir_action=navigate`;
}
function navigate(l) {
  if (!l) return;
  if (!hasPin(l) && !l.cemetery) {
    toast('Pin the grave or add the cemetery first');
    return;
  }
  window.open(navUrl(l), '_blank', 'noopener');
}
const NAV_ICON =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><path d="M12 2 4.5 20.3l.7.7L12 18l6.8 3 .7-.7z"/></svg>';
function distM(a, b, c, d) {
  const R = 6371000,
    r = Math.PI / 180,
    x = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
function bearing(a, b, c, d) {
  const r = Math.PI / 180,
    y = Math.sin((d - b) * r) * Math.cos(c * r),
    x = Math.cos(a * r) * Math.sin(c * r) - Math.sin(a * r) * Math.cos(c * r) * Math.cos((d - b) * r);
  return (Math.atan2(y, x) / r + 360) % 360;
}
function fmtDist(m) {
  if (m < 160) return `${Math.round(m * 3.28084)} ft`;
  const mi = m / 1609.344;
  return mi < 10 ? `${mi.toFixed(1)} mi` : `${Math.round(mi)} mi`;
}
