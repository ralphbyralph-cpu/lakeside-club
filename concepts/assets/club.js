// Shared facts for all three concepts, taken from lakesideclub.net on Dec 29, 2026.
const UP = 'https://lakesideclub.net/wp-content/uploads/';
const DOCS = [
  { g: 'Governing documents', n: 'Bylaws', d: 'Signed', u: UP + '2026/08/eagles-crest-signed-bylaws-2.pdf' },
  { g: 'Governing documents', n: 'Articles of Incorporation', d: '', u: UP + '2026/08/articles-of-incorporation-2.pdf' },
  { g: 'Governing documents', n: 'Enforcement and fine schedule', d: '2026', u: UP + '2026/09/HPSCAN_20260914193218039_2026-09-14_193436705.pdf' },
  { g: 'Governing documents', n: 'Road easement', d: '', u: UP + '2026/08/road-easement-2.pdf' },
  { g: 'Covenants (CC&Rs)', n: 'Fifth Amended and Restated, version 2', d: '', u: UP + '2026/08/fifth-amended-and-restated-ccrs.pdf-v2-2.pdf' },
  { g: 'Covenants (CC&Rs)', n: 'Fifth Amended', d: '', u: UP + '2026/08/fifth-amended-ccrs-2.pdf' },
  { g: 'Covenants (CC&Rs)', n: 'Fourth Amended and Restated', d: '', u: UP + '2026/08/fourth-amended-and-restated-ccrs-2.pdf' },
  { g: 'Covenants (CC&Rs)', n: 'Third Amended and Restated', d: 'Recorded Mar 19, 2021', u: UP + '2026/08/third-amended-and-restated-ccrs-recorded-03.19.21-2.pdf' },
  { g: 'Covenants (CC&Rs)', n: 'First Amendment to the Second, with Road Users Agreement', d: 'Feb 27, 2018', u: UP + '2026/10/20180227-First-Amendment-to-the-Second-Amended-and-Restated-Declaration-of-CCRs-with-Road-Users-Agreement.pdf' },
  { g: 'Covenants (CC&Rs)', n: 'Second Amended and Restated, with Road Users Agreement', d: 'Dec 11, 2006', u: UP + '2026/10/20061211-Second-Amended-and-Restated-Declaration-of-CCRs-and-Restrictions-with-Road-Users-Agreement.pdf' },
  { g: 'Building and design review', n: 'Building guidelines cover letter', d: 'Jul 25, 2026', u: UP + '2026/09/Updated-Building-Guildelines-Cover-Letter-7.25.26.pdf' },
  { g: 'Building and design review', n: 'Design review checklist', d: '', u: UP + '2026/09/Design-Review-Guidelines-Checklist.pdf' },
  { g: 'Building and design review', n: 'Building application forms', d: '', u: UP + '2026/09/Building-Application-Forms.pdf' },
  { g: 'Building and design review', n: 'Build timeline', d: '', u: UP + '2026/09/ARC-Build-timeline-2021.3-1.pdf' }
];
const PAY = 'https://www.paylease.com/index_out.php?pm_id=132319577';
// Sunrise and sunset at the club, worked out on the page (no service needed).
function sun(rise, day = new Date()) {
  const R = Math.PI / 180, lat = 48, lon = -114.22;
  const n = Math.round(day / 864e5 + 2440587.5 - 2451545 + lon / 360);
  const J = n - lon / 360, M = (357.5291 + 0.98560028 * J) % 360;
  const C = 1.9148 * Math.sin(M * R) + 0.02 * Math.sin(2 * M * R);
  const L = (M + C + 282.9372) % 360, tr = 2451545 + J + 0.0053 * Math.sin(M * R) - 0.0069 * Math.sin(2 * L * R);
  const dec = Math.asin(Math.sin(L * R) * Math.sin(23.44 * R));
  const w = Math.acos((Math.sin(-0.833 * R) - Math.sin(lat * R) * Math.sin(dec)) / (Math.cos(lat * R) * Math.cos(dec))) / R;
  const t = new Date((tr + (rise ? -w : w) / 360 - 2440587.5) * 864e5);
  return t.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Denver' });
}
document.querySelectorAll('[data-sun]').forEach(e => e.textContent = sun(e.dataset.sun === 'rise'));
