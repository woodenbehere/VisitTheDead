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
  // the link's short names, in the form a family file uses
  const p = {
    name: d.n,
    sex: d.s,
    relation: d.r,
    born: d.b,
    died: d.d,
    cemetery: d.c,
    plot: d.p,
    notes: d.no,
    lat: d.la,
    lng: d.lo,
    acc: d.ac,
  };
  const dup = findSame(p);
  if (dup && sureSame(dup, p)) {
    // already in the list: offer only what's missing
    const fill = fillsFor(dup, p);
    if (!fill.length) {
      openLo(dup.id);
      toast(`${dup.name} is already in your list`);
      return;
    }
    confirmBox(
      `${dup.name} is already in your list`,
      `The link has the ${fill.map(f => FILL_NAMES[f]).join(', ')}, which you don’t have yet. Nothing you’ve entered is changed.`,
      'Fill in',
      async () => {
        await fillLoved(dup, p, fill);
        save();
        if (mainMap) mainMap._fitted = 0;
        render();
        evalBadges(true);
        openLo(dup.id);
        toast(`${dup.name} updated`);
      },
      null,
      'primary'
    );
    return;
  }
  confirmBox(
    `Add ${String(d.n).slice(0, 120)}?`,
    `${[d.c, d.p].filter(Boolean).join(', ') || 'Shared with you'}${filePin(p) ? ' · exact grave pinned' : ''}.${dup ? ' Someone of the same name is already in your list; this adds a separate person.' : ''} They’ll be added to your loved ones on this phone.`,
    'Add',
    () => {
      const l = newLovedFrom(p);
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
