/* GPS helpers: accuracy in feet, whether location works, and its error messages */
const fmtAcc = m => `±${Math.max(1, Math.round(m * 3.28084))} ft`;
const geoOK = () => 'geolocation' in navigator;
function geoErr(e) {
  return e && e.code === 1
    ? 'Location is turned off for this app. Allow location in your phone’s settings (Safari or Chrome → Location) to pin and find graves.'
    : 'Your location couldn’t be found. Step into the open, away from trees, and try again.';
}
