/* The month calendar and the day pop-up */
/* ---------- calendar ---------- */
let calMonth = null;
// The first day of the week, from the phone's language and region (0 = Sunday, 1 = Monday); Sunday if the browser can't say.
const WEEK_START = (() => {
  try {
    const loc = new Intl.Locale(navigator.language || 'en-US'),
      wi = loc.getWeekInfo ? loc.getWeekInfo() : loc.weekInfo;
    return wi && wi.firstDay ? wi.firstDay % 7 : 0;
  } catch (e) {
    return 0;
  }
})();
function drawCal(st) {
  const now = new Date();
  if (!calMonth) calMonth = { y: now.getFullYear(), m: now.getMonth() };
  const { y, m } = calMonth,
    days = new Date(y, m + 1, 0).getDate(),
    lead = (new Date(y, m, 1).getDay() - WEEK_START + 7) % 7,
    t = todayK();
  const first = st.days[0] ? fromDk(st.days[0]) : now,
    minM = Math.min(first.getFullYear() * 12 + first.getMonth(), now.getFullYear() * 12 + now.getMonth() - 12);
  const idx = y * 12 + m,
    maxM = now.getFullYear() * 12 + now.getMonth();
  const title = new Date(y, m, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  // weekday letters in the phone's language, starting on WEEK_START (January 4, 1970 was a Sunday)
  let cells = [0, 1, 2, 3, 4, 5, 6]
    .map(i => new Date(1970, 0, 4 + ((i + WEEK_START) % 7)).toLocaleDateString(undefined, { weekday: 'narrow' }))
    .map(w => `<div class="cal-wd" aria-hidden="true">${w}</div>`)
    .join('');
  for (let i = 0; i < lead; i++) cells += `<div></div>`;
  let vdays = 0;
  for (let d = 1; d <= days; d++) {
    const k = `${y}-${pad(m + 1)}-${pad(d)}`,
      l = st.m[k] || [],
      v = l.some(r => r.kind === 'visit'),
      fut = k > t,
      refl = state.reflections[k] && state.reflections[k].text,
      an = anniversaries(k);
    if (v) vdays++;
    const cls = ['cal-d', v ? 'p2' : l.length ? 'p1' : '', k === t ? 'today' : '', fut ? 'future' : ''].join(' ');
    const lbl =
      fromDk(k).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) +
      (v ? ', grave visit' : l.length ? ', prayed from home' : '') +
      (an.length ? `, anniversary of ${an.map(a => a.name).join(' and ')}` : '') +
      (refl ? ', has a reflection' : '');
    cells += `<button class="${cls}" data-k="${k}" ${fut ? 'disabled' : ''} aria-label="${esc(lbl)}">${d}${refl ? starSvg('st') : ''}${an.length ? `<i class="an"></i>` : ''}</button>`;
  }
  $('calCard').innerHTML =
    `<div class="cal-head"><button class="cal-nav" id="calPrev" aria-label="Previous month" ${idx <= minM ? 'disabled' : ''}>‹</button><h2>${esc(title)}</h2><button class="cal-nav" id="calNext" aria-label="Next month" ${idx >= maxM ? 'disabled' : ''}>›</button></div>
    <div class="cal-grid">${cells}</div>
    <div class="cal-legend"><span><i style="background:var(--rose)"></i>Visit</span><span><i style="background:var(--rose-soft)"></i>Prayed from home</span><span><i style="background:var(--gold);width:6px;height:6px"></i>Anniversary</span><span><svg width="12" height="12" viewBox="-8 -8 16 16" aria-hidden="true" style="vertical-align:-1px;margin-right:4px"><polygon class="refl-star" points="${STAR_PTS}"/></svg>Reflection</span><span style="margin-left:auto">${vdays} ${vdays === 1 ? 'visit day' : 'visit days'}</span></div>`;
  $('calPrev').onclick = () => {
    const i = idx - 1;
    calMonth = { y: Math.floor(i / 12), m: i % 12 };
    drawCal(stats());
  };
  $('calNext').onclick = () => {
    const i = idx + 1;
    calMonth = { y: Math.floor(i / 12), m: i % 12 };
    drawCal(stats());
  };
}
$('calCard').addEventListener('click', e => {
  const b = e.target.closest('.cal-d');
  if (b && !b.disabled) openCalDay(b.dataset.k);
});
let calDayK = null;
function openCalDay(k) {
  calDayK = k;
  drawCalDay();
  show('calDayOverlay');
}
function drawCalDay() {
  const k = calDayK,
    list = byDay()[k] || [],
    t = todayK(),
    an = anniversaries(k);
  $('calDayTitle').textContent = k === t ? `Today, ${fmtShort(fromDk(k))}` : fmtLong(fromDk(k));
  $('calDayMeta').textContent =
    (an.length ? `Anniversary of ${an.map(a => a.name).join(' and ')}. ` : '') +
    (list.length ? '' : k === t ? 'Nothing marked yet today.' : 'Nothing was marked this day.');
  $('calDayList').innerHTML = list
    .map(
      r => `<li><div style="min-width:0"><div class="r-main">${r.kind === 'visit' ? 'Visited' : 'Prayed for'} ${esc(whoText(r))}</div><div class="r-sub">${fmtTime(r.at)} · ${r.kind === 'visit' ? 'at the grave' : 'from home'}${r.src === 'app' ? ' · prayers said here' : ''}${r.lang === 'la' ? ' · in Latin' : ''}${(r.photos || []).length ? ` · ${r.photos.length} ${r.photos.length === 1 ? 'photo' : 'photos'}` : ''}</div>
    <div class="j-actions"><button class="link-btn" data-mem="${r.id}">Edit${(r.photos || []).length ? ` · ${r.photos.length} ${r.photos.length === 1 ? 'photo' : 'photos'}` : ''}</button><button class="link-btn" data-rid="${r.id}" style="color:var(--rose)">Unmark</button></div></div></li>`
    )
    .join('');
  $('calDayList').hidden = !list.length;
  const r = state.reflections[k];
  $('calDayRefl').hidden = !(r && r.text);
  if (r && r.text) $('calDayReflText').textContent = r.text;
  $('calDayReflBtn').textContent = r && r.text ? 'View or edit reflection' : 'Add reflection';
  $('calDayAdd').textContent = k === t ? 'Mark a visit today' : 'Mark a visit this day';
}
$('calDayList').addEventListener('click', e => {
  const mb = e.target.closest('[data-mem]');
  if (mb) {
    hide('calDayOverlay');
    openMem(mb.dataset.mem, 'calDayOverlay');
    return;
  }
  const b = e.target.closest('[data-rid]');
  if (!b) return;
  const r = state.visits.find(x => x.id === b.dataset.rid);
  if (!r) return;
  hide('calDayOverlay');
  confirmBox(
    'Unmark this?',
    `${r.kind === 'visit' ? 'Visit' : 'Prayer'} for ${whoText(r)}, ${fmtDate(r.at)} at ${fmtTime(r.at)}.${(r.photos || []).length ? ' Its photos will be deleted too.' : ''}`,
    'Unmark',
    async () => {
      await removeVisit(r.id);
      toast('Unmarked');
      drawCalDay();
      show('calDayOverlay');
    },
    () => show('calDayOverlay')
  );
});
$('calDayClose').onclick = () => hide('calDayOverlay');
$('calDayReflBtn').onclick = () => {
  hide('calDayOverlay');
  openRefl({ k: calDayK, back: 'calDayOverlay' });
};
$('calDayAdd').onclick = () => {
  hide('calDayOverlay');
  openMark(calDayK, null);
};
