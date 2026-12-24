---
title: The Map view
summary: Every pinned grave on one map, Show all graves, Where am I?, and Nearest to You.
shots: 390-light-11-map
---
The **Map** half of the switch under the title.

@@ ^
The map, its layer of pins, the blue "you are here" dot, and the last position found.

@@ drawMainMap
**`drawMainMap()`**: the count of pinned graves, the nearest list, then (once Leaflet has loaded) the map with a pin per grave, labelled with the first name. Tapping a pin opens that loved one's page. The first time, the map zooms to show every grave; after that it stays where you left it (`_fitted`), until a grave is added or changed.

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
