---
title: Achievements
summary: The 28 achievements, how they're worked out afresh from what's saved, and the medals.
shots: 390-light-13-achievement
---
Achievements mark faithfulness, not speed: a visit on All Souls' Day, every day of the Holy Souls octave, every loved one visited. The full list is in [[achievements/0800-achievement-list.js]].

## Worked out afresh, every time

They aren't counted up as you go. After every change, [[earnedDates]] works out from scratch which are earned and *when*, from the visits, pins, photos and reflections; [[evalBadges]] then adds new ones, corrects dates that moved, and removes any no longer earned. So marking a visit for last November, or deleting one entered by mistake, gives the right answer, with the right date on the medal.

| Kind | Example | Earned on |
|---|---|---|
| Firsts | First Visit, Resting Place Found (a pin) | The moment it first happened |
| Counts | 10 Visits, 100 Prayers | The visit that reached the number |
| In a row | 7 Days in a Row, Faithful Each Week | The day the run reached its length |
| Their days | Faithful Remembrance (an anniversary), Birthday Remembered | A grave visit on the day, for that person |
| The Church's year | All Souls' Day, Holy Souls Octave, Month of the Holy Souls, Christmas, Easter Hope | A grave visit on the days ([[season]], [[easterDate]]) |
| Others | Requiem Aeternam (in Latin), None Forgotten, Reflections | As named |

A new achievement pops up with falling petals and **Thanks be to God**; several queue one after another ([[showBadges]]).

!shot 390-light-13-achievement | An achievement earned with made-up visits

## The medals

Each medal is drawn in SVG from a few small pieces ([[MEDAL_ICON]]): a headstone with a cross, candles, a pin, a camera, a heart, a dove, a lily, a star. A number or word under the drawing makes it smaller and moves it up. Locked medals are grey with a small padlock ([[medalSvg]]).

```try
id: medals
title: Every medal, earned and locked
kind: art
show: medalSvg
pull: BADGES, MEDAL_ICON
inputs: Earned = 1 | Locked = 0
ideas: Give the medals a thicker ring: change `r="26.5"` to `r="24"` | Change a label: add `BADGES[6].label = '10!';` above the loop
---
const on = input === 1;
const name = n => { const w = n.split(' '), h = Math.ceil(w.length / 2); return w.length > 1 && n.length > 12 ? [w.slice(0, h).join(' '), w.slice(h).join(' ')] : [n]; };
const cells = BADGES.map((b, i) => `<g transform="translate(${40 + (i % 7) * 80},${40 + Math.floor(i / 7) * 100})">${medalSvg(b, on).replace('<svg', '<svg x="-32" y="-32" width="64" height="64"')}${name(b.name).map((t, j) => `<text y="${45 + j * 11}" text-anchor="middle" font-size="9.5" fill="currentColor">${t}</text>`).join('')}</g>`);
svg(`<svg viewBox="0 0 560 400" width="560">${cells.join('')}</svg>`, { caption: `${BADGES.length} medals` });
```
