/* Drawing the prayer sheet; gold for finished sections */
function drawPrayers() {
  const w = words(),
    l = w.l,
    sea = season();
  $('prayTitle').textContent = w.one
    ? T(`Prayers for ${l.name}`, `Preces pro ${l.name}`)
    : T('Prayers for the Dead', 'Preces pro defunctis');
  const lb = $('langBtn');
  lb.dataset.lang = lang;
  lb.setAttribute('aria-label', T('Show prayers in Latin', 'Show prayers in English'));
  $('prayBody').lang = lang === 'la' ? 'la' : 'en';
  applyBible();
  const base = rowBase();
  let h = `<div class="pray-intent"><span class="pi-ico"><svg viewBox="-26 -26 52 52" class="ico on" aria-hidden="true">${w.one ? GRAVE_ICON : ALL_ICON}</svg></span><span class="pi-body"><span class="label">${T('Praying for', 'Pro')}</span><p>${w.one ? esc(l.name) + (lifeSpan(l) ? ` <span style="font-style:normal;font-size:.8em;color:var(--muted)">${esc(lifeSpan(l))}</span>` : '') : T('All the faithful departed', 'Omnes fideles defuncti')}</p></span></div>`;
  if (sea && sea.key !== 'nov') h += `<div class="indul" style="margin-bottom:12px">${INDUL_TEXT}</div>`;
  h += `<p class="rub" style="font-family:var(--f-ui);font-size:13px;color:var(--muted);margin:0 0 6px">${T('Tap each icon as you pray, or swipe the box under the icons: left for the next prayer, right to go back. Pray at the grave or wherever you are.', 'Singula signa tange dum oras, vel arcam trahe: sinistrorsum ad proximam orationem, dextrorsum retro.')}</p>`;
  const sec = (n, body, cls) =>
    `<details class="${cls}"><summary><span class="n">${n}</span>${T(SECTIONS[n - 1][0], SECTIONS[n - 1][1])}</summary><div class="prayer">${body}</div></details>`;
  const row = k => `${hmRow(base + k)}<div class="next-slot" data-key="${base + k}"></div>`;
  const readPick = `<div class="read-pick"><label class="label" for="readSelect">${T('Today’s reading', 'Lectio hodierna')}</label><select id="readSelect">${READINGS.map((r, i) => `<option value="${i}"${i === readIdx() ? ' selected' : ''}>${esc(r[BK()][0])}</option>`).join('')}</select></div>`;
  h += sec(1, row(1), 's1') + sec(2, readPick + row(2), 's2') + sec(3, row(3), 's3') + sec(4, row(4), 's4');
  h += `<div id="doneSlot" style="margin-top:14px">${doneBox(base)}</div><div id="praySpacer" aria-hidden="true"></div>`;
  $('prayBody').innerHTML = h;
  applySecDone();
  updateNext();
  bindDone();
}
/* gold for finished sections: a full row turns its section gold; opening a later section yourself turns the ones before it gold */
let secState = { day: '', d: {} };
try {
  secState = JSON.parse(localStorage.getItem(LS_KEY + '-sec') || 'null') || secState;
} catch (e) {}
function secDone() {
  const t = new Date().toDateString();
  if (secState.day !== t) secState = { day: t, d: {} };
  const k = rowBase();
  return secState.d[k] || (secState.d[k] = []);
}
function clearSecGold(k) {
  if (secState.d) delete secState.d[k];
  try {
    localStorage.setItem(LS_KEY + '-sec', JSON.stringify(secState));
  } catch (err) {}
}
function applySecDone() {
  const done = secDone(),
    base = rowBase();
  [...$('prayBody').querySelectorAll(':scope > details')].forEach((d, i) =>
    d.classList.toggle('sec-done', done.includes(i + 1) || rowFull(base + (i + 1)))
  );
}
$('prayBody').addEventListener('click', e => {
  const sm = e.target.closest('summary');
  if (!sm) return;
  const d = sm.parentElement;
  if (d.parentElement !== $('prayBody') || d.open) return;
  const idx = [...$('prayBody').querySelectorAll(':scope > details')].indexOf(d) + 1;
  if (idx < 2) return;
  const done = secDone();
  let changed = false;
  for (let i = 1; i < idx; i++)
    if (!done.includes(i)) {
      done.push(i);
      changed = true;
    }
  if (changed) {
    try {
      localStorage.setItem(LS_KEY + '-sec', JSON.stringify(secState));
    } catch (err) {}
    applySecDone();
  }
});
