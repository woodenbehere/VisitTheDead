---
title: Maps, pins and distance
summary: Loading Leaflet when needed, Satellite and Map layers, the grave pin, Navigate with Google Maps, and distance and direction between two points.
shots: 390-light-3-loved-one
---
Every map in the app (the Map view, a loved one's page, pinning a grave, walking to it) is made with **Leaflet**, a small open-source map library, loaded from a CDN only when the first map is opened. The chapter [[maps-and-pins|Maps and pinned graves]] explains the whole picture.

@@ ^
**`TILES`**: the two kinds of map picture (tiles), with the credit each requires:

| Layer | Source | Best for |
|---|---|---|
| Satellite | Esri World Imagery | Seeing rows of headstones, paths and trees |
| Map | OpenStreetMap | Roads and cemetery names |

@@ layerPref
**`layerPref`**: the layer last chosen, remembered on the phone; Satellite by default.

@@ "try {"

@@ leafletP
**`leafletP`** remembers the loading in progress, so two maps opened together load Leaflet once.

@@ loadLeaflet
**`loadLeaflet()`** adds Leaflet's stylesheet and script to the page and resolves with `true` once `L` (Leaflet's name) exists, or `false` if it couldn't load (offline the first time). It waits up to three seconds after the script loads for `L` to appear. After the first time the service worker keeps a copy, so maps work offline from then on.

@@ makeMap
**`makeMap(el, opts)`** makes a map in an element: zoom up to 21 (tiles exist to level 19; Leaflet enlarges them for the last two), the remembered layer, and the layers button in the corner. Choosing a layer remembers it.

Without Leaflet it writes a note instead: the map needs an internet connection the first time, but pins, distances and directions still work. The rest of the app checks for `null` and carries on.

@@ pinIcon
**`pinIcon(name, gold, count)`**: the grave pin: a teardrop with a small headstone and cross inside, violet (gold for the grave being edited or walked to), with the first name on a label above it when given. Several names, separated by line breaks, are stacked one per line, the label growing upward; with `count` of 2 or more, a gold badge on the pin says how many graves it stands for ([[pinGroups]]).

@@ meIcon
**`meIcon()`**: you, as a blue dot.

@@ isIOS
**`isIOS`**: whether this is Safari on an iPhone or iPad, for the install steps. Only that Safari has `navigator.standalone`, so its presence on a touch screen is a sturdier sign than the device's name (a newer iPad calls itself a Mac). The name in the user agent stays as a fallback.

@@ navUrl
**`navUrl(l)`**: a Google Maps address that starts turn-by-turn driving directions from wherever you are (`dir_action=navigate`) to the exact grave, or to the cemetery by name when the grave isn't pinned. On a phone with Google Maps installed, the app opens.

@@ navigate
**`navigate(l)`** opens it, or says "Pin the grave or add the cemetery first" when there's nowhere to go.

@@ NAV_ICON
**`NAV_ICON`**: the arrow on the Navigate buttons.

@@ distM
**`distM(lat1, lng1, lat2, lng2)`**: the distance in metres between two points on the Earth, by the **haversine** formula (the Earth taken as a sphere of radius 6,371 km). Over a cemetery's distances it's accurate to well under a centimetre, far better than GPS. The chapter [[walking-to-the-grave|Walking to the grave]] has a live example.

@@ bearing
**`bearing(…)`**: the compass direction from the first point to the second, in degrees clockwise from north (0 = north, 90 = east).

@@ fmtDist
**`fmtDist(m)`**: feet up to about 525 ft (160 m), then miles with one decimal under 10 miles, then whole miles.
