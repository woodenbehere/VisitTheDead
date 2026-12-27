/* The headstone photo, closing the editor, and Save */
$('photoBtn').onclick = () => $('photoFile').click();
$('photoFile').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    editPhoto = await shrink(f, 1400);
    editPhotoDel = false;
    $('photoMiss').hidden = true;
    $('photoPrev').onerror = null;
    $('photoPrev').src = URL.createObjectURL(editPhoto);
    $('photoPrev').hidden = false;
    $('photoBtn').textContent = 'Change photo';
    $('photoDel').hidden = false;
  } catch (err) {
    toast('That photo couldn’t be opened');
  }
};
function editPhotoMissing() {
  if (editPhoto) return;
  $('photoPrev').hidden = true;
  $('photoPrev').removeAttribute('src');
  $('photoMiss').hidden = false;
  $('photoBtn').textContent = 'Add the photo again';
}
$('photoDel').onclick = () => {
  $('photoMiss').hidden = true;
  editPhoto = null;
  editPhotoDel = true;
  $('photoPrev').hidden = true;
  $('photoBtn').textContent = 'Add a photo';
  $('photoDel').hidden = true;
};
function closeEdit() {
  stopPinWatch();
  hide('editOverlay');
  if (editId && lovedById(editId)) openLo(editId);
}
$('editClose').onclick = closeEdit;
$('editCancel').onclick = closeEdit;
$('editSave').onclick = async () => {
  const name = $('fName').value.trim();
  if (!name) {
    $('fName').focus();
    toast('Add a name');
    return;
  }
  stopPinWatch();
  let l = editId ? lovedById(editId) : null;
  const isNew = !l;
  if (!l) {
    l = { id: uidGen(), createdAt: new Date().toISOString(), photo: false };
    state.loved.push(l);
  }
  Object.assign(l, {
    name,
    relation: $('fRel').value,
    sex: $('fSex').value,
    born: $('fBorn').value,
    died: $('fDied').value,
    cemetery: $('fCem').value.trim(),
    plot: $('fPlot').value.trim(),
    notes: $('fNotes').value.trim(),
  });
  if (editPin) {
    const moved = !hasPin(l) || l.lat !== editPin.lat || l.lng !== editPin.lng;
    l.lat = editPin.lat;
    l.lng = editPin.lng;
    l.acc = editPin.acc || 0;
    if (moved || !l.pinnedAt) l.pinnedAt = new Date().toISOString();
  } else {
    delete l.lat;
    delete l.lng;
    delete l.acc;
    delete l.pinnedAt;
  }
  try {
    if (editPhoto) {
      await PH.put('h:' + l.id, editPhoto);
      l.photo = true;
      l.photoAt = new Date().toISOString();
    } else if (editPhotoDel && l.photo) {
      await PH.del('h:' + l.id);
      l.photo = false;
    }
  } catch (e) {
    toast('The photo couldn’t be saved');
  }
  save();
  if (mainMap) mainMap._fitted = 0;
  render();
  evalBadges(true);
  hide('editOverlay');
  openLo(l.id);
  toast(isNew ? `${l.name} added` : 'Saved');
};
