---
title: Typed coordinates
summary: Reading a grave's coordinates in decimal, degrees-minutes-seconds or degrees and decimal minutes, and writing them back both ways.
shots: 390-light-4-edit-pin
---
The **Coordinates** field under the map in Add/Edit takes the grave's position in whatever form someone has it: from a cemetery's records, a findagrave page, or another app. The chapter [[coordinates|Typing coordinates]] has a live example that feeds it many inputs.

@@ ^
**`parseCoords(str)`** reads latitude then longitude, and returns `{ lat, lng }` or `null`.

1. **Tidy**: capitals; curly and prime quote marks become plain `'` and `"`; a decimal comma between digits (`27,50`) becomes a point.
2. **Split into tokens**: hemisphere letters (`N S E W`) and numbers (with a minus sign); everything else (`°`, `'`, `"`, commas, spaces) only separates them.

@@ parseCoords / const groups
3. **Group the numbers into two coordinates.** If the text starts with a letter (`N27.5 W90.5`), each letter starts a group; otherwise each letter ends one (`27.5N 90.5W`). With no letters at all, the numbers are split in half: 2 numbers (decimal), 4 (degrees and minutes) or 6 (degrees, minutes, seconds).

@@ parseCoords / const val
4. **Each group to degrees**: degrees + minutes ÷ 60 + seconds ÷ 3600. Negative when the degrees had a minus sign or the letter is S or W. Minutes and seconds must be under 60, and only the last number may have a decimal part (so `27.5 20` is refused rather than guessed at).
5. **Which is which**: normally latitude first, but if the first group is marked E or W (or the second N or S), they're swapped, so `90°30′W 27°30′N` works too.
6. **Check**: latitude within ±90°, longitude within ±180°, rounded to 7 decimals (about a centimetre).

@@ fmtDMS
**`fmtDMS(lat, lng)`** writes a position as degrees, minutes and seconds to a tenth: `27°30′00.4″N 90°30′01.2″W`. Rounding can make 60.0 seconds, which is carried into the minutes (and 60 minutes into the degrees).

@@ fmtDec
**`fmtDec(lat, lng)`**: decimal, 6 places (about 10 cm): `27.500120, -90.500340`.
