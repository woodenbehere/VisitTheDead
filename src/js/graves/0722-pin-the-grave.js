/* Pinning the grave: the marker, typed coordinates, the status line and Use my location */
function placeEditMarker() {
  if (!editMap || !editPin) return;
  if (!editMarker) {
    editMarker = L.marker([editPin.lat, editPin.lng], {
      icon: pinIcon('', true),
      draggable: true,
      autoPan: true,
    }).addTo(editMap);
    editMarker.on('dragend', () => {
      const p = editMarker.getLatLng();
      setEditPin(p.lat, p.lng, 0, false);
    });
  } else editMarker.setLatLng([editPin.lat, editPin.lng]);
  if (editAccCircle) {
    editAccCircle.remove();
    editAccCircle = null;
  }
  if (editPin.acc)
    editAccCircle = L.circle([editPin.lat, editPin.lng], {
      radius: editPin.acc,
      color: '#2f7bf6',
      weight: 1,
      fillOpacity: 0.12,
      interactive: false,
    }).addTo(editMap);
}
function setEditPin(lat, lng, acc, fromTap, msg) {
  stopPinWatch();
  editPin = { lat, lng, acc: acc || 0 };
  placeEditMarker();
  pinStatus(msg || (fromTap ? 'Pin placed. Drag it onto the exact stone if needed.' : 'Pin moved.'));
}
function applyCoord() {
  const raw = $('fCoord').value.trim();
  if (!raw) {
    $('pinStatus').innerHTML = `<span class="err">Type the latitude and longitude first.</span>`;
    return;
  }
  const c = parseCoords(raw);
  if (!c) {
    $('pinStatus').innerHTML =
      `<span class="err">Those coordinates couldn’t be read.</span> Put latitude first, then longitude, like 30.84712, -93.28851 or 30°50′49.6″N 93°17′18.6″W.`;
    return;
  }
  $('fCoord').blur();
  setEditPin(c.lat, c.lng, 0, false, 'Pin set from the coordinates. Drag it onto the exact stone if needed.');
  if (editMap) editMap.setView([c.lat, c.lng], 20);
}
$('coordBtn').onclick = applyCoord;
$('fCoord').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    applyCoord();
  }
});
function syncCoord() {
  if (document.activeElement !== $('fCoord')) $('fCoord').value = editPin ? fmtDec(editPin.lat, editPin.lng) : '';
}
function pinStatus(msg) {
  $('pinClearBtn').hidden = !editPin;
  syncCoord();
  const where = editPin ? `<b>${fmtDec(editPin.lat, editPin.lng)}</b> · ${fmtDMS(editPin.lat, editPin.lng)}` : '';
  if (msg) {
    $('pinStatus').innerHTML = esc(msg) + (editPin ? ` <br>${where}` : '');
    return;
  }
  $('pinStatus').innerHTML = editPin
    ? `Grave pinned${editPin.acc ? ` (${fmtAcc(editPin.acc)})` : ''}: ${where}. Drag the pin onto the exact stone if needed.`
    : 'Stand at the headstone and tap Use my location, then drag the pin onto the exact stone. You can also tap the map to place it.';
}
function stopPinWatch() {
  if (pinWatch !== null) {
    navigator.geolocation.clearWatch(pinWatch.id);
    clearTimeout(pinWatch.t);
    pinWatch = null;
    $('pinHereBtn').textContent = 'Use my location';
  }
}
$('pinHereBtn').onclick = () => {
  if (pinWatch) {
    const b = pinWatch.best;
    stopPinWatch();
    if (b) {
      editPin = b;
      placeEditMarker();
      pinStatus();
    }
    return;
  }
  if (!geoOK()) {
    toast('This browser can’t find your location');
    return;
  }
  let best = null;
  $('pinHereBtn').textContent = 'Use this spot';
  $('pinStatus').textContent = 'Getting a precise fix… hold the phone still at the headstone.';
  const id = navigator.geolocation.watchPosition(
    p => {
      const c = p.coords;
      if (!best || c.accuracy <= best.acc) {
        best = { lat: c.latitude, lng: c.longitude, acc: c.accuracy };
        if (pinWatch) pinWatch.best = best;
        editPin = best;
        placeEditMarker();
        syncCoord();
        if (editMap) editMap.setView([best.lat, best.lng], Math.max(editMap.getZoom(), 19));
      }
      $('pinStatus').innerHTML =
        `Precision now <b class="${best.acc <= 5 ? 'acc-good' : ''}">${fmtAcc(best.acc)}</b>${best.acc <= 5 ? ' · very good' : best.acc <= 12 ? ' · good, still improving' : ' · waiting for a closer fix'}. Tap <b>Use this spot</b> when you’re happy.`;
      if (best.acc <= 3) {
        stopPinWatch();
        pinStatus();
        toast('Grave pinned');
      }
    },
    e => {
      stopPinWatch();
      $('pinStatus').textContent = geoErr(e);
    },
    { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 }
  );
  pinWatch = {
    id,
    best: null,
    t: setTimeout(() => {
      if (pinWatch) {
        const b = pinWatch.best;
        stopPinWatch();
        if (b) {
          editPin = b;
          pinStatus();
        }
      }
    }, 45000),
  };
};
$('pinClearBtn').onclick = () => {
  stopPinWatch();
  editPin = null;
  if (editMarker) {
    editMarker.remove();
    editMarker = null;
  }
  if (editAccCircle) {
    editAccCircle.remove();
    editAccCircle = null;
  }
  pinStatus();
};
