/* Add or edit a loved one: the form, filled in and opened */
/* =====================================================================
   Add / edit a loved one, and pin the exact grave
   ===================================================================== */
let editId = null,
  editPin = null,
  editMap = null,
  editMarker = null,
  editAccCircle = null,
  editPhoto = null,
  editPhotoDel = false,
  pinWatch = null;
$('fRel').innerHTML = RELATIONS.map(([r]) => `<option>${r}</option>`).join('');
$('fRel').onchange = () => {
  const s = (RELATIONS.find(x => x[0] === $('fRel').value) || [])[1];
  if (s) $('fSex').value = s;
};
function openEdit(id) {
  editId = id;
  const l = id ? lovedById(id) : null;
  $('editTitle').textContent = l ? `Edit ${l.name}` : 'Add a loved one';
  $('fName').value = l ? l.name : '';
  $('fRel').value = l ? l.relation || 'Other' : 'Father';
  $('fSex').value = l ? l.sex || 'm' : 'm';
  $('fBorn').value = l ? l.born || '' : '';
  $('fDied').value = l ? l.died || '' : '';
  $('fCem').value = l ? l.cemetery || '' : '';
  $('fPlot').value = l ? l.plot || '' : '';
  $('fNotes').value = l ? l.notes || '' : '';
  editPin = l && hasPin(l) ? { lat: l.lat, lng: l.lng, acc: l.acc || 0 } : null;
  editPhoto = null;
  editPhotoDel = false;
  $('photoMiss').hidden = true;
  if (l && l.photo) {
    $('photoPrev').hidden = false;
    $('photoPrev').onerror = editPhotoMissing;
    PH.url('h:' + l.id).then(u => {
      if (u) $('photoPrev').src = u;
      else editPhotoMissing();
    });
  } else {
    $('photoPrev').hidden = true;
    $('photoPrev').removeAttribute('src');
  }
  $('photoBtn').textContent = l && l.photo ? 'Change photo' : 'Add a photo';
  $('photoDel').hidden = !(l && l.photo);
  pinStatus();
  if (!$('loOverlay').hidden) hide('loOverlay');
  show('editOverlay');
  $('editOverlay').querySelector('.sheet').scrollTop = 0;
  loadLeaflet().then(ok => {
    if (!ok) {
      makeMap($('editMap'));
      return;
    }
    if (!editMap) {
      editMap = makeMap($('editMap'));
      editMap.on('click', e => {
        setEditPin(e.latlng.lat, e.latlng.lng, 0, true);
      });
    }
    if (editMarker) {
      editMarker.remove();
      editMarker = null;
    }
    if (editAccCircle) {
      editAccCircle.remove();
      editAccCircle = null;
    }
    const others = state.loved.filter(x => hasPin(x) && x.id !== id);
    if (editPin) {
      placeEditMarker();
      editMap.setView([editPin.lat, editPin.lng], 20);
    } else if (others.length) {
      editMap.setView([others[others.length - 1].lat, others[others.length - 1].lng], 17);
    } else editMap.setView([39.8, -95.6], 4);
    setTimeout(() => editMap.invalidateSize(), 80);
  });
}
