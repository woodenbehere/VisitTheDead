Found by hand while writing this book. The 17 items found for v18 were all dealt with in v19 (see the CHANGELOG); what's below was noticed while fixing them.

## [low] [Usability] A name-only match in a family file can't be added as a separate person
When someone in a family file has the same name as someone already in your list and neither has dates to compare, the sheet shows them unticked with "Same name as someone in your list" ([[openImpLoved]]). Ticking fills in yours; there's no way to add them as a second person from the sheet. (A shared-grave link does offer that.)

**Fix:** give such a row a small choice: **Fill in mine** or **Add as someone new**.

## [low] [Look] A toast over the prayers sheet sits over the candles
Since v19, a message shown while a sheet is open appears at the top, clear of the sheet's buttons ([[toast]]). On the prayers sheet that's over the candles in the header for three seconds. Taps pass through it, so nothing is blocked.

**Fix:** if it bothers, place it just under the sheet's header instead of at the top of the screen.

## [medium] [Offline] The Parden apps clear each other's offline copies
All the apps are served from one address, `woodenbehere.github.io`, so they share one set of browser caches. When any of them updates, its service worker deletes every cache that isn't its own current version: Visit the Dead's [[sw.js]] deletes the other apps' caches, and theirs delete this app's, map tiles included. Each app then needs a connection again to work offline. Photos and saved data aren't affected: they're in IndexedDB and localStorage, which the service workers don't touch.

**Fix:** in every app's `sw.js`, delete only caches whose names start with that app's own prefix (`visitdead-` here), as APCMastery and WrymBattle already do.
