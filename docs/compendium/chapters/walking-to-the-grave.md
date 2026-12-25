---
title: Walking to the grave
summary: The live distance and the arrow that points the way: the haversine distance, the compass bearing, and which way is "forward".
shots: 390-light-12-walk
---
**Walk to the grave** ([[graves/0730-walk-to-the-grave.js]]) is for the last stretch, among the rows: a big distance in feet, an arrow, and a small satellite map with a dashed gold line from you to the stone.

!shot 390-light-12-walk | Walking to a made-up grave: 164 ft, the arrow pointing ahead

## Distance and direction

Each new GPS reading gives your position. Two small formulas do the rest ([[map/0600-leaflet-maps-and-distance.js]]):

- [[distM]]: the **haversine** distance, the length of the shortest path over a sphere the size of the Earth. Over a cemetery it's exact to far less than a centimetre; the GPS, not the formula, sets the accuracy.
- [[bearing]]: the compass direction to the grave, 0° for north, 90° east.
- [[fmtDist]]: feet up to about 525 ft, then miles.

You're "here" when the distance is within the GPS's own accuracy (at least 5 m, at most 12 m).

```try
id: distance
title: Distance and direction from a made-up grave
kind: logic
show: distM, bearing, fmtDist
ideas: Walk farther: change `0.00045` to `0.0045` and see feet turn into miles | Make the Earth smaller: change `6371000` to `3389500` (Mars) | Put a point due east and check the bearing is 90°
---
const grave = { lat: 27.50012, lng: -90.50034 };
const spots = [
  ['50 m south-south-west', grave.lat - 0.00045, grave.lng - 0.0002],
  ['Just north', grave.lat + 0.0001, grave.lng],
  ['Just east', grave.lat, grave.lng + 0.0001],
  ['Two rows over', grave.lat + 0.00002, grave.lng - 0.00003],
  ['The gate, far off', grave.lat - 0.01, grave.lng + 0.01],
];
table(spots.map(([w, a, b]) => [w, fmtDist(distM(a, b, grave.lat, grave.lng)), Math.round(bearing(a, b, grave.lat, grave.lng)) + '°']), ['You are', 'Distance', 'Bearing to the grave']);
```

## Which way is forward?

The arrow should point the way **relative to where you're facing**, not relative to north. That needs a "forward" direction ([[fwd]]), from one of two sources:

| Source | Used when | Notes |
|---|---|---|
| **The compass** | It has reported in the last 3 seconds | Instant, but needs permission on iPhone, and can be thrown off by metal or a phone case |
| **Your walking direction** | No compass | The GPS's own course while you're moving at walking pace; otherwise the line between your positions each time you've moved a few metres. It follows the way you walk |
| **Neither** | Just started, standing still | The arrow is drawn relative to north, and the dial shows N at the top |

The arrow's angle is then `angDiff(bearing, forward)`: the bearing to the grave minus the way you face, kept between -180° and 180° ([[angDiff]]). Straight up means straight ahead. Within 25° of straight ahead the arrow turns green: **On track**.

Compass and GPS readings jitter, so each new one is blended part of the way into the last ([[blendAng]]). The blending goes the short way round: from 350° to 10° is 20° clockwise, not 340° back. Averaging the plain numbers would swing the arrow right round through south.

```try
id: arrow
title: The arrow for each way you might face
kind: art
show: angDiff, blendAng
inputs: Grave to the north-east (45°) = 45 | Grave to the south (180°) = 180
ideas: Turn the on-track zone off: change `<= 25` to `<= 0` | Change the blending: in the second drawing, change `0.35` to `0.9` (jumpier) or `0.1` (slower)
---
const arrow = (rot, green) => `<g transform="rotate(${rot.toFixed(1)})"><path d="M0,-30 L13,4 L4,0 L4,24 L-4,24 L-4,0 L-13,4 Z" fill="${green ? '#4f8a5b' : '#6a4a8c'}"/></g>`;
let h = '';
[0, 45, 90, 180, 270, 330].forEach((face, i) => {
  const rot = angDiff(input, face), ok = Math.abs(rot) <= 25;
  h += `<g transform="translate(${50 + i * 100},48)"><circle r="40" fill="none" stroke="#b3aa9a"/>${arrow(rot, ok)}<text y="62" text-anchor="middle" font-size="13" fill="currentColor">facing ${face}°</text></g>`;
});
svg(`<svg viewBox="0 0 600 120" width="600">${h}</svg>`, { caption: 'Straight up = straight ahead; green = on track' });
// a heading that crosses north, smoothed
let s = null, line = '';
const readings = [340, 350, 358, 5, 12, 8, 15, 20, 18, 22];
readings.forEach((r, i) => { s = blendAng(s, r, 0.35); line += `<circle cx="${30 + i * 60}" cy="${60 - angDiff(r, 0)}" r="4" fill="#b3aa9a"/><circle cx="${30 + i * 60}" cy="${60 - angDiff(s, 0)}" r="5" fill="#6a4a8c"/>`; });
svg(`<svg viewBox="0 0 600 100" width="600"><line x1="0" x2="600" y1="60" y2="60" stroke="#b3aa9a" stroke-dasharray="4 4"/>${line}</svg>`, { caption: 'Grey: raw compass readings around north (dashed line). Violet: blended, the short way round.' });
```

## Being "here"

Within the GPS's own accuracy of the grave, the distance becomes **You're here** and the line under it "At Rose's grave". Walking away and back is fine: the GPS watch runs until the screen is closed ([[closeFind]]), which also stops the compass. Meanwhile the screen is kept on where the browser allows (a screen wake lock, [[keepAwake]]), since a phone that dims and locks mid-walk would stop updating.
