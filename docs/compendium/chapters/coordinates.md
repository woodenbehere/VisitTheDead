---
title: Typing coordinates
summary: How the Coordinates field reads a grave's position in decimal, degrees-minutes-seconds, or degrees and decimal minutes, in either order.
shots: 390-light-4-edit-pin
---
Coordinates come in many forms. A cemetery's records may give `27°30'00.4"N 90°30'01.2"W`; a phone app gives `27.50012, -90.50034`; a hiking GPS gives `N 27 30.007 W 90 30.020`. The **Coordinates** field takes all of them ([[parseCoords]]).

## How it reads them

1. **Tidy**: curly quotes and primes (′ ″) become plain `'` and `"`, and a decimal comma (`27,50012`) becomes a point.
2. **Tokens**: hemisphere letters and numbers; every other mark (°, ', ", commas, spaces) just separates them.
3. **Two groups**: letters mark where each coordinate starts or ends. With no letters, the numbers are split in half: 2 numbers are decimal degrees, 4 are degrees and minutes, 6 are degrees, minutes and seconds.
4. **To degrees**: degrees + minutes ÷ 60 + seconds ÷ 3600; S and W (or a minus sign) make it negative.
5. **Which is which**: latitude first, unless the letters say otherwise.
6. **Sanity**: minutes and seconds under 60, only the last number with decimals, latitude within ±90° and longitude within ±180°. Anything else is refused rather than guessed.

Try it: the table shows what each input gives. Add your own lines to the list.

```try
id: parse-coords
title: What the Coordinates field accepts
kind: rules
show: parseCoords
ideas: Add `'27.5 N 90.5 E'` to see east longitude come out positive | Try a mistake like `'27 75 N 90 30 W'` (75 minutes) | Add `'-27.5, 190'` to see the range check refuse it
---
const tries = [
  '27.50012, -90.50034',
  '27.50012 -90.50034',
  "27°30'00.4\"N 90°30'01.2\"W",
  '27°30′00.4″N 90°30′01.2″W',
  'N 27 30.007 W 90 30.020',
  '27 30.007 N, 90 30.020 W',
  "90°30'01.2\"W 27°30'00.4\"N",
  '27,50012; -90,50034',
  '27 30 0.4 90 30 1.2',
  '27.5 20',
  '95, 10',
  'hello',
];
table(tries.map(t => { const r = parseCoords(t); return [t, r ? r.lat : '✗', r ? r.lng : '✗']; }), ['Typed', 'Latitude', 'Longitude']);
```

A plain list of six numbers with no letters, like `27 30 0.4 90 30 1.2`, is read as north and east, since nothing says otherwise. Writing the letters, or a minus sign on the longitude, avoids that.

## Writing them back

Once pinned, the status line shows the position both ways: decimal to 6 places (about 10 cm) with [[fmtDec]], and degrees, minutes and seconds to a tenth of a second (about 3 m) with [[fmtDMS]]. Rounding can produce 60.0 seconds, which has to be carried into the minutes:

```try
id: dms
title: Decimal to degrees, minutes and seconds, and back
kind: logic
show: fmtDMS
pull: parseCoords, fmtDec
ideas: Show hundredths of a second: change `* 600) / 10` to `* 6000) / 100` and `toFixed(1)` to `toFixed(2)`, and see the round trip get closer | Remove the carry (the `if (s >= 60)` block) and look at the third line
---
const spots = [[27.50012, -90.50034], [-40.12345, -130.54321], [27.0166652, -90.9999999], [0, 0]];
table(spots.map(([a, b]) => { const s = fmtDMS(a, b), back = parseCoords(s); return [fmtDec(a, b), s, back ? fmtDec(back.lat, back.lng) : '✗']; }), ['Decimal', 'fmtDMS', 'Read back']);
```
