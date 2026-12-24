---
title: The PIN, installing and working offline
summary: The optional PIN and what it does and doesn't protect, the Install button, the offline worker, and new versions.
shots: 390-light-15-pin
---
## The PIN

A PIN is optional: the app opens straight away until you choose **Set a PIN** in the footer ([[REQUIRE_PIN]] is `false`). The standalone copy for opening from a file asks for one the first time.

!shot 390-light-15-pin | Choosing a PIN

The PIN itself is never saved. What's saved is a **hash**: the PIN mixed with a random "salt" and scrambled by [[h53]] into a short code. Entering a PIN scrambles it the same way and compares the codes ([[hashPin]]).

```try
id: pin-hash
title: Same PIN, different phones
kind: logic
show: h53, hashPin
ideas: Change one digit of the PIN and see the whole code change | Time it: wrap the loop in `const t = Date.now()` and `print(Date.now() - t + ' ms')`
---
const salts = ['k3j9x2ab', 'q81mzt0c', 'u7d2e5rw'];
table(salts.map(s => [s, '1234', hashPin('1234', s)]), ['Salt (random per phone)', 'PIN', 'Saved code']);
// how long it takes to try every 4-digit PIN against one saved code
const target = hashPin('4821', salts[0]);
let found = null, t = Date.now();
for (let n = 0; n < 10000 && !found; n++) { const p = String(n).padStart(4, '0'); if (hashPin(p, salts[0]) === target) found = p; }
print(`Every PIN tried and ${found} found in ${Date.now() - t} ms.`);
```

That last line is the honest limit: the PIN keeps others from **casually opening** the page on a shared or borrowed phone, but anyone who can read the phone's storage could try all 10,000 PINs in a moment, and the data itself isn't scrambled. For a prayer app on your own phone that's a reasonable trade; it's not encryption.

Other details ([[app/1320-pin-lock.js]]):

- The app locks again after 2 minutes in the background.
- **Clear history** asks for the PIN (or a confirmation when there's none).
- **Forgot PIN?** can't recover it; it offers to erase everything and start over.
- **No flash**: the page starts locked, and a one-line script in the page's head hides the PIN screen before anything is drawn when no PIN is saved ([[src/css/0150-no-pin-on-opening.css]]).

## Installing

**Install** in the header uses the browser's own prompt where there is one (Android, desktop Chrome), and shows the three steps for Safari on iPhone and iPad ([[app/1310-install.js]]). Installed, the app opens full screen from its headstone icon.

## Offline

The **service worker** ([[sw.js]]) keeps a copy of the app so it opens without a signal:

- the page, the icons and the Leaflet map library are saved on the first visit;
- the page is fetched fresh when possible, the saved copy used when not;
- map tiles you've looked at are kept in their own cache, which survives updates and is trimmed past about 1,500 tiles.

Your loved ones, visits and photos never depend on the network: they're on the phone ([[saved-data|The saved data]]).

## New versions

The version lives in one place, `VERSION` in `sw.js`. A new number makes phones fetch the new app, and old caches (except the map tiles) are deleted. The footer shows the version, filled in by the build ([[build-and-tools|The build and the tools]]).
