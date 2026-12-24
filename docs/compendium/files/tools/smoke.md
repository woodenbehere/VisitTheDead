---
title: The smoke test
summary: Walks through the app in headless Chrome at three widths, light and dark, with made-up sample graves, and fails on any error.
shots: 390-light-12-walk
---
See [[build-and-tools|The build and the tools]].

@@ ^
Finds Playwright (which drives a browser from code) and Chrome, and makes a folder for the screenshots. `LEAFLET_JS`, `LEAFLET_CSS` and `TILE_PNG` can point at local copies of the map library and a map piece, for a test machine that can't reach the web.

@@ "const server"
A tiny web server for the project folder, on a free port, so the page loads as it does on GitHub Pages.

@@ "/* Made-up sample graves"
**The sample graves**, invented for testing and for this book's screenshots: Rose Example (Grandmother, Sample Memorial Gardens, pinned, with a drawn headstone picture), Joseph Sample, Clara Example (Example Parish Cemetery) and Thomas Sample (Father, not pinned yet), with 17 visits, one with drawn photos and a note, and a reflection. The pins are out in the Gulf of Mexico, where there is no cemetery, and the browser's location is set about 50 m from Rose's grave, so walking to it can be tested. No real names, places or photos.

@@ "for (const width of"
For each width (344, 390, 884) and each theme, in a fresh browser:

- Any script error, or error in the console, is a problem. `step()` runs one part and notes it if it fails, so one failure doesn't hide the rest.
- Before each screenshot, the app's coordinate examples (which name a real town) are swapped for the made-up sample spot, so no real place appears in this book.
- **The footer** must show the version in `sw.js`.
- **Seed the sample graves** (the home page must show 4 of 17), then: a loved one's page (its visits listed); the edit form (the coordinates field must show the pin); **pray** two prayers (two must be counted), then all of them (the finish buttons must appear); **Latin** (*Requiem* must appear); open **Mark a visit**; **edit a visit** (both photos must show); a calendar day (not empty); the **map** (with distances); **walk to the grave** (a distance in feet); an **achievement**; **share loved ones** (all four listed); and the **PIN screen** (Set a PIN, then Cancel). Each gets a screenshot.

@@ "await browser.close()"
Any problems are listed and the test fails; otherwise it reports how many runs passed.
