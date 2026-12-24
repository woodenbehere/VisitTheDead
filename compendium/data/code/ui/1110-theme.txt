/* Auto / Light / Dark */
/* ---------- theme ---------- */
const THEMES = ['auto', 'light', 'dark'];
let theme = 'auto';
try {
  theme = localStorage.getItem(THEME_KEY) || 'auto';
} catch (e) {}
function applyTheme() {
  if (theme === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', theme);
  $('themeBtn').textContent = theme === 'auto' ? 'Auto' : theme === 'light' ? 'Light' : 'Dark';
}
$('themeBtn').onclick = () => {
  theme = THEMES[(THEMES.indexOf(theme) + 1) % 3];
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {}
  applyTheme();
};
applyTheme();
