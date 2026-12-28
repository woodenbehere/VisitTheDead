---
title: Maps and pinned graves
summary: How the app shows maps, how a grave is pinned to the stone, and how Navigate and the Map view use the pins.
shots: 390-light-11-map 390-light-4-edit-pin
---
A cemetery's name gets you to the gate. A **pin** on the exact headstone gets you to the grave, years later, or for a cousin who has never been.

## Leaflet, loaded when needed

Every map is drawn by **Leaflet**, a small open-source map library. It isn't part of the page: [[loadLeaflet]] fetches it the first time a map is opened, so the app starts quickly and works without it. After that the offline worker keeps a copy ([[sw.js]]).

Two kinds of map pictures, called **tiles** (small square images that the map stitches together as you pan and zoom), chosen with the button in the corner and remembered ([[TILES]]):

| Layer | From | Good for |
|---|---|---|
| **Satellite** (the default) | Esri World Imagery | Rows of stones, paths, trees: finding *the* grave |
| **Map** | OpenStreetMap | Roads and the cemetery's name |

Tiles you've looked at are kept on the phone in their own cache (up to about 1,500), so a cemetery with poor signal still shows on the next visit.

!shot 390-light-11-map | The Map view: made-up graves, and the nearest to you

## Pinning a grave

On **Add** or **Edit**, there are three ways to set the pin, and they can be mixed ([[graves/0722-pin-the-grave.js]]):

1. **Use my location**, standing at the headstone. GPS gets better over the first seconds, so the app *watches* rather than taking the first reading: each more precise reading moves the pin, until it's within about 3 m or 45 seconds have passed. The accuracy is shown in feet, with a faint circle on the map.
2. **Type the coordinates**, from cemetery records or another app: decimal, or degrees with minutes and seconds. See [[coordinates|Typing coordinates]].
3. **Tap or drag** on the satellite map. A phone's GPS is rarely better than 3 to 5 m, so dragging the pin onto the stone you can see is often the finishing touch.

!shot 390-light-4-edit-pin | Pinning a made-up grave on the edit form

The pin is saved as `lat` and `lng` in decimal degrees, with `acc` (the GPS accuracy, or 0 for a pin set by hand) and `pinnedAt`.

## Using the pins

- **The Map view** ([[map/0620-map-mode.js]]) shows every pinned grave, each a small violet headstone with the first name above ([[pinIcon]]), and lists them by distance from you. Zoomed out, pins that would cover each other are joined into one with every name stacked above it; tapping it zooms in until they separate, and graves side by side in one plot list their names to choose from ([[pinGroups]]).
- **A loved one's page** has a small map of the grave.
- **Navigate** opens Google Maps with driving directions from where you are to the exact grave, or to the cemetery by name when there's no pin ([[navUrl]]).
- **Walk to the grave** takes you the last few hundred feet. See [[walking-to-the-grave|Walking to the grave]].
- **Share with family** sends the pin with the person. See [[sharing-and-backup|Sharing with family, and backups]].

Distances between two pins, or between you and a pin, come from [[distM]], and directions from [[bearing]].
