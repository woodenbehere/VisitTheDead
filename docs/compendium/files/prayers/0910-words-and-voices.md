---
title: The person's words, V. and R., and settings
summary: Filling in the name and him / her / them, showing the leader's or everyone's part in bold, the Bible choice, and the settings pop-up.
---
@@ ^
**`words()`**: the words for the person prayed for:

| | One man | One woman | All the faithful departed |
|---|---|---|---|
| him / he / his | him / he / his | her / she / her | them / they / their |
| servant | servant | handmaid | servants |
| Latin *ei*, *famuli*, *rq* | *ei*, *famuli tui*, *Requiescat* | *ei*, *famulae tuae*, *Requiescat* | *eis*, (none), *Requiescant* |

`one` says whether it's one person, and `l` is the loved one.

@@ fill
**`fill(t)`** replaces each `{word}` in a prayer with the right word. An unknown blank is left as it is, so a typo in a prayer shows up rather than vanishing. The chapter [[prayers-and-translations|The prayers and their translations]] has a live example.

@@ ROLE_SPLIT
**`ROLE_SPLIT`**: where the Our Father and Hail Mary pass from the leader to everyone ("Give us…", "Holy Mary…").

@@ rh
**`rh(key, text)`** marks who says what, for the **V. | R.** setting:

- a line starting `V.` is the leader's, up to an ` R.` in the same line, which is everyone's;
- a line starting `R.` is everyone's;
- the Our Father and Hail Mary split at `ROLE_SPLIT`;
- `leader` texts are the leader's alone (the priestly prayers: the prayer for the person, for the parent, for all the faithful);
- everything else is said together.

The text goes through [[esc]].

@@ paraR
**`paraR(key, arr)`**: a prayer as paragraphs, one per item.

@@ role
**`role`**: `leader`, `all` or none: which parts are bold.

@@ applyRole
**`applyRole()`** sets the class on the prayers that makes those parts bold, and lights the right button.

@@ setRole
**`setRole(r)`**: tapping the lit button turns bold off again. A toast says what's bold.

@@ bible
**`bible`**: `dr` (Douay-Rheims) or `web` (World English Bible), remembered.

@@ BK
**`BK()`**: which Bible text to show: the Vulgate in Latin, otherwise the chosen English one.

@@ applyBible
**`applyBible()`**: in Latin the Bible buttons hide and a note says Latin always uses the Vulgate.

@@ setPop
**`setPop(open)`** opens or closes the settings pop-up under the gear.

@@ "$('settingsBtn').addEventListener"

@@ "document.addEventListener('click', e => {"
Tapping anywhere else closes it.
