---
title: The Map view
summary: Every pinned grave on one map, Show all graves, Where am I?, and Nearest to You.
shots: 390-light-11-map
---
The **Map** half of the switch under the title.

@@ ^
The map, its layer of pins, the blue "you are here" dot, and the last position found.

@@ drawMainMap
**`drawMainMap()`**: the count of pinned graves, the nearest list, then (once Leaflet has loaded) the map and its pins ([[drawPins]]). The pins are drawn again whenever the zoom or the map's size changes, since which pins touch depends on both. The first time, the map zooms to show every grave; after that it stays where you left it (`_fitted`), until a grave is added or changed.

@@ pinBox
**Joining pins that touch.** Zoomed out, graves a few miles apart sit on top of each other, and one pin's name hid the other's. Since v22, pins whose space on screen would overlap are joined into one pin with every name stacked above it, one per line, so no name is hidden.

**`pinBox(pt, names)`**: the space a pin and its names take on screen, in pixels: as wide as the longest name (about 7 px a letter, plus padding) or the pin, and as tall as the pin plus one line per name. **`boxesMeet`** says whether two such spaces overlap; **`groupNames`** lists a group's first names.

@@ pinGroups
**`pinGroups(pinned, zoom)`** starts with one group per grave, placed on screen at that zoom (`project`), and joins any two groups whose spaces meet. A joined group sits at the average of its graves and has a taller label, which may now meet a third, so it repeats (up to 8 times) until nothing more joins. Within a group the names go north to south, the way the graves lie.

@@ drawPins
**`drawPins()`** draws a pin per group: one grave's pin opens their page; a joined pin shows how many in a badge and opens [[openGroup]]. Its title (read aloud and shown on hover) has everyone's full name.

@@ openGroup
**`openGroup(g)`**: tapping a joined pin zooms in to the first zoom at which its graves separate ([[pinGroups]] at each closer zoom), centred on them. Graves that would still touch even at the closest zoom, side by side in one plot, get a small list instead, **Side by side**, above the names; choosing one opens their page.

@@ "$('mainMap').addEventListener"
The list's buttons are answered here, on the map's box, since the list is made by Leaflet after the page is drawn.

@@ fitAll
**`fitAll()`**: zoom to show every grave, and you if you've asked where you are. One grave: zoom right in on it.

@@ "$('mapFitBtn')"
**Show all graves** forgets your position and fits the graves.

@@ "$('mapMeBtn')"
**Where am I?** asks for one GPS position, adds the blue dot, fits the graves and you, and fills in the distances.

@@ drawNear
**`drawNear()`**: **Nearest to You**: every pinned grave, with its cemetery and distance once your position is known (nearest first), otherwise A to Z. Each has **Navigate** and **Find** (walk to it).

@@ "$('nearList').addEventListener"
One listener for the whole list: **Navigate** opens Google Maps ([[navigate]]), **Find** opens the walk-to-the-grave screen ([[openFind]]).
