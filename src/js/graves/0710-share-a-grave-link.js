/* Sharing one grave by link, and adding a grave from a link */
/* share a grave with family: a message with the exact spot, and a link that adds it to their Visit the Dead */
function b64u(s) {
  return btoa(unescape(encodeURIComponent(s)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}
function unb64u(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return decodeURIComponent(escape(atob(s)));
}
async function shareLoved(l) {
  const d = { n: l.name, s: l.sex, r: l.relation, b: l.born, d: l.died, c: l.cemetery, p: l.plot, no: l.notes };
  if (hasPin(l)) {
    d.la = +l.lat.toFixed(7);
    d.lo = +l.lng.toFixed(7);
    d.ac = l.acc ? Math.round(l.acc * 10) / 10 : 0;
  }
  const app = location.protocol.startsWith('http')
    ? location.origin + location.pathname
    : 'https://woodenbehere.github.io/VisitTheDead/';
  const text = `${l.name}${lifeSpan(l) ? ` (${lifeSpan(l)})` : ''}\n${[l.cemetery, l.plot].filter(Boolean).join(', ')}${hasPin(l) ? `\nExact grave: https://www.google.com/maps?q=${l.lat.toFixed(7)},${l.lng.toFixed(7)}` : ''}\nAdd to Visit the Dead: ${app}#add=${b64u(JSON.stringify(d))}\nEternal rest grant unto ${l.sex === 'f' ? 'her' : 'him'}, O Lord.`;
  try {
    if (navigator.share) {
      await navigator.share({ title: l.name, text });
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  try {
    await navigator.clipboard.writeText(text);
    toast('Copied. Paste it in a text or email to your family.');
  } catch (e) {
    toast('Sharing isn’t available here');
  }
}
function checkHashImport() {
  const m = location.hash.match(/^#add=([\w-]+)/);
  if (!m) return;
  history.replaceState(null, '', location.pathname + location.search);
  let d;
  try {
    d = JSON.parse(unb64u(m[1]));
  } catch (e) {
    toast('That link couldn’t be read');
    return;
  }
  if (!d || !d.n) return;
  confirmBox(
    `Add ${d.n}?`,
    `${[d.c, d.p].filter(Boolean).join(', ') || 'Shared with you'}${typeof d.la === 'number' ? ' · exact grave pinned' : ''}. They’ll be added to your loved ones on this phone.`,
    'Add',
    () => {
      const l = {
        id: uidGen(),
        name: String(d.n).slice(0, 120),
        sex: d.s === 'f' ? 'f' : 'm',
        relation: d.r || 'Other',
        born: d.b || '',
        died: d.d || '',
        cemetery: d.c || '',
        plot: d.p || '',
        notes: d.no || '',
        photo: false,
        createdAt: new Date().toISOString(),
      };
      if (typeof d.la === 'number' && typeof d.lo === 'number') {
        l.lat = d.la;
        l.lng = d.lo;
        l.acc = d.ac || 0;
        l.pinnedAt = new Date().toISOString();
      }
      state.loved.push(l);
      save();
      render();
      evalBadges(true);
      openLo(l.id);
      toast(`${l.name} added`);
    },
    null,
    'primary'
  );
}
