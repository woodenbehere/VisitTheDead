/* The Are you sure? box */
/* ---------- confirm box ---------- */
let confirmCb = null,
  confirmCancelCb = null;
function confirmBox(title, text, yes, cb, cancelCb, yesCls) {
  $('confirmYes').className = 'btn ' + (yesCls || 'rose');
  $('confirmTitle').textContent = title;
  $('confirmText').textContent = text;
  $('confirmYes').textContent = yes;
  confirmCb = cb;
  confirmCancelCb = cancelCb || null;
  show('confirmOverlay');
}
$('confirmNo').onclick = () => {
  hide('confirmOverlay');
  const c = confirmCancelCb;
  confirmCb = confirmCancelCb = null;
  if (c) c();
};
$('confirmYes').onclick = () => {
  hide('confirmOverlay');
  const c = confirmCb;
  confirmCb = confirmCancelCb = null;
  if (c) c();
};
