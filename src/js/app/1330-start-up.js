/* Relocking, new day, and starting the app */
// lock again after 2 minutes in the background (when a PIN is set); redraw when a new day has begun
let hiddenAt = 0,
  shownDay = todayK();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    hiddenAt = Date.now();
    return;
  }
  if (shownDay !== todayK()) {
    shownDay = todayK();
    calMonth = null;
    render();
  }
  if (hiddenAt && Date.now() - hiddenAt > 120000 && $('lockScreen').hidden && pinRec) lock();
});
setInterval(() => {
  if (shownDay !== todayK()) {
    shownDay = todayK();
    calMonth = null;
    render();
  }
}, 60000);
evalBadges(false);
render();
if (pinRec || REQUIRE_PIN) lock();
else unlock();
$('noJsNote').hidden = true;
/* ---------- installable app support ---------- */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
try {
  navigator.storage && navigator.storage.persist && navigator.storage.persist();
} catch (e) {}
setTimeout(migratePhotos, 1500);
