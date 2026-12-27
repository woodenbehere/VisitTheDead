/* Bring back missing photos from a backup, without replacing anything else */
// Only photos the app still lists (a loved one's headstone, a visit's photos) and that can't be read on this phone
// are restored; nothing else in the backup is used, and nothing on this phone is replaced.
$('photosBackBtn').onclick = () => $('photosFile').click();
$('photosFile').onchange = e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  toast('Reading the backup…');
  readJson(f, async d => {
    const photos = d && d.photos;
    if (!d || d.app !== 'visit-the-dead' || !photos) {
      toast('That file isn’t a Visit the Dead backup');
      return;
    }
    const wanted = new Set();
    for (const l of state.loved) if (l.photo) wanted.add('h:' + l.id);
    for (const v of state.visits) for (const p of v.photos || []) wanted.add(p.k);
    let back = 0,
      had = 0;
    for (const k of Object.keys(photos)) {
      if (!wanted.has(k)) continue;
      if (await PH.has(k)) {
        had++;
        continue;
      }
      try {
        await PH.put(k, await (await fetch(photos[k])).blob());
        back++;
      } catch (err) {}
    }
    if (back) {
      try {
        localStorage.setItem(LS_KEY + '-photos-missing', 0);
      } catch (err) {}
      render();
      refreshLo();
      if (!$('memOverlay').hidden) drawMemGrid();
    }
    toast(
      back
        ? `${back} ${back === 1 ? 'photo' : 'photos'} brought back`
        : had
          ? 'Nothing was missing that this backup has'
          : 'This backup has none of the photos your loved ones and visits list'
    );
  });
};
