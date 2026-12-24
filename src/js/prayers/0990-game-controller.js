/* Game controller: X next, Circle back, D-pad and right stick */
function padStep(dir) {
  // controller: same as a swipe; at the end, the finish button
  const body = $('prayBody');
  if (dir > 0 && ![...body.querySelectorAll('.next-slot')].some(sl => sl.innerHTML)) {
    const f = body.querySelector('#finishBtn');
    if (f && !f.disabled) f.click();
    return;
  }
  stepBead(dir);
}
/* Game controller (PlayStation DualSense over Bluetooth, or any standard pad): ✕ = Amen, on to the next prayer
   (just like a swipe left), and once every prayer is said it presses the finish button. D-pad → also goes on; ○ (Circle) or D-pad ← goes back one.
   Works only while the prayers are open with nothing on top of them, and never while typing in a box.
   ✕ also closes an achievement card. The right stick (or holding the D-pad up or down) scrolls whatever is too long for the screen.
   Browsers only see a controller after its first button press. */
(() => {
  if (!navigator.getGamepads) return;
  const NEXT = [0, 15],
    BACK = [1, 14],
    WIN = 250,
    now = () => performance.now();
  const DEAD = 0.22,
    MAXV = 1500; // right stick: ignore small drift; full tilt scrolls about 1500 px a second
  let padAt = 0,
    keyAt = 0,
    raf = 0,
    last = 0,
    acc = 0;
  const prev = {};
  // Some phones also turn controller buttons into Enter or arrow keys; count one press once.
  addEventListener(
    'keydown',
    e => {
      if (!/^(Enter| |ArrowLeft|ArrowRight)$/.test(e.key)) return;
      if (now() - padAt < WIN) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      keyAt = now();
    },
    true
  );
  addEventListener(
    'click',
    e => {
      if (!e.isTrusted || e.detail !== 0) return;
      if (now() - padAt < WIN) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      keyAt = now();
    },
    true
  );
  const typing = () => {
    const a = document.activeElement;
    return !!a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable);
  };
  function act(dir) {
    if (document.hidden || typing()) return;
    const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2),
      top = el && el.closest('.overlay,.lock');
    if (!top) return;
    if (top.id !== 'prayOverlay') {
      if (dir > 0) {
        const ok = top.querySelector('#badgeOk,#achNewDone,#celebDone');
        if (ok) ok.click();
      }
      return;
    }
    padStep(dir);
  }
  function fire(dir) {
    padAt = now();
    try {
      act(dir);
    } catch (err) {}
    const a = document.activeElement;
    if (a && a.tagName === 'BUTTON') a.blur();
  }
  // What the right stick scrolls: the box under the middle of the screen that is too long to fit,
  // else the open sheet, else the page. Nothing while the PIN screen is up.
  const canScroll = n => {
    if (n.scrollHeight - n.clientHeight < 2) return false;
    const c = getComputedStyle(n),
      o = c.overflowY || c.overflow;
    return o === 'auto' || o === 'scroll';
  };
  function scroller() {
    const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2),
      top = el && el.closest('.overlay,.lock');
    if (top && top.classList.contains('lock')) return null;
    for (let n = el; n && n !== top && n !== document.body; n = n.parentElement) if (canScroll(n)) return n;
    if (top) {
      const s = top.querySelector('.sheet');
      return s && canScroll(s) ? s : null;
    }
    return document.scrollingElement || document.documentElement;
  }
  function stick(y, dt) {
    const m = Math.abs(y);
    if (m < DEAD || document.hidden) {
      acc = 0;
      return;
    }
    acc += (Math.sign(y) * Math.pow((m - DEAD) / (1 - DEAD), 2) * MAXV * dt) / 1000;
    const px = Math.trunc(acc);
    if (!px) return;
    acc -= px;
    const s = scroller();
    if (s) s.scrollTop += px;
  }
  function poll() {
    raf = 0;
    const pads = [...navigator.getGamepads()].filter(Boolean);
    if (!pads.length) return;
    const t = now(),
      dt = Math.min(50, last ? t - last : 16);
    last = t;
    let y = 0;
    for (const p of pads) {
      const was = prev[p.index],
        is = p.buttons.map(b => b.pressed);
      prev[p.index] = is;
      let ry = p.axes && p.axes.length > 3 ? p.axes[3] : 0;
      if (is[13]) ry = 0.85;
      else if (is[12]) ry = -0.85;
      if (Math.abs(ry) > Math.abs(y)) y = ry;
      if (!was || now() - keyAt < WIN) continue;
      const hit = list => list.some(i => is[i] && !was[i]);
      if (hit(NEXT)) fire(1);
      else if (hit(BACK)) fire(-1);
    }
    try {
      stick(y, dt);
    } catch (err) {}
    raf = requestAnimationFrame(poll);
  }
  addEventListener('gamepadconnected', e => {
    prev[e.gamepad.index] = e.gamepad.buttons.map(b => b.pressed);
    toast('Controller ready. Press ✕ for the next prayer');
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(poll);
    }
  });
  addEventListener('gamepaddisconnected', e => {
    delete prev[e.gamepad.index];
  });
  try {
    if ([...navigator.getGamepads()].some(Boolean)) raf = requestAnimationFrame(poll);
  } catch (err) {}
})();
