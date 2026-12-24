/* The optional PIN lock, clear history and Forgot PIN */
/* ---------- PIN lock (optional) ---------- */
let pinRec = null;
try {
  pinRec = JSON.parse(localStorage.getItem(PIN_KEY) || 'null');
} catch (e) {}
function h53(str) {
  let h1 = 0xdeadbeef,
    h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
const hashPin = (pin, salt) => h53(salt + ':' + pin + ':requiem');
let lockMode = 'enter',
  entry = '',
  firstPin = '',
  fails = 0;
const wrapEl = document.querySelector('.wrap');
function setLockText(title, msg, err) {
  $('lockTitle').textContent = title;
  $('lockMsg').textContent = msg || '';
  $('lockMsg').classList.toggle('err', !!err);
}
function drawDots() {
  [...$('pinDots').children].forEach((d, i) => d.classList.toggle('on', i < entry.length));
}
function lock(mode) {
  lockMode = mode || (pinRec ? 'enter' : 'create');
  entry = '';
  drawDots();
  if (!$('findOverlay').hidden) closeFind();
  stopPinWatch();
  document.querySelectorAll('.overlay').forEach(o => (o.hidden = true));
  document.documentElement.classList.remove('no-pin');
  document.body.classList.add('locked');
  wrapEl.inert = true;
  $('lockScreen').hidden = false;
  $('lockCancel').style.visibility =
    lockMode === 'change' || lockMode === 'clear' || (!REQUIRE_PIN && lockMode === 'create') ? 'visible' : 'hidden';
  $('forgotBtn').hidden = lockMode !== 'enter';
  if (lockMode === 'enter') setLockText('Enter your PIN', '');
  else if (lockMode === 'change') setLockText('Enter your current PIN', '');
  else if (lockMode === 'clear')
    setLockText(
      'Clear all history?',
      'Enter your PIN to permanently delete every loved one, pin, photo, visit, reflection and achievement.',
      true
    );
  else setLockText('Create a 4-digit PIN', 'You’ll enter it each time you open this page.');
}
function unlock() {
  document.body.classList.remove('locked');
  wrapEl.inert = false;
  $('lockScreen').hidden = true;
  entry = '';
  fails = 0;
  $('changePinBtn').textContent = pinRec ? 'Change PIN' : 'Set a PIN';
  checkHashImport();
}
function bad(msg) {
  const d = $('pinDots');
  d.classList.remove('shake');
  void d.offsetWidth;
  d.classList.add('shake');
  entry = '';
  drawDots();
  $('lockMsg').textContent = msg;
  $('lockMsg').classList.add('err');
}
async function clearAll() {
  state = blankState();
  state.updatedAt = Date.now();
  calMonth = null;
  hmState = { day: '', c: {}, rec: {} };
  hmSave();
  try {
    await PH.clear();
  } catch (e) {}
  if (mainMap) mainMap._fitted = 0;
  save();
  render();
}
function submitPin() {
  if (lockMode === 'clear') {
    if (pinRec && hashPin(entry, pinRec.salt) === pinRec.hash) {
      clearAll();
      unlock();
      toast('History cleared');
    } else bad('Incorrect PIN. Nothing was deleted.');
    return;
  }
  if (lockMode === 'enter' || lockMode === 'change') {
    if (pinRec && hashPin(entry, pinRec.salt) === pinRec.hash) {
      if (lockMode === 'change') {
        lockMode = 'create';
        entry = '';
        drawDots();
        $('lockCancel').style.visibility = 'visible';
        setLockText('Choose a new PIN', '');
      } else unlock();
    } else {
      fails++;
      bad(fails >= 3 ? 'Incorrect PIN. Take your time.' : 'Incorrect PIN');
    }
  } else if (lockMode === 'create') {
    firstPin = entry;
    lockMode = 'confirm';
    entry = '';
    drawDots();
    setLockText('Confirm your PIN', 'Enter the same 4 digits again.');
  } else if (lockMode === 'confirm') {
    if (entry === firstPin) {
      const salt = Math.random().toString(36).slice(2, 10);
      pinRec = { salt, hash: hashPin(entry, salt) };
      try {
        localStorage.setItem(PIN_KEY, JSON.stringify(pinRec));
      } catch (e) {}
      unlock();
      toast('PIN saved');
    } else {
      lockMode = 'create';
      bad('Those didn’t match. Choose a PIN again.');
      $('lockTitle').textContent = 'Create a 4-digit PIN';
    }
  }
}
function press(k) {
  if (k === 'del') {
    entry = entry.slice(0, -1);
    drawDots();
    return;
  }
  if (entry.length >= 4) return;
  entry += k;
  drawDots();
  if (entry.length === 4) setTimeout(submitPin, 140);
}
$('keypad').addEventListener('click', e => {
  const b = e.target.closest('[data-k]');
  if (b) press(b.dataset.k);
});
document.addEventListener(
  'keydown',
  e => {
    if ($('lockScreen').hidden) return;
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      press(e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      press('del');
    }
  },
  true
);
$('lockCancel').onclick = () => unlock();
$('lockNowBtn').onclick = () => {
  if (!pinRec && !REQUIRE_PIN) {
    toast('Set a PIN first to lock the page');
    lock('create');
    return;
  }
  lock();
};
$('clearHistBtn').onclick = () => {
  const empty = !state.visits.length && !state.loved.length && !Object.keys(state.reflections).length;
  if (empty) {
    toast('There’s no history to clear');
    return;
  }
  if (pinRec) {
    lock('clear');
    return;
  }
  confirmBox(
    'Clear all history?',
    'This permanently deletes every loved one, pin, photo, visit, reflection and achievement on this phone.',
    'Clear history',
    () => {
      clearAll();
      toast('History cleared');
    }
  );
};
$('changePinBtn').onclick = () => lock(pinRec ? 'change' : 'create');
function forgotPin() {
  const f = $('lockFoot');
  f.innerHTML = `<span class="meta" style="flex-basis:100%">A forgotten PIN can’t be recovered. You can erase everything on this page and start fresh, then restore a backup if you have one.</span>
    <button class="link-btn" id="eraseNo">Keep trying</button><button class="link-btn" id="eraseYes" style="color:var(--rose)">Erase and start over</button>`;
  f.style.flexWrap = 'wrap';
  $('eraseNo').onclick = resetFoot;
  $('eraseYes').onclick = () => {
    try {
      localStorage.removeItem(PIN_KEY);
      localStorage.removeItem(LS_KEY);
      localStorage.removeItem(LS_KEY + '-rows');
    } catch (e) {}
    pinRec = null;
    clearAll();
    resetFoot();
    lock('create');
  };
}
function resetFoot() {
  const f = $('lockFoot');
  f.innerHTML = `<button class="link-btn" id="forgotBtn">Forgot PIN?</button>`;
  f.style.flexWrap = '';
  bindForgot();
}
function bindForgot() {
  $('forgotBtn').onclick = forgotPin;
  $('forgotBtn').hidden = lockMode !== 'enter';
}
bindForgot();
