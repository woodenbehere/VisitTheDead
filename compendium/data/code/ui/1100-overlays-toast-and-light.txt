/* Showing and hiding pop-ups, Escape, the toast, falling petals and light */
/* ---------- overlays, toast, falling light ---------- */
function show(id) {
  $(id).hidden = false;
}
function hide(id) {
  $(id).hidden = true;
}
document.querySelectorAll('.overlay').forEach(o =>
  o.addEventListener('click', e => {
    if (e.target !== o) return;
    if (o.id === 'badgeOverlay') badgeQueue = [];
    if (o.id === 'findOverlay') {
      closeFind();
      return;
    }
    if (o.id === 'editOverlay') {
      closeEdit();
      return;
    }
    if (o.id === 'memOverlay') {
      closeMem();
      return;
    }
    if (o.id === 'confirmOverlay') {
      $('confirmNo').click(); // same as Cancel, so the screen you came from comes back
      return;
    }
    o.hidden = true;
  })
);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  setPop(false);
  badgeQueue = [];
  if (!$('findOverlay').hidden) closeFind();
  if (!$('editOverlay').hidden) stopPinWatch();
  for (const id of [
    'badgeOverlay',
    'confirmOverlay',
    'photoOverlay',
    'shareLOverlay',
    'impLOverlay',
    'memOverlay',
    'reflOverlay',
    'markOverlay',
    'calDayOverlay',
    'installOverlay',
    'editOverlay',
    'findOverlay',
    'prayOverlay',
    'loOverlay',
  ])
    if (!$(id).hidden) {
      if (id === 'memOverlay') closeMem();
      else if (id === 'confirmOverlay') $('confirmNo').click();
      else if (id === 'editOverlay') closeEdit();
      else hide(id);
      break;
    }
});
let toastT;
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.textContent = msg;
  // over an open sheet, show it at the top, clear of the sheet's buttons at the bottom
  t.classList.toggle(
    'top',
    [...document.querySelectorAll('.overlay')].some(o => !o.hidden)
  );
  t.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => (t.hidden = true), 3200);
}
function fall(n, cls, colors) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('div');
    p.className = cls;
    p.style.left = Math.random() * 100 + 'vw';
    p.style.setProperty('--dx', Math.random() * 120 - 60 + 'px');
    p.style.setProperty('--rot', Math.random() * 720 - 360 + 'deg');
    p.style.animationDuration = 3 + Math.random() * 3 + 's';
    p.style.animationDelay = Math.random() * 1.5 + 's';
    if (colors) p.style.background = colors[i % colors.length];
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 8000);
  }
}
function celebrate() {
  fall(40, 'petal-fall', ['var(--rose)', 'var(--rose-light)', 'var(--gold)']);
}
function celebrateLight() {
  fall(26, 'light-fall');
}
