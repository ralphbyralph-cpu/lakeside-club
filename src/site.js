{
  const $ = i => document.getElementById(i), menu = $('menu');
  $('open').onclick = () => menu.showModal();
  $('shut').onclick = () => menu.close();
  const reel = $('reel');
  if (reel) {
    const go = n => reel.scrollBy({ left: n * (reel.firstElementChild.offsetWidth + 18), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    $('prev').onclick = () => go(-1); $('next').onclick = () => go(1);
    reel.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(d) } };
  }
  // Sunrise and sunset at the club, worked out on the page.
  const sun = rise => {
    const R = Math.PI / 180, lat = 48, lon = -114.22, J = Math.round(Date.now() / 864e5 + 2440587.5 - 2451545 + lon / 360) - lon / 360;
    const M = (357.5291 + 0.98560028 * J) % 360, L = (M + 1.9148 * Math.sin(M * R) + 0.02 * Math.sin(2 * M * R) + 282.9372) % 360;
    const noon = 2451545 + J + 0.0053 * Math.sin(M * R) - 0.0069 * Math.sin(2 * L * R), dec = Math.asin(Math.sin(L * R) * Math.sin(23.44 * R));
    const w = Math.acos((Math.sin(-0.833 * R) - Math.sin(lat * R) * Math.sin(dec)) / (Math.cos(lat * R) * Math.cos(dec))) / R;
    return new Date((noon + (rise ? -w : w) / 360 - 2440587.5) * 864e5).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Denver' });
  };
  // Today's date at the club, such as December 29th, 2026.
  const date = d => {
    const [month, day, year] = ['month', 'day', 'year'].map(k => d.toLocaleDateString('en-US', { [k]: k === 'month' ? 'long' : 'numeric', timeZone: 'America/Denver' }));
    const end = day > 3 && day < 21 ? 'th' : ['th', 'st', 'nd', 'rd'][day % 10] || 'th';
    return `${month} ${day}${end}, ${year}`;
  };
  document.querySelectorAll('[data-date]').forEach(e => e.textContent = date(new Date()));
  document.querySelectorAll('[data-sun]').forEach(e => e.textContent = sun(e.dataset.sun === 'rise'));
}
