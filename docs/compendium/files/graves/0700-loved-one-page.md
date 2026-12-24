---
title: A loved one's page
summary: The headstone photo, dates and cemetery, a small map of the grave, the buttons, and their visits with photos.
shots: 390-light-3-loved-one
---
Opened by tapping someone in **Your Loved Ones** or their pin on the map.

@@ ^
**`loId`** is whose page is open; `loMap` and `loMarker` are its small map.

@@ openLo
**`openLo(id)`** draws the page, shows it and scrolls to the top.

@@ refreshLo
**`refreshLo()`** redraws the page if it's open: after a photo is added or deleted, a visit edited, and so on.

@@ drawLo
**`drawLo()`** builds the page from top to bottom. If the person no longer exists (removed from another screen), it closes.

@@ drawLo / $('loBody').innerHTML
- The **headstone photo**, if there is one (tap for full screen).
- **Facts**: relationship and dates in full, the cemetery large, the plot, and the notes.
- A **small map** of the pinned grave with its accuracy and the position in decimal and degrees-minutes-seconds; or a note on how to pin it.
- **Buttons**: Pray for (first name); Walk to the grave (only when pinned); Navigate; Mark a visit; Share with family; Edit (and pin the grave).
- **Photos from your visits**: every photo kept with their visits, newest first, each captioned with its date.
- **Visits and prayers**: each with its date and time, whether the prayers were said in the app, its photos and note, and **Edit** and **Delete**.
- At the bottom, **Remove (name) from Visit the Dead**.

@@ drawLo / $('loPray').onclick
Wiring the buttons. **Pray** closes the page and opens the prayers for them; **Navigate** goes to Google Maps ([[navigate]]); **Share** is [[shareLoved]]; **Edit** is [[openEdit]].

@@ drawLo / $('loDel').onclick
**Remove** asks first. It removes the person, their pin and their headstone photo; their visits stay on the calendar (a visit's names are looked up when shown, so a removed person simply drops out of the list).

@@ drawLo / .querySelectorAll('[data-delv]')
**Delete** beside a visit asks first (naming its photos), deletes it, and reopens the page. **Keep it** reopens the page too.

@@ drawLo / if (hasPin(l))
The small map is made once Leaflet has loaded, with dragging and zooming turned off (it's a picture of where the grave is; the full maps are for moving around), and zoomed in to level 19.

@@ "$('loClose')"
