---
title: Adding or editing a loved one
summary: The form's variables, the relationship menu, and opening the form filled in, with its map placed sensibly.
shots: 390-light-4-edit-pin
---
The form that adds a loved one or edits one. Pinning is in [[graves/0722-pin-the-grave.js]]; the photo and Save in [[graves/0724-headstone-photo-and-save.js]].

@@ ^
The form's state: who's being edited (`null` when adding), the pin being placed (`editPin`: `lat`, `lng` and GPS accuracy `acc`), the map, the pin marker and the accuracy circle, a new photo or a request to remove the old one, and the GPS watch while **Use my location** is running.

@@ "$('fRel').innerHTML"
The relationship menu, from [[RELATIONS]].

@@ "$('fRel').onchange"
Choosing a relationship sets **Pray for** to Him or Her where the relationship says (Father → Him, Aunt → Her); Cousin, Friend, Godparent and Other leave it as it was.

@@ openEdit
**`openEdit(id)`** fills the form: the title ("Add a loved one" or "Edit Rose Example"), every field, the pin, and the photo (or a note that the saved photo is missing). It closes the loved one's page under it and shows the form scrolled to the top.

@@ openEdit / loadLeaflet().then
The map is made once Leaflet has loaded, and reused for every later edit. Tapping the map places the pin. Where the map starts:

| Situation | Map |
|---|---|
| Editing someone already pinned | Their pin, zoomed right in (level 20) |
| Others are pinned | The last pinned grave, at level 17: new graves are usually in the same cemetery |
| Nothing pinned yet | The whole United States |

A map made in a hidden pop-up measures itself wrongly, so `invalidateSize` runs once it's shown.
