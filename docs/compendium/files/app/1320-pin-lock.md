---
title: The PIN lock
summary: The optional 4-digit PIN: creating, entering and changing it; Lock now; Clear history; Forgot PIN.
shots: 390-light-15-pin
---
The PIN keeps others from casually opening the page on a shared phone. It isn't encryption: the data on the phone isn't scrambled, and the hash below is quick to try all 10,000 PINs against. See [[pin-and-offline|The PIN, installing and working offline]].

@@ ^
**`pinRec`**: `{ salt, hash }`, or `null` with no PIN. The PIN itself is never saved.

@@ "try {"

@@ h53
**`h53(str)`**: a quick 53-bit hash (cyrb53): two 32-bit mixes of every character, combined, written in base 36.

@@ hashPin
**`hashPin(pin, salt)`**: the hash of the salt, the PIN and a fixed word. The random salt means two phones with the same PIN store different hashes.

@@ lockMode
The keypad's state: **`lockMode`** (`enter`, `create`, `confirm`, `change` or `clear`), the digits so far (`entry`), the first try of a new PIN (`firstPin`) and wrong tries (`fails`).

@@ wrapEl
**`wrapEl`**: the page behind the lock, made `inert` while locked so nothing behind can be tapped or read aloud.

@@ setLockText
**`setLockText(title, msg, err)`**: the title and message, red for a warning.

@@ drawDots
**`drawDots()`**: the four dots, filled as digits are entered.

@@ lock
**`lock(mode)`**: shows the PIN screen. It first closes the walk-to-the-grave screen, stops watching the GPS and closes every sheet. **Cancel** appears only where backing out makes sense (changing, clearing, or creating an optional PIN).

@@ unlock
**`unlock()`** hides it, and then checks for a shared-grave link waiting in the address ([[checkHashImport]]).

@@ bad
**`bad(msg)`**: shakes the dots, clears them, shows the message.

@@ clearAll
**`clearAll()`**: empties everything: loved ones, visits, reflections, achievements, prayer progress and photos.

@@ submitPin
**`submitPin()`** runs 140 ms after the fourth digit (so the last dot shows):

| Mode | Right PIN | Wrong PIN |
|---|---|---|
| enter | unlock | "Incorrect PIN" (after 3: "Take your time.") |
| change | choose a new PIN | same |
| clear | delete everything | "Nothing was deleted." |
| create → confirm | saved if both match | "Those didn't match", start again |

@@ press
**`press(k)`**: a digit or delete.

@@ "$('keypad')"

@@ "document.addEventListener("
A keyboard works too: digits and Backspace, only while the PIN screen is up.

@@ "$('lockCancel')"

@@ "$('lockNowBtn')"
**Lock now**: with no PIN, offers to set one first.

@@ "$('clearHistBtn')"
**Clear history**: with a PIN, it must be entered; without, a [[confirmBox]] asks first. Nothing to clear says so.

@@ "$('changePinBtn')"

@@ forgotPin
**`forgotPin()`**: a forgotten PIN can't be recovered. The footer offers **Keep trying** or **Erase and start over**, which removes the PIN and everything saved.

@@ resetFoot
**`resetFoot()`** puts **Forgot PIN?** back.

@@ bindForgot

@@ "bindForgot();"
