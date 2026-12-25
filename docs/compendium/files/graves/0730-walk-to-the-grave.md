---
title: Walking to the grave
summary: The live distance, an arrow that points the way as you walk (compass, or your walking direction), and a small map with a line to the stone.
shots: 390-light-12-walk
---
In a large cemetery, Google Maps gets you to the gate; this gets you to the stone. The chapter [[walking-to-the-grave|Walking to the grave]] explains the arrow in full, with a live example.

@@ ^
Whose grave, the GPS watch, your latest position (`findFix`), and the small map with the grave's pin, your dot and the dashed line between.

@@ compassH
Two ways to know which way is "forward":

- **`compassH`**: the phone's compass heading, and when it last reported (`compassAt`);
- **`walkH`**: the direction you've been walking, worked out from GPS, and `walkAnchor`, the last spot it was measured from.

@@ angDiff
**`angDiff(a, b)`**: the signed difference between two directions, always between -180° and 180°: from 350° to 10° is 20°, not -340°.

@@ blendAng
**`blendAng(old, nw, k)`** moves a direction part of the way (`k`) toward a new reading, the short way round. It smooths jittery readings without the wrap-around jump at north that averaging the numbers would give.

@@ fwd
**`fwd()`**: the direction to use: the compass if it reported in the last 3 seconds, otherwise the walking direction, otherwise none (then the arrow is drawn relative to north).

@@ "(function () {"
Draws the compass ring's ticks once: every 30°, longer every 90°, and the **N**.

@@ wakeLock
**Keeping the screen on.** A phone that dims and locks mid-walk stops the GPS updates. **`keepAwake()`** asks the browser for a screen wake lock while this screen is open, where the browser supports it; quietly does nothing where it doesn't. The browser lets go of the lock whenever the app is hidden, so it's asked again on coming back, as long as the screen is still open.

@@ openFind
**`openFind(id)`** (only for a pinned grave): resets everything, shows the screen, keeps it awake ([[keepAwake]]), starts the compass ([[startHeading]]), and starts following the GPS with the highest accuracy and no cached positions. The map is made once Leaflet loads, centred on the grave.

@@ onFindFix
**`onFindFix(p)`**: each new GPS position.

- **Moving at walking pace or faster** (0.5 m/s, about 1 mph): the browser's own course (`coords.heading`) is the walking direction, smoothed.
- **Otherwise**: the direction from `walkAnchor` to here, once you're far enough from it to be sure it isn't GPS jitter: at least 4 m, or 60% of the accuracy (to at most 15 m). Then that spot becomes the new anchor.

@@ updFind
**`updFind()`** redraws: the distance and the direction to the grave ([[distM]], [[bearing]]), and whether you're **here** (within the GPS accuracy, between 5 and 12 m).

@@ updFind / const rot
**The arrow**: with a forward direction, it's the grave's direction minus forward. So straight up means you're facing or walking toward the grave, and within 25° it turns gold and says **On track**. Without one, it points relative to north. The ring turns too, so its N stays on real north.

@@ updFind / const how
The line under the distance says what to do: keep going; turn until the arrow points straight up; turn toward the arrow and keep walking; or walk a few steps so the arrow can learn which way you're going. With the GPS accuracy. At the grave: "At Rose's grave".

@@ updFind / if (findMap)
The map: your dot, the dashed gold line to the grave, and the first time, a zoom that shows both.

@@ orientT
For throttling the redraws from the compass.

@@ onOrient
**`onOrient(e)`**: a compass reading. iPhones give `webkitCompassHeading` (degrees from north); Android gives `alpha` on an *absolute* event, measured the other way round, hence `360 - alpha`. The screen's rotation is added. Readings are smoothed ([[blendAng]]) and the screen is redrawn at most every 60 ms, with one last redraw after the readings stop so the arrow settles on the latest.

@@ compassAskT
For the "Turn on the compass" link's timer.

@@ startHeading
**`startHeading()`** always listens for the compass. Newer Chrome and Brave on Android have the same `requestPermission` that iPhones need, so it's no sign of an iPhone (v16 fixed the app taking it as one, which left the compass off on Android). If no reading arrives within 1.2 seconds and permission can be asked for, the **Turn on the compass** link appears.

@@ "$('compassBtn').onclick"
On an iPhone, the compass can only be turned on from a tap. If it's refused or missing, the arrow follows the way you walk.

@@ closeFind
**`closeFind()`** stops the GPS and the compass, closes the screen, and lets the screen sleep again.

@@ "$('findClose')"

@@ "$('findDirBtn').onclick"
**Navigate** (Google Maps, [[navigate]]).

@@ "$('findDirBtn').innerHTML"

@@ "$('findPrayBtn')"
**Pray here** closes the screen and opens the prayers for this person.
