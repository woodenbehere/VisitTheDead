---
title: Sharing with family, and backups
summary: Three ways data leaves the phone: one grave by link, loved ones by family file, and everything by backup.
shots: 390-light-14-share
---
Everything stays on the phone unless you send it. There are three ways, each carrying a different amount:

| | One grave by link | Family file | Backup |
|---|---|---|---|
| Made with | **Share with family** on a loved one's page | **Share loved ones** in the footer | **Save a backup** |
| Holds | One person and the pin | The people you tick, their pins, optionally headstone photos | Everything: people, visits, reflections, achievements, every photo |
| Not included | Photos, visits | Visits, prayers, reflections | n/a |
| On the other phone | Tap the link: "Add Rose Example?" | **Add from a family file** | **Restore a backup** replaces everything, after asking; **Bring back missing photos** takes only lost photos |

## One grave by link

The message reads well on its own (the name, years, cemetery and plot, a Google Maps link to the exact spot), and ends with a link that adds the grave to someone's Visit the Dead in one tap. The person's details ride in the link after `#add=`, written as URL-safe Base64 ([[shareLoved]], [[checkHashImport]]). If the person is already in the other phone's list, the link only offers to fill in what's missing, the same as a family file.

## The family file

!shot 390-light-14-share | Share loved ones: choosing made-up people to send

A small JSON file, `{ app: 'visit-the-dead-loved-ones', loved: [...] }`, with only the fields in [[LOVED_FIELDS]]: no ids, so the other phone gives each person its own. Notes *are* included, so it's worth a glance before sending ([[sharing/1200-share-loved-ones.js]]).

On the other phone, **Add from a family file** lists the people. Someone already there is matched, and only what's missing is filled in: a pin, a headstone photo, the cemetery, the plot, the dates. Nothing already there is changed ([[findSame]], [[fillsFor]]). A match on the name alone, with no dates or grave to compare, might be a different relative of the same name, so it's left unticked with a note ([[sureSame]]).

```try
id: merge
title: Matching people from a family file
kind: rules
show: findSame, sureSame, fillsFor, datesAgree, samePin, sameName
pull: hasPin, distM, validDay, filePin
cut: state
ideas: Make the match stricter: in findSame, delete the samePin check at the end, and Joseph no longer matches Joe | Give the last Rose in the file the date `'2015-03-02'` and see her match instead | Give Joe Sample a date of death in the list and see the name-only match become sure
---
var state = { loved: [
  { id: 'a', name: 'Rose Example', died: '2015-03-02', cemetery: 'Sample Memorial Gardens', photo: false },
  { id: 'b', name: 'Joe Sample', died: '', lat: 27.50020, lng: -90.50040, photo: true },
] };
const incoming = [
  { name: 'rose  example', died: '2015-03-02', lat: 27.50012, lng: -90.50034, plot: 'Section B' },
  { name: 'Joseph Sample', lat: 27.50021, lng: -90.50041, born: '1940-06-01' },
  { name: 'Clara Example', cemetery: 'Example Parish Cemetery' },
  { name: 'Rose Example', died: '1990-01-01' },
  { name: 'Joe Sample', died: '1988-09-14' },
];
table(incoming.map(p => { const m = findSame(p); return [p.name, m ? m.name + (sureSame(m, p) ? '' : ' (name only: left unticked)') : '(new person)', m ? fillsFor(m, p).join(', ') || 'nothing new' : 'added']; }), ['In the file', 'Matches', 'Fills in']);
```

Every field from a file is checked and trimmed before it's saved (dates must look like dates, names are cut to 120 characters), so a damaged or hand-edited file can't put odd values into the app.

## Backups

**Save a backup** writes one file, `visit-the-dead-backup-<date>.json`, with all of `state` and every photo turned into text ([[app/1300-backup-and-restore.js]]). **Restore a backup** says exactly what it will replace and asks first; it then replaces everything, photos included. A family file chosen by mistake is sent to **Add from a family file** instead, and a full backup chosen under **Add from a family file** offers only its people.

With many photos a backup can be large, since each photo is written out as text (about a third bigger than the photo itself). It's built a photo at a time, so even a long album doesn't need the whole file in memory as one piece of text, and the toast says how big it came out.

**Bring back missing photos** reads a backup and restores only the photos this phone has lost, keeping everything else, visits and photos added since included ([[app/1305-bring-back-photos.js]]). The home page shows how many photos aren't in a backup yet, until the next backup.
