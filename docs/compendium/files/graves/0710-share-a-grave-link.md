---
title: Sharing one grave by link
summary: Share with family: a message with the exact spot and a link that adds the grave to someone else's Visit the Dead.
---
For a single grave there's a lighter way to share than the family file ([[sharing]]): a message that anyone can read, with a link that adds the grave in one tap for someone who has the app.

@@ ^
**`b64u(s)`** turns text (any language, accents included) into URL-safe Base64: `+` and `/` become `-` and `_`, and the `=` padding is dropped, so it can sit in a link.

@@ unb64u
**`unb64u(s)`** turns it back.

@@ shareLoved
**`shareLoved(l)`** makes the message:

```
Rose Example (1931 – 2015)
Sample Memorial Gardens, Section B, Row 4
Exact grave: https://www.google.com/maps?q=27.5001200,-90.5003400
Add to Visit the Dead: https://woodenbehere.github.io/VisitTheDead/#add=eyJu…
Eternal rest grant unto her, O Lord.
```

The `#add=` part holds the person's details (name, sex, relationship, dates, cemetery, plot, notes and the pin), with short keys to keep the link short. Photos aren't included: they'd make the link far too long.

It uses the phone's share sheet when there is one (text, email, WhatsApp…), or copies the message. Cancelling the share sheet does nothing. When the app is opened as a file rather than from the web, the link points to the published app.

@@ checkHashImport
**`checkHashImport()`** runs after the app unlocks. If the page was opened with `#add=…`, it removes that from the address (so a reload doesn't ask again) and reads the details into the same form a family file uses. Then it treats them the same way as **Add from a family file**:

- **Already in your list** (a date or the grave agrees, [[sureSame]]): nothing new opens their page with a toast; otherwise a [[confirmBox]] offers to **Fill in** just what's missing ([[fillsFor]], [[fillLoved]]). Nothing you've entered is changed.
- **Not yet**: "Add Rose Example?" with the cemetery and whether the grave is pinned; if someone of the same name is already in the list (with no dates to compare), it says this adds a separate person. **Add** makes the new loved one with every field checked and trimmed ([[newLovedFrom]]) and opens their page.
