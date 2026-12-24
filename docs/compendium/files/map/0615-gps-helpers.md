---
title: GPS helpers
summary: GPS accuracy in feet, whether this browser can find the location, and what to say when it can't.
---
@@ ^
**`fmtAcc(m)`**: a GPS accuracy (in metres, as the browser gives it) in feet: "±13 ft". Never less than ±1.

@@ geoOK
**`geoOK()`**: whether the browser can find the location at all.

@@ geoErr
**`geoErr(e)`**: what to tell the user. If location is turned off for the app (error code 1), how to turn it on; otherwise, to step into the open, away from trees, and try again (GPS struggles under tree cover, which cemeteries often have).
