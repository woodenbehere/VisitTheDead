/* Opening the prayers and picking up where you left off */
function redrawKeepingPlace() {
  const sh = $('prayOverlay').querySelector('.sheet'),
    y = sh.scrollTop,
    open = [...$('prayBody').querySelectorAll('details')].map(d => d.open);
  drawPrayers();
  [...$('prayBody').querySelectorAll('details')].forEach((d, i) => {
    if (i < open.length) d.open = open[i];
  });
  sh.scrollTop = y;
}
function openPrayers(ctx) {
  prayCtx = { id: ctx.id && lovedById(ctx.id) ? ctx.id : null };
  show('prayOverlay');
  drawPrayers();
  $('prayOverlay').querySelector('.sheet').scrollTop = 0;
  resumePlace();
}
/* Pick up where I left off: reopening the prayers (after ×, leaving the app, or closing it) goes straight back to the next prayer.
   Progress is saved on every tap and swipe (hmSave) and resets each day (hmCounts). */
function resumePlace() {
  const base = rowBase(),
    c = hmCounts();
  if (hmState.rec[base]) return; // already finished today: stay at the top
  let any = false;
  for (let k = 1; k <= 4; k++) if (c[base + k]) any = true;
  if (!any) return; // not started today: top, all collapsed
  const body = $('prayBody'),
    slot = [...body.querySelectorAll('.next-slot')].find(sl => sl.innerHTML);
  let target;
  if (slot) {
    const sec = slot.closest('#prayBody > details');
    if (!sec) return;
    sec.open = true;
    target = slot.closest('li') || sec;
  } else target = $('doneBox'); // every prayer said: go to Finish
  if (!target) return;
  requestAnimationFrame(() => {
    const sh = $('prayOverlay').querySelector('.sheet'),
      sp = $('praySpacer'),
      head = sh.querySelector('.sheet-head').offsetHeight;
    const top = Math.max(
      0,
      sh.scrollTop + target.getBoundingClientRect().top - sh.getBoundingClientRect().top - head - 4
    );
    for (let k = 0; k < 3; k++) {
      const room = sh.scrollHeight - sp.offsetHeight - sh.clientHeight;
      sp.style.height = Math.max(0, top - room) + 'px';
    }
    sh.scrollTop = top;
  });
}
$('prayClose').onclick = () => {
  setPop(false);
  hide('prayOverlay');
};
