/* The Today card: who to pray for, anniversaries, Mark a visit */
/* ---------- today card ---------- */
function drawToday(st) {
  const now = new Date(),
    t = todayK(),
    list = st.m[t] || [],
    sea = season(now),
    ann = anniversaries(t);
  // the next anniversaries of death within two weeks
  const soon = state.loved
    .filter(l => l.died)
    .map(l => {
      const y = now.getFullYear();
      let k = `${y}-${l.died.slice(5)}`;
      if (k < t) k = `${y + 1}-${l.died.slice(5)}`;
      return { l, n: daysBetween(t, k) };
    })
    .filter(x => x.n > 0 && x.n <= 14)
    .sort((a, b) => a.n - b.n);
  let title = 'Pray for the Faithful Departed',
    why = 'Eternal rest grant unto them, O Lord, and let perpetual light shine upon them.';
  if (ann.length) {
    title = `Remembering ${ann.map(l => firstName(l)).join(' and ')}`;
    why = ann.map(l => `${esc(l.name)} died on this day${l.died ? ` in ${yearOf(l.died)}` : ''}`).join(' · ');
  } else if (sea) {
    title = sea.title;
    why = sea.why;
  }
  const cand = list.length
    ? list.map(() => icoSvg(CANDLE, 'on')).join('')
    : `<span class="empty">${icoSvg(CANDLE)}</span>`;
  const vis = list.filter(r => r.kind === 'visit').length,
    pr = list.length - vis;
  const cnt = !list.length
    ? 'No visit or prayer yet today'
    : [
        vis ? `${vis} ${vis === 1 ? 'visit' : 'visits'}` : '',
        pr ? `${pr} ${pr === 1 ? 'prayer' : 'prayers'} from home` : '',
      ]
        .filter(Boolean)
        .join(' · ') + ' today';
  const hasRefl = !!(state.reflections[t] && state.reflections[t].text);
  const picks = [{ id: '', name: 'All Souls', icon: ALL_ICON }].concat(
    sortedLoved().map(l => ({ id: l.id, name: firstName(l), full: l.name, icon: GRAVE_ICON }))
  );
  $('todayCard').innerHTML = `<span class="label">Today · ${esc(fmtLong(now))}</span>
    <p class="today-set">${esc(title)}</p><p class="today-why">${why}</p>
    ${
      soon.length
        ? `<p class="meta" style="margin:0">Coming up: ${soon
            .slice(0, 3)
            .map(x => `${esc(firstName(x.l))}’s anniversary ${x.n === 1 ? 'tomorrow' : `in ${x.n} days`}`)
            .join(' · ')}</p>`
        : ''
    }
    <div class="today-count"><span class="roses">${cand}</span><span class="count-text">${cnt}</span></div>
    <div class="label">Pray for…</div>
    <div class="set-picks lov" role="group" aria-label="Choose whom to pray for">${picks
      .map(p => {
        const mine = list.filter(r => (p.id ? r.ids.includes(p.id) : !r.ids.length)),
          v = mine.some(r => r.kind === 'visit'),
          an = p.id && ann.some(l => l.id === p.id);
        const stt = v ? '✓ Visited' : mine.length ? '✓ Prayed' : an ? 'Anniversary' : '&nbsp;';
        return `<button class="set-pick${v ? ' visited' : mine.length ? ' prayed' : ''}${an ? ' anniv' : ''}" data-id="${p.id}" aria-label="Pray for ${esc(p.full || 'all the faithful departed')}${v ? ', visited today' : mine.length ? ', prayed for today' : ''}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${p.icon}</svg><span class="sp-name">${esc(p.name)}</span><span class="sp-state">${stt}</span></button>`;
      })
      .join('')}</div>
    <div class="actions"><button class="btn primary" id="prayBtn">Pray for the Dead</button><button class="btn gold" id="markBtn">Mark a visit</button></div>
    <div class="link-row">${list.length ? `<button class="link-btn" id="unmarkBtn" style="color:var(--rose)">Unmark today’s last</button>` : ''}<button class="link-btn" id="todayReflBtn">${hasRefl ? 'View today’s reflection' : 'Write a reflection'}</button><button class="link-btn" id="todayDayBtn">See today</button></div>`;
  $('prayBtn').onclick = () => openPrayers({ id: ann.length === 1 ? ann[0].id : null });
  $('todayCard')
    .querySelectorAll('.set-pick')
    .forEach(b => (b.onclick = () => openPrayers({ id: b.dataset.id || null })));
  $('markBtn').onclick = () => openMark(t, ann.length === 1 ? ann[0].id : null);
  if ($('unmarkBtn'))
    $('unmarkBtn').onclick = () => {
      const last = list[list.length - 1];
      confirmBox(
        'Unmark it?',
        `This removes the ${last.kind === 'visit' ? 'visit' : 'prayer'} at ${fmtTime(last.at)}${last.ids.length ? ` for ${whoText(last)}` : ''}${(last.photos || []).length ? ', with its photos' : ''}.`,
        'Unmark',
        () => {
          removeVisit(last.id);
          toast('Unmarked');
        }
      );
    };
  $('todayReflBtn').onclick = () => openRefl({ k: t });
  $('todayDayBtn').onclick = () => openCalDay(t);
  const n = $('indulNote');
  const m = now.getMonth() + 1,
    d = now.getDate();
  n.hidden = !((m === 10 && d >= 25) || (m === 11 && d <= 8));
  n.innerHTML = INDUL_TEXT;
}
function whoText(r) {
  const names = r.ids
    .map(id => lovedById(id))
    .filter(Boolean)
    .map(l => l.name);
  return names.length ? names.join(', ') : 'all the faithful departed';
}
