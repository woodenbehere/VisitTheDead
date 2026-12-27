---
title: The service worker
summary: Works offline after the first visit, keeps the map pieces you've looked at, picks up new versions, and leaves the compendium alone.
---
See [[pin-and-offline|The PIN, installing and working offline]].

@@ ^
**`VERSION`** is the app's version, and the name of its cache. It's the one place the version is written: the build copies it into the footer. Changing it is what tells phones there's a new version.

**`MAPS`** is a second cache, for map and satellite pieces (tiles). It has no version in its name, so it survives updates: a cemetery you've looked at stays on the phone for when the signal is poor.

**`CORE`** is what's saved when the app is first opened: the page, the manifest and the icons. **`LEAFLET`** is the map library, saved too if it can be fetched (a failure there doesn't stop the install).

@@ "self.addEventListener("install""
**Install**: save the core files and Leaflet, then take over at once (`skipWaiting`).

@@ "self.addEventListener("activate""
**Activate**: delete this app's own older caches (names starting `visitdead-`, checked by **`OWN_CACHE`**), keeping this version's and the map cache, and start handling the open pages. All the Parden Web Apps share one address, `woodenbehere.github.io`, and so one set of caches; clearing only its own means an update to this app no longer deletes the other apps' offline copies, or the Code Compendium's.

@@ "let tileCount = 0;"
**`trimTiles()`**: past 1,500 saved map pieces, the oldest are deleted down to 1,200, so the cache can't grow without end. It's checked every 50 new pieces.

@@ "self.addEventListener("fetch""
**Every request:**

- Anything but a GET passes straight through.
- Anything under `compendium/` is left alone: the Code Compendium has its own service worker.
- **The page**: network first, saving a fresh copy; with no connection, the saved copy.
- **Map pieces** (OpenStreetMap and Esri satellite): the saved piece if there is one; otherwise fetched and kept. A piece never changes, so there's no need to fetch it again.
- **The app's own files, Google Fonts and Leaflet**: the saved copy at once, while a fresh one is fetched in the background for next time ("stale while revalidate").
