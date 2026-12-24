/* Reading typed coordinates (decimal or degrees-minutes-seconds) and writing them */
/* coordinates typed in: decimal degrees, degrees-minutes-seconds, or degrees + decimal minutes, with N/S/E/W or +/- */
function parseCoords(str) {
  const t = String(str || '')
    .toUpperCase()
    .replace(/[′’‘´`]/g, "'")
    .replace(/[″”“]/g, '"')
    .replace(/(\d),(\d)/g, '$1.$2');
  const toks = [...t.matchAll(/([NSEW])|(-?\d+(?:\.\d+)?)/g)].map(m => (m[1] ? { h: m[1] } : { n: m[2] }));
  if (!toks.length) return null;
  const groups = [];
  let g = { nums: [], h: null };
  const prefix = !!toks[0].h;
  for (const k of toks) {
    if (k.h) {
      if (prefix) {
        if (g.nums.length || g.h) groups.push(g);
        g = { nums: [], h: k.h };
      } else {
        g.h = k.h;
        groups.push(g);
        g = { nums: [], h: null };
      }
    } else g.nums.push(k.n);
  }
  if (g.nums.length || g.h) groups.push(g);
  let gs = groups.filter(x => x.nums.length);
  if (gs.length === 1 && !gs[0].h) {
    const a = gs[0].nums;
    if (a.length % 2 || a.length > 6) return null;
    gs = [{ nums: a.slice(0, a.length / 2) }, { nums: a.slice(a.length / 2) }];
  }
  if (gs.length !== 2) return null;
  const val = x => {
    if (x.nums.length > 3) return NaN;
    const [d, m = '0', sec = '0'] = x.nums;
    const D = Math.abs(+d),
      M = +m,
      S = +sec;
    if (
      M < 0 ||
      M >= 60 ||
      S < 0 ||
      S >= 60 ||
      (x.nums.length > 1 && D !== Math.floor(D)) ||
      (x.nums.length > 2 && M !== Math.floor(M))
    )
      return NaN;
    let v = D + M / 60 + S / 3600;
    if (d.startsWith('-') || x.h === 'S' || x.h === 'W') v = -v;
    return v;
  };
  let [a, b] = gs;
  if (a.h === 'E' || a.h === 'W' || b.h === 'N' || b.h === 'S') [a, b] = [b, a];
  const lat = val(a),
    lng = val(b);
  if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { lat: +lat.toFixed(7), lng: +lng.toFixed(7) };
}
function fmtDMS(lat, lng) {
  const one = (v, p, n) => {
    const a = Math.abs(v);
    let d = Math.floor(a),
      m = Math.floor((a - d) * 60),
      s = Math.round(((a - d) * 60 - m) * 600) / 10;
    if (s >= 60) {
      s = 0;
      m++;
    }
    if (m >= 60) {
      m = 0;
      d++;
    }
    return `${d}°${m}′${s.toFixed(1)}″${v < 0 ? n : p}`;
  };
  return `${one(lat, 'N', 'S')} ${one(lng, 'E', 'W')}`;
}
const fmtDec = (lat, lng) => `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
