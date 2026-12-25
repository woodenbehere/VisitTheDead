---
title: Pinning the grave
summary: The draggable pin and its accuracy circle, typed coordinates, the status line, and Use my location at the headstone.
shots: 390-light-4-edit-pin
---
Three ways to pin the exact grave, which can be mixed: stand at the headstone and use the phone's GPS, type the coordinates, or tap and drag on the map.

@@ ^
**`placeEditMarker()`** puts the gold pin where `editPin` says, making it the first time. The pin can be dragged; letting go moves the grave there. When the position came from GPS, a faint blue circle shows how sure it is (its accuracy radius).

@@ setEditPin
**`setEditPin(lat, lng, acc, fromTap, msg)`** moves the pin from a tap, a drag or typed coordinates, stopping any GPS search in progress, and says what happened.

@@ applyCoord
**`applyCoord()`**: **Set pin** (or Enter) reads the **Coordinates** field with [[parseCoords]]. Empty or unreadable text gets a clear message with two examples (a made-up spot out at sea, also used in the field's placeholder and help line); good text moves the pin, zooms the map right in, and closes the phone's keyboard.

@@ "$('coordBtn')"

@@ "$('fCoord').addEventListener('keydown'"

@@ syncCoord
**`syncCoord()`** keeps the field showing the pin's position as decimal, except while you're typing in it.

@@ pinStatus
**`pinStatus(msg)`**: the line under the map: what happened, then the position in decimal (bold) and degrees-minutes-seconds, or how to pin when there's no pin yet. **Remove pin** shows only when there's a pin.

@@ stopPinWatch
**`stopPinWatch()`** stops following the GPS and puts the button back to **Use my location**.

@@ "$('pinHereBtn').onclick"
**Use my location** at the headstone. GPS improves over the first seconds, so instead of taking the first position it **watches**:

1. Each new position that's at least as accurate as the best so far becomes the pin, and the map zooms in to it.
2. The status line shows the current precision in feet: "very good" at 5 m or better, "good, still improving" to 12 m, otherwise "waiting for a closer fix".
3. It stops by itself when the precision reaches 3 m (about 10 ft), or after 45 seconds. Meanwhile the button reads **Use this spot**, and tapping it takes the best position so far.

Phone GPS is rarely better than 3–5 m, so after a fix it's worth dragging the pin onto the stone on the satellite view.

@@ "$('pinClearBtn')"
**Remove pin** clears it (saved when you tap Save).
