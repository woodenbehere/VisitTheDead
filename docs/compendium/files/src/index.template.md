---
title: The page
summary: The head, every card of both views, the lock screen, the prayers sheet and every pop-up, waiting for the script.
shots: 390-light-2-home-sample
---
The page the app is built into. The build puts the stylesheets where it says `/*@@CSS@@*/`, the script where it says `/*@@JS@@*/`, and the version where it says `@@VERSION@@`.

@@ ^
**The head**: the phone-friendly viewport (`viewport-fit=cover` reaches under the notch; the stylesheet pads it back), the manifest and icons for installing, the browser bar's colour, the iPhone's home-screen title, and a tiny stylesheet that applies before anything else (so `hidden` always hides). Then a one-line script that adds `no-pin` to the page when no PIN is saved, so the PIN screen never flashes on opening ([[pin-and-offline|The PIN, installing and working offline]]). Then the three Google Fonts: Cormorant Garamond (titles), EB Garamond (prayers) and Jost (buttons and labels).

@@ "<div class="wrap">"
**The page itself**: the header (title, and the Install, lock and theme buttons), the switch between **Loved ones** and **Map** ([[setMode]]), and the cards. `only-loved` and `only-map` say which view each belongs to: Today, Your loved ones, the stats, the calendar; the map, the nearest graves; and the Achievements card in both. Most cards are empty `<section>`s with an id, for a draw function to fill.

@@ "<footer class="site-foot">"
**The footer**: Parden Web Apps, the version, Donate (Venmo) and the envelope (email), then Save a backup, Restore a backup, Bring back missing photos, Set a PIN and Clear history.

@@ "<div class="lock" id="lockScreen""
**The lock screen**, over everything. Its note for previews that can't run the script is visible by default and hidden by the script.

@@ "<div class="overlay" id="prayOverlay""
**The prayers sheet**: its header (title, the candles, the gear, ×), the settings pop-up, and `prayBody`, which [[drawPrayers]] fills.

@@ "<div class="overlay" id="loOverlay""
**The pop-ups**, each hidden until needed: a loved one's page, add or edit (its Coordinates field's placeholder and help line use a made-up spot out at sea as their example), walk to the grave, mark a visit, confirm, a calendar day, install steps, a reflection, share loved ones, add from a family file, a visit's memories, the photo viewer, and an achievement (above the rest, so it can appear over any of them).

@@ "/*@@JS@@*/"
The script goes here, at the end of the page, so every element it looks up already exists when it runs.
