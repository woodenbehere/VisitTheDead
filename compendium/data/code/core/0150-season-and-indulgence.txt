/* All Souls, the Holy Souls octave and the November indulgence note */
/* ---------- the season: All Souls and the Holy Souls octave (Nov 1–8) ---------- */
function season(d) {
  d = d || new Date();
  const m = d.getMonth() + 1,
    day = d.getDate();
  if (m === 11 && day === 2)
    return { key: 'allsouls', title: 'All Souls’ Day', why: 'The Commemoration of All the Faithful Departed' };
  if (m === 11 && day >= 1 && day <= 8)
    return { key: 'octave', title: 'Holy Souls Octave', why: `Day ${day} of 8 · November 1–8` };
  if (m === 11)
    return { key: 'nov', title: 'Month of the Holy Souls', why: 'November is given to prayer for the dead' };
  return null;
}
const INDUL_TEXT = `<b>A gift for the souls in purgatory</b>The Church grants a plenary indulgence, applicable only to the souls in purgatory, to the faithful who devoutly visit a cemetery and pray, even only mentally, for the departed on each day from November 1 to 8, under the usual conditions (sacramental Confession, Holy Communion, prayer for the Holy Father’s intentions, and freedom from attachment to sin). On any other day of the year the visit gains a partial indulgence. In some years the Apostolic Penitentiary extends the November days to the whole month; your parish or diocese will announce it.`;
