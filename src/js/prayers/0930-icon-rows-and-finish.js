/* Icon rows and the finish box (at the grave or from home) */
function hmRose(i, cls, seq) {
  const k = seq[i];
  return `<button type="button" class="hm-rose ${cls}" data-i="${i}" aria-label="${beadLabel(seq, i, false).replace(/<[^>]+>/g, '')}${cls ? T(', prayed', ', dicta') : ''}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${decIcon(k)}</svg></button>`;
}
function hmRowInner(key) {
  const c = hmCounts()[key] || 0,
    seq = seqFor(key),
    N = seq.length;
  let h = '';
  for (let i = 0; i < N; i++) h += hmRose(i, i < c ? (c >= N ? 'on gold' : 'on') : '', seq);
  return h;
}
function hmRow(key) {
  const c = hmCounts()[key] || 0;
  return `<div class="hm-row" data-key="${key}" role="group" aria-label="${T('Prayers said', 'Orationes dictae')}: ${c} / ${seqFor(key).length}">${hmRowInner(key)}</div>`;
}
function doneBox(base) {
  const recId = hmState.rec[base],
    rec = recId && state.visits.find(r => r.id === recId),
    full = isComplete(base),
    w = words();
  if (rec) {
    return `<div class="done-box" id="doneBox"><p>${T('Prayers offered', 'Preces oblatae')}</p><span class="meta">${rec.kind === 'visit' ? T(`Your visit${w.one ? ` to ${esc(firstName(w.l))}` : ''} is on the calendar. Eternal rest grant unto ${w.him}, O Lord.`, 'Visitatio in calendario notata. Requiem aeternam dona ' + w.ei + ', Domine.') : T('Counted on your calendar as prayed from home. May they rest in peace.', 'In calendario notatum. Requiescant in pace.')}</span>
      <div class="row2">${rec.kind === 'visit' ? `<button class="btn gold" id="memBtn">${(rec.photos || []).length ? T(`Photos of this visit (${rec.photos.length})`, `Imagines (${rec.photos.length})`) : T('Take a photo of this visit', 'Imaginem cape')}</button>` : ''}<button class="btn" id="againBtn">${T('Pray again', 'Iterum ora')}</button></div></div>`;
  }
  const dis = full ? '' : ' disabled style="opacity:.45"';
  return `<div class="done-box" id="doneBox"><p>${T('Finish these prayers', 'Preces perfice')}</p><span class="meta">${full ? T('All the prayers are said. Where did you pray?', 'Omnes preces dictae sunt.') : T('Light every icon above, then mark where you prayed.', 'Omnia signa supra illumina, deinde nota ubi oravisti.')}</span>
    <div class="row2"><button class="btn primary" id="finVisit"${dis}>${w.one ? T(`At ${esc(firstName(w.l))}’s grave`, 'Ad sepulcrum') : T('At the cemetery', 'In coemeterio')}</button><button class="btn" id="finHome"${dis}>${T('From home', 'Domi')}</button></div></div>`;
}
function bindDone() {
  const v = $('finVisit'),
    h = $('finHome'),
    m = $('memBtn'),
    a = $('againBtn');
  if (v) v.onclick = () => finishPrayers('visit');
  if (h) h.onclick = () => finishPrayers('prayer');
  if (m) m.onclick = () => openMem(hmState.rec[rowBase()]);
  if (a)
    a.onclick = () => {
      const base = rowBase(),
        c = hmCounts();
      for (let k = 1; k <= 4; k++) delete c[base + k];
      delete hmState.rec[base];
      hmSave();
      clearSecGold(base);
      drawPrayers();
      $('prayOverlay').querySelector('.sheet').scrollTo({ top: 0, behavior: 'smooth' });
      toast(T('Ready to pray again', 'Paratum'));
    };
}
function finishPrayers(kind) {
  const base = rowBase();
  if (!isComplete(base) || hmState.rec[base]) return;
  const r = addVisit({ ids: prayCtx.id ? [prayCtx.id] : [], kind, src: 'app', lang });
  hmState.rec[base] = r.id;
  hmSave();
  toast(
    kind === 'visit'
      ? T('Visit marked. Eternal rest grant unto them, O Lord.', 'Visitatio notata.')
      : T('Prayers marked. May they rest in peace.', 'Preces notatae.')
  );
  $('doneSlot').innerHTML = doneBox(base);
  bindDone();
  celebrateLight();
}
function checkDone() {
  const base = rowBase(),
    recId = hmState.rec[base];
  if (!isComplete(base) && recId) {
    const r = state.visits.find(x => x.id === recId);
    delete hmState.rec[base];
    hmSave();
    if (r && !(r.photos || []).length && !r.note) {
      state.visits = state.visits.filter(x => x.id !== recId);
      save();
      render();
      evalBadges(false);
      toast(T('Taken back', 'Revocatum'));
    }
    clearSecGold(base);
    applySecDone();
  }
  $('doneSlot').innerHTML = doneBox(base);
  bindDone();
}
