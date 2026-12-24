/* Swiping the next-prayer box */
/* swipe the next-prayer box: left = forward one prayer, right = back one */
let swipe = null;
$('prayBody').addEventListener(
  'touchstart',
  e => {
    const box = e.target.closest('.next-prayer');
    if (!box || e.touches.length !== 1) return;
    swipe = { box, x: e.touches[0].clientX, y: e.touches[0].clientY, dx: 0, horiz: null };
  },
  { passive: true }
);
$('prayBody').addEventListener(
  'touchmove',
  e => {
    if (!swipe) return;
    const t = e.touches[0],
      dx = t.clientX - swipe.x,
      dy = t.clientY - swipe.y;
    if (swipe.horiz === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) swipe.horiz = Math.abs(dx) > Math.abs(dy);
    if (swipe.horiz) {
      swipe.dx = dx;
      swipe.box.style.transition = 'none';
      swipe.box.style.transform = `translateX(${dx * 0.5}px)`;
      swipe.box.style.opacity = String(1 - Math.min(0.5, Math.abs(dx) / 400));
    }
  },
  { passive: true }
);
function endSwipe() {
  if (!swipe) return;
  const { box, dx, horiz } = swipe;
  swipe = null;
  box.style.transition = 'transform .2s,opacity .2s';
  box.style.transform = '';
  box.style.opacity = '';
  if (horiz && Math.abs(dx) >= 50) stepBead(dx < 0 ? 1 : -1);
}
$('prayBody').addEventListener('touchend', endSwipe);
$('prayBody').addEventListener('touchcancel', () => {
  if (swipe) {
    swipe.box.style.transform = '';
    swipe.box.style.opacity = '';
    swipe = null;
  }
});
