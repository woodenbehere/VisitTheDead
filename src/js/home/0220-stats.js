/* The Your Visits numbers */
/* ---------- stats ---------- */
function drawStats(st) {
  const box = (n, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${num(n)}</b><span>${l}</span></div>`;
  $('stats').innerHTML =
    box(st.today, 'Today', true) +
    box(st.cur, st.cur === 1 ? 'Day in a row' : 'Days in a row') +
    box(st.longest, 'Longest streak') +
    box(st.visits, st.visits === 1 ? 'Grave visit' : 'Grave visits') +
    box(st.total, st.total === 1 ? 'Prayer offered' : 'Prayers offered') +
    box(st.photos, st.photos === 1 ? 'Photo kept' : 'Photos kept');
}
