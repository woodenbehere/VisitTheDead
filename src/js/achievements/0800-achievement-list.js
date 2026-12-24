/* The list of achievements */
/* =====================================================================
   Achievements
   ===================================================================== */
const B = (id, name, hint, icon, label) => ({ id, name, hint, icon, label });
const BADGES = [
  B('first', 'First Visit', 'Visit the grave of someone you love', 'stone'),
  B('prayed1', 'Eternal Rest', 'Pray the prayers for the dead here for the first time', 'candle'),
  B('pin1', 'Resting Place Found', 'Pin the exact grave of a loved one', 'pin'),
  B('pin5', 'Keeper of Graves', 'Pin five graves', 'pin', '5'),
  B('photo1', 'Held in Memory', 'Keep a photo from a visit', 'camera'),
  B('photo25', 'Album of Visits', 'Keep 25 photos from your visits', 'camera', '25'),
  B('visits10', '10 Visits', 'Visit a grave 10 times', 'stone', '10'),
  B('visits25', '25 Visits', 'Visit a grave 25 times', 'stone', '25'),
  B('visits50', '50 Visits', 'Visit a grave 50 times', 'stone', '50'),
  B('visits100', '100 Visits', 'Visit a grave 100 times', 'stone', '100'),
  B('prayers30', '30 Prayers', 'Offer 30 visits or prayers for the dead', 'candle', '30'),
  B('prayers100', '100 Prayers', 'Offer 100 visits or prayers for the dead', 'candle', '100'),
  B('prayers365', '365 Prayers', 'Offer 365 visits or prayers for the dead', 'candle', '365'),
  B('streak3', '3 Days in a Row', 'Pray for the dead 3 days in a row', 'candles', '3'),
  B('streak7', '7 Days in a Row', 'Pray for the dead 7 days in a row', 'candles', '7'),
  B('streak30', '30 Days in a Row', 'Pray for the dead 30 days in a row', 'candles', '30'),
  B('weeks4', 'Faithful Each Week', 'Visit a grave four weeks in a row', 'stone', '4'),
  B('allLoved', 'None Forgotten', 'Visit every loved one you’ve added (at least two)', 'stones'),
  B('anniv', 'Faithful Remembrance', 'Visit a loved one on the anniversary of their death', 'heart'),
  B('bday', 'Birthday Remembered', 'Visit a loved one on their birthday', 'heartStar'),
  B('allSouls', 'All Souls’ Day', 'Visit a grave on November 2', 'dove'),
  B('octave', 'Holy Souls Octave', 'Visit a cemetery and pray every day from November 1 to 8', 'candles', '1–8'),
  B('november', 'Month of the Holy Souls', 'Pray for the dead every day of November', 'candles', 'Nov'),
  B('christmas', 'Christmas Remembrance', 'Visit a grave between Christmas and New Year’s Day', 'star'),
  B('easter', 'Easter Hope', 'Visit a grave in the week after Easter Sunday', 'lily'),
  B('latin', 'Requiem Aeternam', 'Pray the prayers for the dead in Latin', 'rip'),
  B('refl1', 'First Reflection', 'Write your first reflection', 'starOne'),
  B('refl10', '10 Reflections', 'Write 10 reflections', 'stars3'),
];
