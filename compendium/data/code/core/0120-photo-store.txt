/* Photos kept as bytes in IndexedDB; missing-photo notes; shrinking new photos */
/* ---------- photos: kept in the phone's database (IndexedDB), not in the page's small storage ---------- */
const PH = {
  p: null,
  urls: {},
  open() {
    if (!this.p)
      this.p = new Promise((res, rej) => {
        const r = indexedDB.open('visitdead-photos', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('p');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
    return this.p;
  },
  async tx(mode, fn) {
    const db = await this.open();
    return new Promise((res, rej) => {
      const t = db.transaction('p', mode),
        st = t.objectStore('p');
      let out;
      const r = fn(st);
      if (r)
        r.onsuccess = () => {
          out = r.result;
        };
      t.oncomplete = () => res(out);
      t.onerror = () => rej(t.error);
    });
  },
  /* Each photo is kept in small pieces of PIECE bytes: an entry {t: type, n: pieces, size} under its key, and the pieces under
     "key#0", "key#1"…. Chromium browsers (Chrome, Brave, Edge) store any single entry over about 64 KB as a loose file beside
     the database, not inside it, and those loose files are what went missing. Pieces this small stay inside the database.
     Earlier versions stored a Blob (v14) or the whole photo's bytes in one entry (v15–v19); both are moved over on reading. */
  PIECE: 32768,
  async put(k, blob) {
    if (this.urls[k]) {
      URL.revokeObjectURL(this.urls[k]);
      delete this.urls[k];
    }
    const bytes = new Uint8Array(await blob.arrayBuffer()),
      n = Math.max(1, Math.ceil(bytes.length / this.PIECE)),
      old = await this.raw(k).catch(() => null);
    return this.tx('readwrite', s => {
      for (let i = 0; i < n; i++) s.put(bytes.slice(i * this.PIECE, (i + 1) * this.PIECE).buffer, `${k}#${i}`);
      if (old && old.n > n) for (let i = n; i < old.n; i++) s.delete(`${k}#${i}`);
      return s.put({ t: blob.type || 'image/jpeg', n, size: bytes.length }, k);
    });
  },
  raw(k) {
    return this.tx('readonly', s => s.get(k));
  },
  async get(k) {
    const v = await this.raw(k);
    if (!v) return null;
    if (v.n) {
      // read every piece in one go; a missing or short piece means the photo is damaged
      const db = await this.open();
      const parts = await new Promise((res, rej) => {
        const t = db.transaction('p', 'readonly'),
          st = t.objectStore('p'),
          out = new Array(v.n);
        for (let i = 0; i < v.n; i++) st.get(`${k}#${i}`).onsuccess = e => (out[i] = e.target.result);
        t.oncomplete = () => res(out);
        t.onerror = () => rej(t.error);
      });
      if (parts.some(x => !x) || parts.reduce((a, x) => a + x.byteLength, 0) !== v.size)
        throw new Error('photo damaged');
      return new Blob(parts, { type: v.t || 'image/jpeg' });
    }
    // an older form: read it (this throws if its loose file is gone), then keep it in pieces from now on
    const blob =
      v instanceof Blob
        ? new Blob([await v.arrayBuffer()], { type: v.type || 'image/jpeg' })
        : v.b
          ? new Blob([v.b], { type: v.t || 'image/jpeg' })
          : null;
    if (blob)
      try {
        await this.put(k, blob);
      } catch (e) {}
    return blob;
  },
  async del(k) {
    if (this.urls[k]) {
      URL.revokeObjectURL(this.urls[k]);
      delete this.urls[k];
    }
    const old = await this.raw(k).catch(() => null);
    return this.tx('readwrite', s => {
      if (old && old.n) for (let i = 0; i < old.n; i++) s.delete(`${k}#${i}`);
      return s.delete(k);
    });
  },
  // the photos' own keys, without their pieces
  async keys() {
    return (await this.tx('readonly', s => s.getAllKeys())).filter(k => !String(k).includes('#'));
  },
  async has(k) {
    try {
      return !!(await this.get(k));
    } catch (e) {
      return false;
    }
  },
  clear() {
    for (const k in this.urls) URL.revokeObjectURL(this.urls[k]);
    this.urls = {};
    return this.tx('readwrite', s => s.clear());
  },
  async url(k) {
    if (this.urls[k]) return this.urls[k];
    try {
      const b = await this.get(k);
      if (!b) return '';
      return (this.urls[k] = URL.createObjectURL(b));
    } catch (e) {
      return '';
    }
  },
};
/* a photo that can't be read shows a clear "Photo missing" note, never a broken image */
function photoMissing(im) {
  const par = im.parentElement;
  if (!par) return;
  if (par.classList.contains('lo-thumb')) {
    im.outerHTML = `<svg viewBox="-26 -26 52 52" class="ico" aria-hidden="true">${GRAVE_ICON}</svg>`;
    return;
  }
  if (im.classList.contains('lo-photo')) {
    im.outerHTML = `<div class="note">The headstone photo is missing from this phone. If you have a backup, “Bring back missing photos” at the bottom of the home page can restore it; or tap Edit, then Change photo, to add it again.</div>`;
    return;
  }
  if (par.classList.contains('mem-ph')) {
    par.classList.add('missing');
    im.remove();
    par.insertAdjacentHTML('afterbegin', `<span class="miss">Photo missing</span>`);
    return;
  }
  im.hidden = true;
}
function hydrate(root) {
  (root || document).querySelectorAll('img[data-ph]').forEach(async im => {
    const u = await PH.url(im.dataset.ph);
    if (u) {
      im.onerror = () => photoMissing(im);
      im.src = u;
    } else photoMissing(im);
  });
}
/* move photos saved by earlier versions into pieces, once, quietly; count any that can no longer be read */
async function migratePhotos() {
  let gone = 0;
  try {
    for (const k of await PH.keys()) {
      const v = await PH.raw(k);
      if (v && !v.n) {
        try {
          if (!(await PH.get(k))) gone++; // reading an old photo stores it again in pieces
        } catch (e) {
          gone++;
        }
      }
    }
  } catch (e) {
    return;
  }
  let told = 0;
  try {
    told = +localStorage.getItem(LS_KEY + '-photos-missing') || 0;
    localStorage.setItem(LS_KEY + '-photos-missing', gone);
  } catch (e) {}
  if (gone > told)
    toast(
      gone === 1
        ? 'One photo couldn’t be read by this browser. If you have a backup, “Bring back missing photos” can restore it.'
        : `${gone} photos couldn’t be read by this browser. If you have a backup, “Bring back missing photos” can restore them.`
    );
}
function shrink(file, max = 1600, q = 0.82) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file),
      im = new Image();
    im.onload = () => {
      const s = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)),
        c = document.createElement('canvas');
      c.width = Math.round(im.naturalWidth * s);
      c.height = Math.round(im.naturalHeight * s);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(b => (b ? res(b) : rej(new Error('photo'))), 'image/jpeg', q);
    };
    im.onerror = () => {
      URL.revokeObjectURL(url);
      rej(new Error('photo'));
    };
    im.src = url;
  });
}
