---
title: The prayers and their translations
summary: Where the prayers come from, how each is filled in for the person, the two English Bibles and the Vulgate, and the Latin.
shots: 390-light-7-prayers-latin
---
The words live in [[data]], apart from the code: [[data/0010-prayer-texts-english.js]], [[data/0020-prayer-texts-latin.js]] and [[data/0030-scripture.js]]. To change a prayer's wording, change its text there; nothing else needs to know.

## Where they come from

| Prayer | Source |
|---|---|
| Eternal Rest (*Requiem aeternam*) | The traditional versicle and response for the dead |
| The prayer for the person (*Inclina, Domine*) | Roman Missal, Mass for a deceased man or woman |
| For all the faithful departed (*Fidelium, Deus*) and *Absolve* | Roman Missal |
| For a father or mother (*Deus, qui nos patrem et matrem*) | Roman Missal, for deceased parents |
| Out of the Depths (*De profundis*, Psalm 129/130) | The psalm for the dead |
| St. Gertrude's prayer | The prayer for the holy souls attributed to St. Gertrude |
| Our Father, Hail Mary, Hail Holy Queen, Sign of the Cross | The usual texts |
| *May they rest in peace*; *Jesus, Mary, and Joseph…* | Traditional closing ejaculations |

**Readings**: seven short passages on the resurrection and prayer for the dead (John 11, Job 19, Wisdom 3, Romans 14, 1 Thessalonians 4, 2 Maccabees 12, Revelation 21), one a day in turn ([[readIdx]]), or chosen from the menu. Each comes in the Douay-Rheims or the World English Bible (both public domain), chosen in the settings, and in the Vulgate when praying in Latin.

## Filled in for the person

The texts have blanks: `{him}`, `{he}`, `{his}`, `{servant}`, `{name}`, and in Latin `{ei}`, `{famuli}`, `{rq}`. [[words]] chooses the words for whoever the prayers are for, and [[fill]] puts them in:

```try
id: fill
title: One prayer, three people
kind: rules
show: words, fill
pull: PRAYERS, PRAYERS_LA, lovedById
cut: state, prayCtx
ideas: Add a fourth person to `state.loved` with `sex: 'f'` and pray for her | Put a typo in the text, like `{hym}`, and see it left showing rather than vanishing | Try the Latin: use `PRAYERS_LA.eternalRest[0]`
---
var state = { loved: [ { id: 'a', name: 'Rose Example', sex: 'f' }, { id: 'b', name: 'Joseph Sample', sex: 'm' } ] };
var prayCtx = { id: null };
const rows = [];
for (const id of ['a', 'b', null]) {
  prayCtx = { id };
  const who = id ? lovedById(id).name : 'All the faithful departed';
  rows.push([who, fill(PRAYERS.eternalRest.join(' ')), fill(PRAYERS_LA.eternalRest.join(' '))]);
}
table(rows, ['Praying for', 'English', 'Latin']);
```

An unknown blank is left as it is, so a typing mistake in a prayer shows up rather than quietly disappearing.

## Who says what

With **V. | R.** in the settings, the leader's lines or everyone's are shown in bold ([[rh]]): a line starting `V.` is the leader's, `R.` everyone's; the Our Father and Hail Mary pass to everyone at "Give us" and "Holy Mary"; the priestly prayers (for the person, the parents, all the faithful) are the leader's.

## The Latin

!shot 390-light-7-prayers-latin | The prayers in Latin

The Latin texts are the Church's own for the Missal prayers, the psalm, the Vulgate readings and the common prayers. Three were made for the app, and the data file says where each comes from: St. Gertrude's prayer, known only in English, translated; the parents' prayer put into the singular from the Missal's form for both parents; and *Iesu, Maria, Ioseph, vos amamus; salvate animas*, a rendering of the English.
