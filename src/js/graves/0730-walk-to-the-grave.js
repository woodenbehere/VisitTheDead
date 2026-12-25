/* Walk to the grave: distance, arrow, compass and walking direction */
/* =====================================================================
   Walk to the grave: live distance and an arrow to the exact stone
   ===================================================================== */
let findId = null,
  findWatch = null,
  findFix = null,
  findMap = null,
  findGrave = null,
  findMe = null,
  findLine = null;
/* Which way is "forward": the phone's compass when the browser reports it (Brave often blocks it), otherwise the
   direction you're walking, worked out from GPS as you move. The arrow then points relative to that, so straight up
   means you're heading toward the grave. Before either is known it points relative to north (N at the top). */
let compassH = null,
  compassAt = 0,
  walkH = null,
  walkAnchor = null;
const angDiff = (a, b) => ((a - b + 540) % 360) - 180; // signed difference, -180..180
const blendAng = (old, nw, k) => (old === null ? nw : (old + angDiff(nw, old) * k + 360) % 360);
function fwd() {
  if (compassH !== null && Date.now() - compassAt < 3000) return { h: compassH, src: 'compass' };
  if (walkH !== null) return { h: walkH, src: 'walk' };
  return { h: null, src: null };
}
(function () {
  let d = '';
  for (let a = 0; a < 360; a += 30)
    d += `<line class="tick" x1="0" y1="-92" x2="0" y2="${a % 90 ? -84 : -78}" transform="rotate(${a})"/>`;
  $('compassDial').innerHTML = d + `<text class="north" x="0" y="-64">N</text>`;
})();
// Keep the screen on while walking to the grave, where the browser allows. The browser lets go when the app is
// hidden, so it's asked again on coming back (while this screen is still open).
let wakeLock = null;
async function keepAwake() {
  try {
    if (navigator.wakeLock && !wakeLock && !$('findOverlay').hidden) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => (wakeLock = null));
    }
  } catch (e) {
    wakeLock = null;
  }
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) keepAwake();
});
function openFind(id) {
  const l = lovedById(id);
  if (!hasPin(l)) return;
  findId = id;
  findFix = null;
  walkH = null;
  walkAnchor = null;
  $('findTitle').textContent = `Find ${l.name}`;
  $('findDist').textContent = '…';
  $('findSub').textContent = 'Finding your location…';
  $('compass').classList.remove('here', 'ontrack');
  show('findOverlay');
  keepAwake();
  startHeading();
  if (!geoOK()) {
    $('findSub').textContent = 'This browser can’t find your location.';
    return;
  }
  findWatch = navigator.geolocation.watchPosition(
    onFindFix,
    e => {
      $('findSub').textContent = geoErr(e);
    },
    { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 }
  );
  loadLeaflet().then(() => {
    if ($('findOverlay').hidden) return;
    if (!findMap) {
      findMap = makeMap($('findMap'));
    }
    if (!findMap) return;
    if (findGrave) findGrave.remove();
    findGrave = L.marker([l.lat, l.lng], { icon: pinIcon(firstName(l), true) }).addTo(findMap);
    findMap.setView([l.lat, l.lng], 19);
    setTimeout(() => {
      findMap.invalidateSize();
      updFind();
    }, 80);
  });
}
function onFindFix(p) {
  const c = p.coords;
  findFix = { lat: c.latitude, lng: c.longitude, acc: c.accuracy };
  // GPS course while moving; otherwise the line from the last spot you were clearly away from
  if (typeof c.heading === 'number' && isFinite(c.heading) && typeof c.speed === 'number' && c.speed >= 0.5)
    walkH = blendAng(walkH, c.heading, 0.6);
  else if (!walkAnchor) walkAnchor = { ...findFix };
  else {
    const d = distM(walkAnchor.lat, walkAnchor.lng, findFix.lat, findFix.lng);
    if (d >= Math.max(4, Math.min(findFix.acc, 15) * 0.6)) {
      walkH = blendAng(walkH, bearing(walkAnchor.lat, walkAnchor.lng, findFix.lat, findFix.lng), 0.7);
      walkAnchor = { ...findFix };
    }
  }
  updFind();
}
function updFind() {
  const l = lovedById(findId);
  if (!l || !findFix) return;
  const d = distM(findFix.lat, findFix.lng, l.lat, l.lng),
    b = bearing(findFix.lat, findFix.lng, l.lat, l.lng),
    here = d <= Math.max(5, Math.min(findFix.acc, 12)),
    f = fwd();
  const rot = f.h === null ? b : angDiff(b, f.h),
    onTrack = f.h !== null && !here && Math.abs(rot) <= 25;
  $('compass').classList.toggle('here', here);
  $('compass').classList.toggle('ontrack', onTrack);
  $('findDist').textContent = here ? 'You’re here' : fmtDist(d);
  const how =
    f.src === 'compass'
      ? onTrack
        ? 'On track, keep going'
        : 'Turn until the arrow points straight up'
      : f.src === 'walk'
        ? onTrack
          ? 'On track, keep walking'
          : 'Turn toward the arrow and keep walking; it follows the way you walk'
        : 'Walk a few steps and the arrow will turn with you (until then N is north)';
  $('findSub').innerHTML = here
    ? `<span class="find-here">At ${esc(firstName(l))}’s grave</span>`
    : `${how} · GPS ${fmtAcc(findFix.acc)}`;
  $('arrowG').setAttribute('transform', `rotate(${rot.toFixed(1)})`);
  $('compassDial').setAttribute('transform', `rotate(${f.h === null ? 0 : (-f.h).toFixed(1)})`);
  if (findMap) {
    if (!findMe) findMe = L.marker([findFix.lat, findFix.lng], { icon: meIcon(), interactive: false });
    findMe.setLatLng([findFix.lat, findFix.lng]).addTo(findMap);
    if (findLine)
      findLine.setLatLngs([
        [findFix.lat, findFix.lng],
        [l.lat, l.lng],
      ]);
    else
      findLine = L.polyline(
        [
          [findFix.lat, findFix.lng],
          [l.lat, l.lng],
        ],
        { color: '#c9a24a', weight: 3, dashArray: '6 6' }
      ).addTo(findMap);
    if (!findMap._fitDone) {
      findMap.fitBounds(
        [
          [findFix.lat, findFix.lng],
          [l.lat, l.lng],
        ],
        { padding: [40, 40], maxZoom: 20 }
      );
      findMap._fitDone = 1;
    }
  }
}
let orientT = 0,
  orientTrail = 0;
function onOrient(e) {
  let h = null;
  if (typeof e.webkitCompassHeading === 'number' && isFinite(e.webkitCompassHeading)) h = e.webkitCompassHeading;
  else if (e.absolute && typeof e.alpha === 'number') h = 360 - e.alpha;
  if (h === null) return;
  h = (h + ((screen.orientation && screen.orientation.angle) || 0) + 360) % 360;
  compassH = blendAng(compassH, h, 0.35);
  compassAt = Date.now();
  $('compassBtn').hidden = true;
  const n = performance.now();
  clearTimeout(orientTrail);
  if (n - orientT > 60) {
    orientT = n;
    updFind();
  } else
    orientTrail = setTimeout(() => {
      orientT = performance.now();
      updFind();
    }, 70);
}
let compassAskT = 0;
function startHeading() {
  compassH = null;
  compassAt = 0;
  $('compassBtn').hidden = true;
  // Always listen. Newer Chrome/Brave also have the iPhone-style requestPermission, so that is no sign of an iPhone; it is only
  // needed when no reading arrives, and then the "Turn on the compass" link appears.
  window.addEventListener('deviceorientationabsolute', onOrient);
  window.addEventListener('deviceorientation', onOrient);
  clearTimeout(compassAskT);
  if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function')
    compassAskT = setTimeout(() => {
      if (!compassAt && !$('findOverlay').hidden) $('compassBtn').hidden = false;
    }, 1200);
}
$('compassBtn').onclick = async () => {
  try {
    const r = await DeviceOrientationEvent.requestPermission();
    if (r === 'granted') {
      window.addEventListener('deviceorientation', onOrient);
      $('compassBtn').hidden = true;
    } else toast('Compass not allowed; the arrow will follow the way you walk');
  } catch (e) {
    toast('Compass isn’t available; the arrow will follow the way you walk');
  }
};
function closeFind() {
  clearTimeout(compassAskT);
  if (findWatch !== null) navigator.geolocation.clearWatch(findWatch);
  findWatch = null;
  window.removeEventListener('deviceorientationabsolute', onOrient);
  window.removeEventListener('deviceorientation', onOrient);
  if (findMap) {
    findMap._fitDone = 0;
    if (findLine) {
      findLine.remove();
      findLine = null;
    }
  }
  hide('findOverlay');
  if (wakeLock) wakeLock.release().catch(() => {});
  wakeLock = null;
}
$('findClose').onclick = closeFind;
$('findDirBtn').onclick = () => navigate(lovedById(findId));
$('findDirBtn').innerHTML = NAV_ICON + 'Navigate';
$('findPrayBtn').onclick = () => {
  const id = findId;
  closeFind();
  hide('loOverlay');
  openPrayers({ id });
};
