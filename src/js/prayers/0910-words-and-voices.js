/* Filling in the person's name and him/her; V. and R. in bold; settings */
/* words for the person prayed for */
function words() {
  const l = prayCtx.id ? lovedById(prayCtx.id) : null;
  if (!l)
    return {
      him: 'them',
      he: 'they',
      his: 'their',
      servant: 'servants',
      name: '',
      ei: 'eis',
      famuli: '',
      rq: 'Requiescant',
      one: false,
    };
  const f = l.sex === 'f';
  return {
    him: f ? 'her' : 'him',
    he: f ? 'she' : 'he',
    his: f ? 'her' : 'his',
    servant: f ? 'handmaid' : 'servant',
    name: l.name,
    ei: 'ei',
    famuli: f ? 'famulae tuae' : 'famuli tui',
    rq: 'Requiescat',
    one: true,
    l,
  };
}
function fill(t) {
  const w = words();
  return String(t).replace(/\{(\w+)\}/g, (m, k) => (k in w ? w[k] : m));
}
/* V. | R.: which parts each voice says, shown in bold. V. lines are the leader's, R. lines everyone's. */
const ROLE_SPLIT = { ourFather: ['Give us', 'Panem nostrum'], hailMary: ['Holy Mary', 'Sancta Maria'] };
function rh(key, text) {
  const t = fill(text);
  if (/^V\./.test(t)) {
    const i = t.indexOf(' R.');
    return i > 0
      ? `<span class="ld">${esc(t.slice(0, i))}</span> <span class="al">${esc(t.slice(i + 1))}</span>`
      : `<span class="ld">${esc(t)}</span>`;
  }
  if (/^R\./.test(t)) return `<span class="al">${esc(t)}</span>`;
  for (const m of ROLE_SPLIT[key] || []) {
    const i = t.indexOf(m);
    if (i > 0)
      return `<span class="ld">${esc(t.slice(0, i).trimEnd())}</span> <span class="al">${esc(t.slice(i))}</span>`;
  }
  if (key === 'leader') return `<span class="ld">${esc(t)}</span>`;
  return `<span class="tg">${esc(t)}</span>`;
}
function paraR(key, arr) {
  return (Array.isArray(arr) ? arr : [arr]).map(t => `<p>${rh(key, t)}</p>`).join('');
}
let role = '';
try {
  const v = localStorage.getItem(LS_KEY + '-role');
  role = v === 'leader' || v === 'all' ? v : '';
} catch (e) {}
function applyRole() {
  const b = $('prayBody');
  b.classList.toggle('role-leader', role === 'leader');
  b.classList.toggle('role-all', role === 'all');
  $('roleBtn')
    .querySelectorAll('button')
    .forEach(x => x.setAttribute('aria-pressed', x.dataset.r === role));
}
function setRole(r) {
  role = role === r ? '' : r;
  try {
    localStorage.setItem(LS_KEY + '-role', role);
  } catch (e) {}
  applyRole();
  toast(
    role === 'leader'
      ? T('V. (leader’s) parts in bold', 'Partes V. in litteris crassis')
      : role === 'all'
        ? T('R. (everyone’s) parts in bold', 'Partes R. in litteris crassis')
        : T('V. | R. off', 'V. | R. exstinctum')
  );
}
let bible = 'dr';
try {
  bible = localStorage.getItem(LS_KEY + '-bible') === 'web' ? 'web' : 'dr';
} catch (e) {}
const BK = () => (lang === 'la' ? 'la' : bible);
function applyBible() {
  const bb = $('bibleBtn');
  bb.hidden = lang === 'la';
  $('bibleNote').textContent = lang === 'la' ? 'Latin always uses the Vulgate' : 'Douay-Rheims or World English Bible';
  bb.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.b === bible));
}
function setPop(open) {
  $('settingsPop').hidden = !open;
  $('settingsBtn').setAttribute('aria-expanded', open);
}
$('settingsBtn').addEventListener('click', e => {
  e.stopPropagation();
  setPop($('settingsPop').hidden);
});
document.addEventListener('click', e => {
  if (!$('settingsPop').hidden && !e.target.closest('#settingsPop,#settingsBtn')) setPop(false);
});
