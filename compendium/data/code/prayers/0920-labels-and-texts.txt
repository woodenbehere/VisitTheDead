/* Today's reading, each prayer's label and its text */
/* the reading changes each day; you can choose another */
let readChoice = null;
function readIdx() {
  const t = new Date().toDateString();
  if (readChoice && readChoice.day === t) return readChoice.i;
  const d = new Date(),
    s = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d - s) / 86400000) % READINGS.length;
}
function beadLabel(seq, i, withCount) {
  const k = seq[i],
    w = words(),
    l = w.l;
  if (k === 'sr') {
    const r = READINGS[readIdx()][BK()];
    return `${T('Reading', 'Lectio')}${withCount ? ` <span class="np-of">${esc(r[0])}</span>` : ''}`;
  }
  if (k === 'dp') {
    const p = DE_PROFUNDIS[BK()];
    return `${T('Out of the Depths', 'De profundis')}${withCount ? ` <span class="np-of">${esc(p[0])}</span>` : ''}`;
  }
  return {
    sc: T('Sign of the Cross', 'Signum Crucis'),
    er: T('Eternal Rest', 'Requiem aeternam'),
    rq: T('Eternal Rest', 'Requiem aeternam'),
    cl: w.one
      ? T(`Prayer for ${firstName(l)}`, l.sex === 'f' ? 'Oratio pro defuncta' : 'Oratio pro defuncto')
      : T('Prayer for the Faithful Departed', 'Oratio pro fidelibus defunctis'),
    of: T('Our Father', 'Pater Noster'),
    hm: T('Hail Mary', 'Ave Maria'),
    sg: T('Prayer of St. Gertrude', 'Oratio S. Gertrudis'),
    pa: T(
      l && l.relation === 'Mother' ? 'Prayer for my mother' : 'Prayer for my father',
      l && l.relation === 'Mother' ? 'Oratio pro matre' : 'Oratio pro patre'
    ),
    fd: T('For All the Faithful Departed', 'Pro omnibus fidelibus defunctis'),
    hq: T('Hail, Holy Queen', 'Salve Regina'),
    rp: T('May they rest in peace', 'Requiescant in pace'),
    sx: T('Sign of the Cross', 'Signum Crucis'),
    jm: T('Jesus, Mary, and Joseph', 'Iesu, Maria, Ioseph'),
  }[k];
}
function prayerBody(kind) {
  const P = lang === 'la' ? PRAYERS_LA : PRAYERS,
    w = words();
  switch (kind) {
    case 'sc':
    case 'sx':
      return paraR('tg', P.signOfCross);
    case 'er':
    case 'rq':
      return paraR('er', P.eternalRest);
    case 'cl':
      return paraR('leader', w.one ? P.collectOne : P.collectAll);
    case 'dp': {
      const p = DE_PROFUNDIS[BK()];
      return (
        p[1].map((v, i) => `<p><span class="${i % 2 ? 'al' : 'ld'}">${esc(v)}</span></p>`).join('') +
        `<p class="rub">${T('In place of the Glory Be:', 'Loco Gloria Patri:')}</p>` +
        paraR('er', P.eternalRest)
      );
    }
    case 'sr': {
      const r = READINGS[readIdx()][BK()];
      return `<p><span class="ld">${esc(r[1])}</span> <span class="ref" style="font-family:var(--f-ui);font-size:12px;color:var(--muted);white-space:nowrap">${esc(r[0])}</span></p>`;
    }
    case 'of':
      return paraR('ourFather', P.ourFather);
    case 'hm':
      return paraR('hailMary', P.hailMary);
    case 'sg':
      return paraR('tg', P.stGertrude);
    case 'pa':
      return paraR('leader', P.parent[w.l && w.l.relation === 'Mother' ? 'Mother' : 'Father']);
    case 'fd':
      return paraR('leader', P.fidelium);
    case 'hq':
      return paraR('hq', P.hailHolyQueen);
    case 'rp':
      return paraR('tg', w.one ? P.restOne : P.restAll);
    case 'jm':
      return paraR('tg', P.jmj);
  }
  return '';
}
