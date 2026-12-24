/* Save a backup and restore one (photos included) */
$('exportBtn').onclick = async () => {
  toast('Preparing your backup…');
  const photos = {};
  try {
    for (const k of await PH.keys()) {
      const b = await PH.get(k);
      if (b) {
        const d = await blobToData(b);
        if (d) photos[k] = d;
      }
    }
  } catch (e) {}
  const blob = new Blob([JSON.stringify({ app: 'visit-the-dead', state, photos })], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'visit-the-dead-backup-' + todayK() + '.json';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 800);
  toast('Backup saved to your downloads');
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
