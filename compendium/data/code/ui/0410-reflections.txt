/* Reflections for a day */
/* ---------- reflections ---------- */
let reflCtx = null,
  reflDelArmed = false;
function openRefl(c) {
  reflCtx = c;
  const r = state.reflections[c.k] && state.reflections[c.k].text ? state.reflections[c.k] : null;
  $('reflTitle').textContent = c.k === todayK() ? 'Today’s reflection' : `Reflection for ${fmtShort(fromDk(c.k))}`;
  $('reflMeta').textContent = r ? `Last saved ${fmtShort(r.updatedAt)}` : '';
  $('reflText').value = r ? r.text : '';
  reflDelArmed = false;
  $('reflDelete').textContent = 'Delete reflection';
  $('reflDelete').hidden = !r;
  show('reflOverlay');
  setTimeout(() => $('reflText').focus(), 50);
}
function reflBack() {
  const b = reflCtx && reflCtx.back;
  if (b === 'calDayOverlay') {
    drawCalDay();
    show(b);
  }
}
$('reflCancel').onclick = () => {
  hide('reflOverlay');
  reflBack();
};
$('reflSave').onclick = () => {
  const t = $('reflText').value.trim();
  if (t) state.reflections[reflCtx.k] = { text: t, updatedAt: new Date().toISOString() };
  else delete state.reflections[reflCtx.k];
  save();
  render();
  hide('reflOverlay');
  toast(t ? 'Reflection saved' : 'Reflection removed');
  evalBadges(true);
  reflBack();
};
$('reflDelete').onclick = () => {
  if (!reflDelArmed) {
    reflDelArmed = true;
    $('reflDelete').textContent = 'Tap again to delete this reflection';
    return;
  }
  delete state.reflections[reflCtx.k];
  save();
  render();
  hide('reflOverlay');
  toast('Reflection deleted');
  evalBadges(false);
  reflBack();
};
