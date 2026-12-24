---
title: Drawing the screen
summary: Change state, then redraw: how render() keeps every card right without tracking what changed.
shots: 390-light-2-home-sample
---
The app follows one simple rule: **change `state`, save, then redraw**. Marking a visit doesn't go looking for the calendar day, the stats and the Today card to update them one by one. It adds the visit ([[addVisit]]), and calls [[render]], which draws the current view again from scratch.

## render()

[[render]] looks at the view ([[setMode]]):

- **Loved ones**: work out [[stats]] once, and pass them to [[drawToday]], [[drawStats]] and [[drawCal]]; draw the list of loved ones.
- **Map**: draw the nearest list and the map's pins ([[drawMainMap]]).
- **Both**: the achievements ([[drawBadges]]).

Each draw function builds its card as one string of HTML and puts it in place with `innerHTML`. A few cards is quick work for a phone, far quicker than a person can notice, and it means no card can ever be left showing something stale.

## Things that keep their place

A few things can't simply be redrawn, because the user is in the middle of them:

- **The prayers sheet** redraws while keeping which sections are open and how far it's scrolled ([[redrawKeepingPlace]]).
- **Maps** aren't rebuilt: their pins are moved or replaced, so the map doesn't flicker or lose its zoom.
- **Photos** are filled in after the HTML is in place ([[hydrate]]): the HTML carries `data-ph="key"`, and the picture's address is looked up from the photo store.

## Taps on redrawn things

Cards that are redrawn often (the calendar, the list of loved ones, the prayer icons) have **one listener on the whole card**, which uses `closest()` to find what was tapped. The buttons inside can be replaced as often as needed without being wired up again.
