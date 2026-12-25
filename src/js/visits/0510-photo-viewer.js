/* The full-screen photo viewer */
/* full-screen photo viewer */
let viewK = null,
  viewDelArmed = false;
function photoInfo(k) {
  if (k.startsWith('h:')) {
    const l = lovedById(k.slice(2));
    return { cap: l ? `${l.name} · headstone` : 'Headstone' };
  }
  for (const r of state.visits) {
    const p = (r.photos || []).find(p => p.k === k);
    if (p) {
      const added = dk(new Date(p.at)) === r.day ? '' : ` · added ${fmtShort(p.at)}`;
      return { r, p, cap: `${whoText(r)} · ${fmtDate(r.day + 'T12:00')}${added}` };
    }
  }
  return { cap: '' };
}
async function openPhoto(k) {
  const u = await PH.url(k);
  if (!u) {
    toast('That photo is missing from this phone');
    return;
  }
  viewK = k;
  viewDelArmed = false;
  $('viewDel').textContent = 'Delete';
  $('viewImg').src = u;
  $('viewCap').textContent = photoInfo(k).cap;
  show('photoOverlay');
}
$('viewClose').onclick = () => hide('photoOverlay');
$('viewDel').onclick = async () => {
  if (!viewDelArmed) {
    viewDelArmed = true;
    $('viewDel').textContent = 'Tap again to delete';
    return;
  }
  const info = photoInfo(viewK);
  if (viewK.startsWith('h:')) {
    const l = lovedById(viewK.slice(2));
    if (l) {
      l.photo = false;
    }
  } else if (info.r) info.r.photos = info.r.photos.filter(p => p.k !== viewK);
  await PH.del(viewK);
  save();
  hide('photoOverlay');
  drawMemGrid();
  render();
  refreshLo();
  evalBadges(false);
  toast('Photo deleted');
};
