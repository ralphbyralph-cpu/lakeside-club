// Everything the board changes lives here. Edit, then run: node build.mjs
export const OFFICE = { name: 'Western Mountains Property Management', phone: '406-257-1302', email: 'dawn@westernmountains.com', street: '33 Hunter Circle, Suite 1', city: 'Kalispell, MT 59901', mail: 'PO Box 9365, Kalispell, MT 59904' };
export const PAY = 'https://www.paylease.com/index_out.php?pm_id=132319577';

// { name: 'Jane Doe', role: 'President', term: '2026 to 2028' }
export const BOARD = [];
// { date: '2027-01-20', time: '6:00 PM', title: 'Board meeting', place: '201 Bills Road, Lakeside' }
export const MEETINGS = [
  { date: '2026-09-18', time: '4:00 to 6:00 PM', title: 'Special meeting', place: '201 Bills Road, Lakeside' }
];
// { date: '2027-01-05', kind: 'Lost and found pets', title: 'Found: gray cat', text: '...' }  Notices drop off after 30 days.
export const NOTICES = [];

const WP = 'https://lakesideclub.net/wp-content/uploads/';
// file = our copy in public/files, old = where WordPress had it (used for redirects)
export const DOCS = [
  ['Governing documents', 'Bylaws', 'Signed copy', 'bylaws', '2026/08/eagles-crest-signed-bylaws-2'],
  ['Governing documents', 'Articles of Incorporation', '', 'articles-of-incorporation', '2026/08/articles-of-incorporation-2'],
  ['Governing documents', 'Road easement', '', 'road-easement', '2026/08/road-easement-2'],
  ['Governing documents', 'Enforcement and fine schedule', 'Adopted Sep 18, 2026', 'fine-schedule', '2026/09/HPSCAN_20260914193218039_2026-09-14_193436705'],
  ['Covenants (CC&Rs)', 'Fifth Amended and Restated, version 2', '', 'ccrs-fifth-amended-restated-v2', '2026/08/fifth-amended-and-restated-ccrs.pdf-v2-2'],
  ['Covenants (CC&Rs)', 'Fifth Amended', '', 'ccrs-fifth-amended', '2026/08/fifth-amended-ccrs-2'],
  ['Covenants (CC&Rs)', 'Fourth Amended and Restated', '', 'ccrs-fourth-amended-restated', '2026/08/fourth-amended-and-restated-ccrs-2'],
  ['Covenants (CC&Rs)', 'Third Amended and Restated', 'Recorded Mar 19, 2021', 'ccrs-third-amended-restated-2021', '2026/08/third-amended-and-restated-ccrs-recorded-03.19.21-2'],
  ['Covenants (CC&Rs)', 'First Amendment to the Second, with Road Users Agreement', 'Feb 27, 2018', 'ccrs-second-first-amendment-2018', '2026/10/20180227-First-Amendment-to-the-Second-Amended-and-Restated-Declaration-of-CCRs-with-Road-Users-Agreement'],
  ['Covenants (CC&Rs)', 'Second Amended and Restated, with Road Users Agreement', 'Dec 11, 2006', 'ccrs-second-amended-restated-2006', '2026/10/20061211-Second-Amended-and-Restated-Declaration-of-CCRs-and-Restrictions-with-Road-Users-Agreement'],
  ['Building forms', 'Building guidelines letter', 'Jul 25, 2026', 'building-guidelines-letter', '2026/09/Updated-Building-Guildelines-Cover-Letter-7.25.26'],
  ['Building forms', 'Application forms', 'Forms 1 to 5', 'building-application', '2026/09/Building-Application-Forms'],
  ['Building forms', 'Design review checklist', '', 'design-review-checklist', '2026/09/Design-Review-Guidelines-Checklist'],
  ['Building forms', 'New build timeline', '', 'build-timeline', '2026/09/ARC-Build-timeline-2021.3-1']
].map(([group, name, note, file, old]) => ({ group, name, note, file, old: WP + old + '.pdf' }));
