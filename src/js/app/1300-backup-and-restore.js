/* Save a backup and restore one (photos included) */
$('exportBtn').onclick = async () => {
  toast('Preparing your backup…');
  // Built a photo at a time, so a long album never has to sit in memory as one huge piece of text.
  let blob = new Blob(['{"app":"visit-the-dead","state":', JSON.stringify(state), ',"photos":{'], {
      type: 'application/json',
    }),
    n = 0;
  try {
    const keys = await PH.keys();
    for (const k of keys) {
      const b = await PH.get(k);
      const d = b && (await blobToData(b));
      if (!d) continue;
      blob = new Blob([blob, (n ? ',' : '') + JSON.stringify(k) + ':' + JSON.stringify(d)], {
        type: 'application/json',
      });
      n++;
      if (n % 25 === 0) toast(`Preparing your backup… ${n} of ${keys.length} photos`);
    }
  } catch (e) {}
  blob = new Blob([blob, '}}'], { type: 'application/json' });
  saveFile(blob, 'visit-the-dead-backup-' + todayK() + '.json');
  try {
    localStorage.setItem(LS_KEY + '-backup-at', new Date().toISOString());
  } catch (e) {}
  render(); // the "photos not in a backup yet" note goes away
  const mb = blob.size / 1048576;
  toast(
    `Backup saved to your downloads${mb >= 1 ? ` (${mb.toFixed(mb < 10 ? 1 : 0)} MB, ${n} ${n === 1 ? 'photo' : 'photos'})` : ''}`
  );
};
$('importBtn').onclick = () => $('importFile').click();
$('importFile').onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = async () => {
    let d = null;
    try {
      d = JSON.parse(r.result);
    } catch (err) {}
    e.target.value = '';
    if (d && d.app === 'visit-the-dead-loved-ones') {
      openImpLoved(d.loved || [], false);
      return;
    }
    const s = d && d.state;
    if (!s || !Array.isArray(s.loved)) {
      toast('That file isn’t a Visit the Dead backup');
      return;
    }
    const nv = (s.visits || []).length,
      nl = s.loved.length;
    confirmBox(
      'Restore this backup?',
      `It replaces everything on this phone (your loved ones, visits, photos, reflections and achievements) with the backup’s ${nl} ${nl === 1 ? 'loved one' : 'loved ones'} and ${nv} ${nv === 1 ? 'visit' : 'visits'}. This can’t be undone. To add someone else’s loved ones without replacing yours, use “Add from a family file” instead.`,
      'Restore',
      async () => {
        try {
          await PH.clear().catch(() => {});
          for (const k in d.photos || {}) {
            try {
              const b = await (await fetch(d.photos[k])).blob();
              await PH.put(k, b);
            } catch (err) {}
          }
          state = Object.assign(blankState(), s);
          save();
          evalBadges(false);
          if (mainMap) mainMap._fitted = 0;
          render();
          toast('Backup restored');
        } catch (err) {
          toast('That backup couldn’t be restored');
        }
      }
    );
  };
  r.readAsText(f);
};
