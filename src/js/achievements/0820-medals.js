/* Drawing the medals and the achievement pop-up */
/* medal icons, in the same style as the prayer icons */
const txt = (t, y, fs) => `<text class="m-txt" x="0" y="${y}" font-size="${fs}">${esc(t)}</text>`;
const starP = (x, y, s) => `<polygon class="m-ink" transform="translate(${x},${y}) scale(${s})" points="${STAR_PTS}"/>`;
const stoneP = (x, y, s) =>
  `<g transform="translate(${x},${y}) scale(${s})"><path class="m-ink" d="M-11,15 V-4 C-11,-12 -6,-16 0,-16 C6,-16 11,-12 11,-4 V15Z"/><path class="m-bg" d="M-1.8,-10 h3.6 v4.2 h4.2 v3.4 h-4.2 v9 h-3.6 v-9 h-4.2 v-3.4 h4.2z"/><rect class="m-leaf" x="-16" y="14" width="32" height="3.5" rx="1.5"/></g>`;
const candleP = (x, y, s, c) =>
  `<g transform="translate(${x},${y}) scale(${s})"><rect class="${c || 'm-ink'}" x="-5" y="-4" width="10" height="20" rx="1.5"/><path class="m-rose" d="M0,-17 C-4.5,-11 -4,-6.5 0,-6 C4,-6.5 4.5,-11 0,-17Z"/></g>`;
const heartP = (x, y, s, c) =>
  `<path class="${c || 'm-rose'}" transform="translate(${x},${y}) scale(${s})" d="${HEART}"/>`;
const MEDAL_ICON = {
  stone: b => (b.label ? stoneP(0, -5, 0.85) + txt(b.label, 22, b.label.length > 2 ? 9 : 11) : stoneP(0, 0, 1.1)),
  stones: b => stoneP(-10, 4, 0.6) + stoneP(10, 4, 0.6) + stoneP(0, -2, 0.75),
  candle: b => (b.label ? candleP(0, -5, 0.95) + txt(b.label, 22, b.label.length > 2 ? 9 : 11) : candleP(0, 2, 1.25)),
  candles: b =>
    candleP(-10, -2, 0.7) +
    candleP(0, -6, 0.8, 'm-ink') +
    candleP(10, -2, 0.7) +
    txt(b.label, 22, b.label.length > 2 ? 8.5 : 11),
  pin: b =>
    `<path class="m-ink" transform="translate(0,${b.label ? -4 : 0}) scale(${b.label ? 0.8 : 1})" d="M0,20 C0,20 -13,6 -13,-3 A13,13 0 0 1 13,-3 C13,6 0,20 0,20Z"/><circle class="m-bg" cx="0" cy="${b.label ? -6.4 : -3}" r="${b.label ? 4 : 5}"/>` +
    (b.label ? txt(b.label, 22, 11) : ''),
  camera: b =>
    `<g transform="translate(0,${b.label ? -4 : 0})"><rect class="m-ink" x="-16" y="-9" width="32" height="21" rx="4"/><path class="m-ink" d="M-7,-9 L-4,-14 H4 L7,-9Z"/><circle class="m-bg" cx="0" cy="1.5" r="7"/><circle class="m-ink" cx="0" cy="1.5" r="4"/></g>` +
    (b.label ? txt(b.label, 22, 10) : ''),
  heart: b => heartP(0, -1, 0.9) + stoneP(0, 2, 0.42),
  heartStar: b => heartP(0, 0, 0.9) + starP(0, -1, 1.1),
  dove: b => `<g transform="scale(.85)">${DOVE.replace(/hp-i/g, 'm-rose').replace(/hp-o/g, 'm-ink')}</g>`,
  star: b => starP(0, -3, 1.6) + candleP(-14, 8, 0.45) + candleP(14, 8, 0.45),
  lily: b =>
    `<g transform="scale(.85)">${DEC_ICON.cl.replace(/hp-c/g, 'm-inks').replace(/hp-i/g, 'm-leaf').replace(/hp-o/g, 'm-ink')}</g>`,
  rip: b => txt('R.I.P.', 5, 13),
  starOne: b => starP(0, 0, 2.3),
  stars3: b => starP(0, -7, 1.3) + starP(-9, 8, 1.1) + starP(9, 8, 1.1),
};
function medalSvg(b, on) {
  return `<svg class="medal${on ? '' : ' locked'}" viewBox="-36 -36 72 72" aria-hidden="true"><circle class="m-bg" r="32"/><circle class="m-ring" r="26.5"/>${MEDAL_ICON[b.icon](b)}${on ? '' : `<g transform="translate(22,22)"><circle r="9" style="fill:var(--paper)"/><rect class="m-lock" x="-4.5" y="-1" width="9" height="7" rx="1.2"/><path class="m-lock-s" style="stroke-width:1.6" d="M-2.6,-1 v-2.2 a2.6,2.6 0 0 1 5.2,0 v2.2"/></g>`}</svg>`;
}
function drawBadges() {
  const got = BADGES.filter(b => state.badges[b.id]).length;
  $('badgeCount').textContent = `${got} of ${BADGES.length} earned`;
  $('badges').innerHTML = BADGES.map(b => {
    const d = state.badges[b.id];
    return `<button class="badge${d ? '' : ' locked'}" data-b="${b.id}" aria-label="${esc(b.name)}: ${d ? `earned ${fmtDate(d)}` : `locked. ${esc(b.hint)}`}">${medalSvg(b, !!d)}<span class="b-name">${esc(b.name)}</span><span class="b-sub">${d ? `Earned ${fmtShort(d)}${new Date(d).getFullYear() !== new Date().getFullYear() ? ', ' + new Date(d).getFullYear() : ''}` : esc(b.hint)}</span></button>`;
  }).join('');
}
$('badges').addEventListener('click', e => {
  const el = e.target.closest('[data-b]');
  if (!el) return;
  const b = BADGES.find(x => x.id === el.dataset.b);
  showBadges([b], false);
});
let badgeQueue = [];
function showBadges(list, fresh) {
  badgeQueue = list.map(b => ({ b, fresh }));
  nextBadge();
}
function nextBadge() {
  const it = badgeQueue.shift();
  if (!it) {
    hide('badgeOverlay');
    return;
  }
  const { b, fresh } = it,
    d = state.badges[b.id];
  $('badgeEyebrow').textContent = fresh ? 'Achievement unlocked' : d ? 'Achievement' : 'Not yet earned';
  $('badgeBig').innerHTML = medalSvg(b, !!d);
  $('badgeTitle').textContent = b.name;
  $('badgeText').textContent = d ? `${b.hint}. Earned ${fmtDate(d)}.` : `${b.hint}.`;
  $('badgeOk').textContent = fresh ? 'Thanks be to God' : 'Close';
  show('badgeOverlay');
  if (fresh) celebrate();
}
$('badgeOk').onclick = () => nextBadge();
