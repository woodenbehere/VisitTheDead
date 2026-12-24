/* Tapping icons; keeping the next prayer at the top */
$('prayBody').addEventListener('click', e => {
  const b = e.target.closest('.hm-rose');
  if (!b) return;
  e.preventDefault();
  const row = b.closest('.hm-row'),
    c = hmCounts()[row.dataset.key] || 0,
    i = +b.dataset.i;
  setBeads(row, i === c - 1 ? c - 1 : Math.min(seqFor(row.dataset.key).length, c + 1)); // tap the newest icon to take it back; any other icon adds the next one
});
function setBeads(row, nc) {
  const key = row.dataset.key,
    counts = hmCounts(),
    c = counts[key] || 0,
    N = seqFor(key).length,
    n = +key.slice(-1);
  const was = [...$('prayBody').querySelectorAll('.next-slot')].find(sl => sl.innerHTML),
    wasSec = was && was.closest('#prayBody > details');
  counts[key] = nc;
  hmSave();
  row.innerHTML = hmRowInner(key);
  applySecDone();
  updateNext();
  row.setAttribute('aria-label', `${T('Prayers said', 'Orationes dictae')}: ${nc} / ${N}`);
  if (nc === N && nc > c) {
    [...row.children].forEach((r, j) => {
      r.classList.add('pop');
      r.querySelector('svg').style.animationDelay = j * 40 + 'ms';
    });
    toast(
      isComplete(key.slice(0, -1))
        ? T('All the prayers are said. Mark where you prayed below.', 'Omnes preces dictae sunt.')
        : T(`${SECTIONS[n - 1][0]} complete`, `${SECTIONS[n - 1][1]}: completum`)
    );
  } else if (nc > c) {
    row.children[nc - 1].classList.add('pop');
  }
  checkDone();
  alignNext(key, nc === N && nc > c, wasSec);
}
/* keep the prayer you're on at the top of the sheet; a finished row closes its section and opens the next */
let viaSwipe = false;
function alignNext(fromKey, finished, wasSec) {
  const body = $('prayBody'),
    sh = $('prayOverlay').querySelector('.sheet'),
    slot = [...body.querySelectorAll('.next-slot')].find(sl => sl.innerHTML);
  if (!slot) return;
  const secOf = el => el && el.closest('#prayBody > details'),
    from = body.querySelector(`.hm-row[data-key="${fromKey}"]`),
    fromSec = wasSec || secOf(from),
    toSec = secOf(slot);
  const go = () => {
    if (!toSec) return;
    const top = Math.max(
      0,
      sh.scrollTop +
        toSec.getBoundingClientRect().top -
        sh.getBoundingClientRect().top -
        sh.querySelector('.sheet-head').offsetHeight -
        4
    );
    const sp = $('praySpacer');
    for (let k = 0; k < 3; k++) {
      const room = sh.scrollHeight - sp.offsetHeight - sh.clientHeight;
      sp.style.height = Math.max(0, top - room) + 'px';
    }
    sh.scrollTo({ top, behavior: 'smooth' });
  };
  if (toSec && (toSec !== fromSec || !toSec.open)) {
    setTimeout(
      () => {
        if (fromSec && fromSec !== toSec) fromSec.open = false;
        toSec.open = true;
        go();
      },
      finished ? 450 : 0
    );
    return;
  }
  const r = slot.getBoundingClientRect(),
    sr = sh.getBoundingClientRect(),
    head = sh.querySelector('.sheet-head').offsetHeight;
  if (viaSwipe || r.top < sr.top + head || r.bottom > sr.bottom) go();
}
