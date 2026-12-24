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
  /* Photos are stored as their bytes ({t:type,b:ArrayBuffer}) inside the database. Earlier versions stored Blobs, which the browser
     keeps as separate files that Chromium browsers (Brave, Chrome) can lose after the browser updates; those are moved over on start. */
  async put(k, blob) {
    if (this.urls[k]) {
      URL.revokeObjectURL(this.urls[k]);
      delete this.urls[k];
    }
    const b = await blob.arrayBuffer();
    return this.tx('readwrite', s => s.put({ t: blob.type || 'image/jpeg', b }, k));
  },
  raw(k) {
    return this.tx('readonly', s => s.get(k));
  },
  async get(k) {
    const v = await this.raw(k);
    if (!v) return null;
    if (v instanceof Blob) {
      const b = await v.arrayBuffer();
      try {
        await this.tx('readwrite', s => s.put({ t: v.type || 'image/jpeg', b }, k));
      } catch (e) {}
      return new Blob([b], { type: v.type || 'image/jpeg' });
    } // throws if the old file is gone
    return v.b ? new Blob([v.b], { type: v.t || 'image/jpeg' }) : null;
  },
  del(k) {
    if (this.urls[k]) {
      URL.revokeObjectURL(this.urls[k]);
      delete this.urls[k];
    }
    return this.tx('readwrite', s => s.delete(k));
  },
  keys() {
    return this.tx('readonly', s => s.getAllKeys());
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
    im.outerHTML = `<div class="note">The headstone photo is missing from this phone. Tap Edit, then Change photo, to add it again.</div>`;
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
/* move photos saved by earlier versions into the sturdier storage, once, quietly */
async function migratePhotos() {
  let gone = 0;
  try {
    for (const k of await PH.keys()) {
      const v = await PH.raw(k);
      if (v instanceof Blob) {
        try {
          await PH.get(k);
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
        ? 'One photo couldn’t be read by this browser. Where you see “Photo missing”, add it again.'
        : `${gone} photos couldn’t be read by this browser. Where you see “Photo missing”, add them again.`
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
