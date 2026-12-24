/* Day keys, date formats, Easter, and saving to the phone */
/* ---------- dates: a day runs midnight to midnight on this phone's clock ---------- */
const pad = n => String(n).padStart(2, '0');
const dk = d => {
  const x = new Date(d);
  return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate());
};
const fromDk = k => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (k, n) => {
  const d = fromDk(k);
  d.setDate(d.getDate() + n);
  return dk(d);
};
const todayK = () => dk(new Date());
const daysBetween = (a, b) => Math.round((fromDk(b) - fromDk(a)) / 86400000);
const fmtDate = iso =>
  new Date(iso).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
const fmtLong = d => new Date(d).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
const fmtShort = iso => new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const fmtTime = iso => new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
const fmtYMD = k =>
  k ? fromDk(k).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) : '';
const num = n => n.toLocaleString();
function easterDate(y) {
  const a = y % 19,
    b = Math.floor(y / 100),
    c = y % 100,
    d = Math.floor(b / 4),
    e = b % 4,
    f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4),
    k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7,
    m = Math.floor((a + 11 * h + 22 * l) / 451),
    mo = Math.floor((h + l - 7 * m + 114) / 31),
    da = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, mo - 1, da);
}
function ago(k) {
  const n = daysBetween(k, todayK());
  if (n <= 0) return 'today';
  if (n === 1) return 'yesterday';
  if (n < 14) return `${n} days ago`;
  if (n < 60) return `${Math.round(n / 7)} weeks ago`;
  if (n < 730) return `${Math.round(n / 30.4)} months ago`;
  return `${Math.round(n / 365.25)} years ago`;
}
const yearOf = k => (k ? k.slice(0, 4) : '');

function save() {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch (e) {
    toast('This phone’s storage is full');
  }
}
