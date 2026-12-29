// node build.mjs            writes the site into public/
// node build.mjs <folder>   writes a preview copy with relative links (PDFs point at the current site)
import fs from 'node:fs';
import path from 'node:path';
import { OFFICE as O, PAY, BOARD, MEETINGS, NOTICES, DOCS } from './content.mjs';

const LIVE = false; // set true at launch so search engines may list the site
const HOST = 'https://lakesideclub.net';
const preview = process.argv[2], out = preview ? path.resolve(preview) : 'public';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const tel = `<a href="tel:+1${O.phone.replace(/\D/g, '')}">${O.phone}</a>`;
const mail = `<a href="mailto:${O.email}">${O.email}</a>`;
const write = s => `mailto:${O.email}?subject=${encodeURIComponent(s)}`;
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Denver' });
const day = d => new Date(d + 'T12:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const file = f => preview ? DOCS.find(d => d.file === f).old : `@/files/${f}.pdf`;
const img = (n, alt, eager) => { const sm = fs.existsSync(`public/img/${n}-sm.webp`); return `<img src="@/img/${n}.webp"${sm ? ` srcset="@/img/${n}-sm.webp 1000w, @/img/${n}.webp 2000w" sizes="100vw"` : ''} alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>` };
const rows = a => `<ul class="rows">${a.map(([b, s, u]) => `<li>${u ? `<a href="${u}"><b>${b}</b><span>${s}</span></a>` : `<b>${b}</b><span>${s}</span>`}</li>`).join('')}</ul>`;
const fees = a => `<ul class="rows">${a.map(([b, s]) => `<li class="k"><b>${b}</b><strong>${s}</strong></li>`).join('')}</ul>`;
const docs = g => rows(DOCS.filter(d => d.group === g).map(d => [d.name, d.note ? d.note + ', PDF' : 'PDF', file(d.file)]));
const lines = a => `<ul class="lines">${a.map(([b, s, u]) => `<li><a href="${u}">${b}<span>${s}</span></a></li>`).join('')}</ul>`;

const NAV = [['pay-dues', 'Pay dues'], ['documents', 'Documents'], ['building', 'Building on your lot'], ['board', 'Board of directors'], ['meetings', 'Meetings'], ['bulletin-board', 'Bulletin board'], ['runway', 'Runway'], ['members', 'Members'], ['contact', 'Contact']];
const next = MEETINGS.filter(m => m.date >= today).sort((a, b) => a.date < b.date ? -1 : 1), past = MEETINGS.filter(m => m.date < today).sort((a, b) => a.date < b.date ? 1 : -1);
const notices = NOTICES.filter(n => (new Date(today) - new Date(n.date)) / 864e5 <= 30);
const mtg = a => rows(a.map(m => [`${esc(m.title)}<br>${esc(m.place)}`, `${day(m.date)}<br>${esc(m.time)}`]));
const mark = '<svg viewBox="0 0 58 26" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 15 14 6l6 4 10-9 11 10 5-3 10 7M8 20q5-3 10.500 0t10.500 0 10.500 0 10.500 0M16 25q4-2.500 8.700 0t8.700 0 8.700 0"/></svg>';

const P = {};
P[''] = { title: 'Lakeside Club', desc: 'The homeowners association of Lakeside Club, on the ridge above Flathead Lake in Lakeside, Montana. Dues, documents, building review, and meetings.', body: `
<section class="dawn"><div class="w"><h2>A gated community on the ridge above Lakeside, Montana, looking east over Flathead Lake.</h2><p>This is the home of the Lakeside Club homeowners association. Neighbors come here to pay dues, read the governing documents, submit building plans, and find out when the board meets.</p></div></section>
<section class="morn light"><div class="w"><div class="big">${img('ridge-morning', 'Pink morning light on the mountains across Flathead Lake')}</div><div class="pair"><figure>${img('bears', 'Black bear cubs climbing a pine at the edge of a meadow')}</figure><div><h2>You share the ridge</h2><p>Bear cubs in the pines, a moose on the lawn, deer at dawn and dusk. If something wild or worrying turns up near your place, the bulletin board is where neighbors tell each other.</p><a class="btn" href="@/bulletin-board/">Go to the bulletin board</a><div class="two"><figure>${img('moose', 'A moose crossing the lawn')}</figure><figure>${img('snow-line', 'Fresh snow on the mountains above the lake')}</figure></div></div></div></div></section>
<section class="noon"><div class="full">${img('home-midday', 'A timber home at Lakeside Club with Flathead Lake below')}</div><div class="w split"><div><h2>Building on your lot</h2><p>The Architectural Review Committee looks at every new home and exterior change, so the views and the character of the ridge hold up. Plans get an answer within 30 days.</p><a class="btn" href="@/building/">See how review works</a></div>${lines(DOCS.filter(d => d.group === 'Building forms').map(d => [d.name, d.note || 'PDF', file(d.file)]))}</div></section>
<section class="walk light"><div class="w top"><h2>Around the grounds</h2><div><button class="btn" id="prev" aria-label="Previous photos">&#8592;</button><button class="btn" id="next" aria-label="Next photos">&#8594;</button></div></div><div class="reel" id="reel" tabindex="0" role="group" aria-label="Photos of the grounds">${[['gate-wide', 'The main gate'], ['boulder', 'The eagle at the entrance'], ['falls', 'The falls'], ['pond', 'The pond in summer'], ['pond-autumn', 'The pond in fall'], ['lavender', 'Beds along the lawn'], ['lake-pink', 'Pink light on the lake'], ['winter-trees', 'After a snowfall']].map(([f, c]) => `<figure>${img(f, c)}<figcaption>${c}</figcaption></figure>`).join('')}</div></section>
<section class="eve"><div class="full">${img('home-dusk', 'A lit home at dusk with the lake beyond')}</div><div class="w split"><div><h2>The residents' desk</h2><p>${next[0] ? `Next up: ${esc(next[0].title)}, ${day(next[0].date)}.` : 'No meetings are scheduled right now. New dates are posted here first.'}</p><a class="btn" href="@/contact/">Contact the office</a></div>${lines([['Pay your dues', 'Online, by bank bill pay, or by check', '@/pay-dues/'], ['Documents', 'Bylaws, covenants, fine schedule', '@/documents/'], ['Board and meetings', 'Who serves, and when they meet', '@/board/'], ['Bulletin board', 'Lost pets, garage sales, notices', '@/bulletin-board/'], ['Runway', 'Rules and how to reserve', '@/runway/']])}</div></section>` };

P['pay-dues'] = { title: 'Pay your dues', lead: 'Pay online, through your bank, by mail, or in person. Your account number is your lot number.', photo: ['terrace', 'Chairs around a fire pit with Flathead Lake beyond'], body: `
<section class="sec light paper"><div class="w duo"><div><h2>Pay online</h2><p>Online payments go through Gozego, a separate payment company. It charges the fee, and the club doesn't receive any of it.</p><a class="btn fill" href="${PAY}">Pay online with Gozego</a></div><div>${fees([['Bank account (ACH)', '$3.95'], ['Debit card', '$8.95'], ['Credit card', '$3.95 + 3.76%']])}<p style="margin-top:22px">Gozego can't show your balance, because it isn't connected to the club's records. To check what you owe, call ${tel} or email ${mail}.</p></div></div></section>
<section class="sec light"><div class="w duo"><div><h2>Pay through your bank</h2><p>Most banks can send the payment for you, once or on a schedule. Allow several business days for it to arrive.</p></div><ol class="steps"><li><div><h3>Open bill pay</h3><p>Sign in to your bank and look for Bill Pay, Pay Bills, or Payments.</p></div></li><li><div><h3>Add the club as a payee</h3><p>Lakeside Club HOA, ${O.mail}. Enter your lot number as the account number.</p></div></li><li><div><h3>Choose the amount and date</h3><p>For repeat payments, match your billing schedule. Save the confirmation.</p></div></li></ol></div></section>
<section class="sec light paper"><div class="w duo"><h2>Mail it or bring it in</h2><div>${rows([['Check, money order, or cashier’s check', `Lakeside Club HOA<br>${O.mail}`], ['Cash, exact amount only', `${O.street}<br>${O.city}`]])}<p style="margin-top:22px">The office keeps no cash on hand and can't make change.</p></div></div></section>` };

P.documents = { title: 'Documents', lead: 'The association’s governing documents, covenants, and building forms, as PDFs.', body: `
<section class="sec light paper"><div class="w duo"><div><h2>Governing documents</h2><p>How the association is set up and run.</p></div><div>${docs('Governing documents')}<div class="note" style="margin-top:32px"><h3>About the fine schedule</h3><p>The board adopted it on September 18, 2026. It says enforcement is suspended through January 1, 2027.</p></div></div></div></section>
<section class="sec light"><div class="w duo"><div><h2>Covenants</h2><p>Also called the CC&amp;Rs. These are all the versions on file, newest first. If you're relying on one for a decision about your property, call the office first at ${tel}.</p></div><div>${docs('Covenants (CC&Rs)')}</div></div></section>
<section class="sec light paper"><div class="w duo"><div><h2>Building forms</h2><p>What you need for a new home, a remodel, or site work.</p><a class="btn" href="@/building/">See how review works</a></div><div>${docs('Building forms')}</div></div></section>` };

P.building = { title: 'Building on your lot', lead: 'New homes, remodels, and site work go to the Architectural Review Committee before any work starts.', photo: ['entry', 'Stone and timber entry of a home at Lakeside Club'], body: `
<section class="sec light paper"><div class="w"><h2>What to expect</h2><div class="facts"><div><b>30 days</b>for the committee to answer a complete application</div><div><b>2nd week</b>of each month is when the committee meets</div><div><b>1 week</b>ahead of the meeting is when plans are due</div><div><b>1 year</b>from the start of work to finish the exterior</div></div></div></section>
<section class="sec light"><div class="w duo"><div><h2>How to apply</h2><p>Incomplete applications aren't reviewed, so use the checklist before you send anything.</p><a class="btn fill" href="${file('building-application')}">Get the application forms</a></div><ol class="steps"><li><div><h3>Read the guidelines</h3><p>Start with the <a href="${file('building-guidelines-letter')}">guidelines letter</a> and the <a href="${file('design-review-checklist')}">design review checklist</a>.</p></div></li><li><div><h3>Fill in the right form</h3><p>Form 1 covers buildings. Form 2 covers site work and landscaping. Form 3 is for changes to an approved project. Add Form 4 if someone else represents you.</p></div></li><li><div><h3>Send two full sets of plans with your fee</h3><p>Mail them to Lakeside Club HOA, ${O.mail}, or bring them to the committee's meeting. Questions go to ${mail}.</p></div></li><li><div><h3>Build, then ask for the final inspection</h3><p>Form 5 starts the inspection. Any deposit due back to you is refunded after final approval.</p></div></li></ol></div></section>
<section class="sec light paper"><div class="w duo"><div><h2>Fees and deposits</h2><p>From the application forms. The committee sets the exact deposit for smaller projects.</p></div><div><div class="group"><h3>Review fees, not refundable</h3>${fees([['Construction and site plan', '$1,000'], ['Building or addition plan', '$350'], ['Minor site or building review', '$100'], ['Design change', '$100'], ['Road use, for lots bought after March 18, 2021', '$3,500']])}</div><div class="group"><h3>Damage deposits, refundable</h3>${fees([['Main home or guest home', '$10,000'], ['First site work, such as a driveway, septic, or well', '$5,000'], ['Renovations, outbuildings, fencing, tree thinning', '$0 to $5,000']])}</div></div></div></section>
<section class="sec light"><div class="w"><h2>Main standards</h2><p style="margin-top:20px">A summary of the July 2026 guidelines letter. It isn't the full list, so read the covenants too.</p><ul class="std">${['One-level homes need at least 2,500 square feet of living area. Two-level homes need 2,800, with a 1,400 square foot footprint.', 'No part of a building may be taller than 35 feet.', 'Driveways must be asphalt.', 'Only Class A and B fire-resistant materials are allowed. Metal roofs can’t be shiny, reflective, or bright.', 'Natural wood or stone siding is strongly encouraged.', 'New utility lines go underground.', 'Outdoor lights point down and are shielded, so glare stays on your lot.', 'Owners keep defensible space around the home for wildfire, and control noxious weeds.', 'Signs need the committee’s approval.', 'No short-term rentals. Leases run six months or longer, and guest houses can’t be leased.'].map(s => `<li>${s}</li>`).join('')}</ul></div></section>` };

P.board = { title: 'Board of directors', lead: 'Directors are elected by the members at the annual meeting and serve one-year terms.', photo: ['ridge-morning', 'Morning light on the mountains across Flathead Lake'], body: `
<section class="sec light paper"><div class="w duo"><div><h2>Who serves</h2><p>To reach the board, contact the management office and they'll pass your message on.</p><a class="btn fill" href="${write('Message for the Lakeside Club board')}">Email the board</a></div><div>${BOARD.length ? rows(BOARD.map(b => [esc(b.name), `${esc(b.role)}<br>${esc(b.term)}`])) : `<div class="note"><h3>The current directors will be listed here</h3><p>Until then, the office can tell you who is serving. Call ${tel}.</p></div>`}</div></div></section>
<section class="sec light"><div class="w duo"><div><h2>How the board works</h2></div><div>${rows([['Bylaws', 'Elections, terms, and voting', file('bylaws')], ['Meetings', 'Dates and places', '@/meetings/'], ['Enforcement and fine schedule', 'Adopted Sep 18, 2026', file('fine-schedule')]])}</div></div></section>` };

P.meetings = { title: 'Meetings', lead: 'Board meetings, member meetings, and club events.', photo: ['firepit', 'Stone patio and fire pit overlooking the lake'], body: `
<section class="sec light paper"><div class="w duo"><h2>Coming up</h2><div>${next.length ? mtg(next) : `<div class="none"><h3>Nothing is scheduled right now</h3><p>New dates are posted here first. To ask about the next meeting, call ${tel}.</p></div>`}</div></div></section>
${past.length ? `<section class="sec light"><div class="w duo"><h2>Past meetings</h2><div>${mtg(past)}</div></div></section>` : ''}` };

P['bulletin-board'] = { title: 'Bulletin board', lead: 'Notices from neighbors. Each one is reviewed, posted within 24 hours, and stays up for 30 days.', body: `
<section class="sec light paper"><div class="w duo"><h2>Current notices</h2><div>${notices.length ? notices.map(n => `<div class="group"><h3>${esc(n.title)}</h3><p>${esc(n.kind)}, ${day(n.date)}</p><p>${esc(n.text)}</p></div>`).join('') : '<div class="none"><h3>No notices right now</h3><p>Lost something, found something, or selling something? Send it in.</p></div>'}</div></div></section>
<section class="sec light"><div class="w duo"><div><h2>Post a notice</h2><p>Pick a kind and your email app opens with the subject filled in. Include your name, a phone number, and a photo if it helps. You can also write to ${mail}.</p></div><ul class="kinds">${[['Lost and found pets', 'Report a lost animal, or one you found.'], ['Garage sales', 'Give the date, hours, and address.'], ['Neighborhood watch', 'Share a safety alert. In an emergency, call 911 first.'], ['Announcements', 'Events, services, free items, and news.']].map(([k, t]) => `<li><h3>${k}</h3><p>${t}</p><a href="${write('Bulletin board: ' + k)}">Email this notice</a></li>`).join('')}</ul></div></section>` };

P.runway = { title: 'Runway', lead: 'A private airstrip for Lakeside Club members only.', photo: ['runway', 'The runway, with Flathead Lake in the distance'], body: `
<section class="sec light paper"><div class="w duo"><div><h2>Before you fly</h2><p>Every use has to be reserved in advance. Call the office to reserve and to check for closures.</p><a class="btn fill" href="tel:+1${O.phone.replace(/\D/g, '')}">Call ${O.phone}</a></div><ul class="rows">${['Give at least 24 hours’ notice before any arrival or departure.', 'Fly only between 8:00 AM and 8:00 PM.', 'Pilots need a current FAA certificate and medical for the aircraft flown.', 'No commercial, charter, or flight-training traffic.', 'Watch for wildlife on and near the strip, especially deer at dawn and dusk.', 'Yield to arriving aircraft, and keep clear of tie-down areas.'].map(r => `<li class="k">${r}</li>`).join('')}</ul></div></section>` };

P.members = { title: 'Members', lead: 'Resources for Lakeside Club homeowners.', body: `
<section class="sec light paper"><div class="w duo"><div><h2>Members' area</h2><p>The password-protected pages are being moved to this site. If you need something from them now, contact the office.</p><a class="btn fill" href="@/contact/">Contact the office</a></div><div>${rows([['Pay your dues', 'Online, by bank, or by mail', '@/pay-dues/'], ['Documents', 'Bylaws, covenants, forms', '@/documents/'], ['Meetings', 'Dates and places', '@/meetings/'], ['Bulletin board', 'Notices from neighbors', '@/bulletin-board/']])}</div></div></section>` };

P.contact = { title: 'Contact', lead: 'Western Mountains Property Management runs the club day to day.', photo: ['window-view', 'Flathead Lake seen through a living room window'], body: `
<section class="sec light paper"><div class="w duo"><div><h2>The office</h2><p>Dues, documents, building questions, and messages for the board all start here.</p></div><div>${rows([['Phone', tel], ['Email', mail], ['Office', `${O.street}<br>${O.city}`], ['Mail and payments', `Lakeside Club HOA<br>${O.mail}`]])}</div></div></section>` };

P['404'] = { title: 'Page not found', lead: 'That page has moved or doesn’t exist.', body: `<section class="sec light paper"><div class="w">${rows(NAV.map(([u, n]) => [n, '', `@/${u}/`]))}</div></section>` };

const page = (slug, p) => {
  const home = !slug, nav = `<nav aria-label="Most used"><a href="@/documents/">Documents</a><a href="@/building/">Building on your lot</a><a href="@/meetings/">Meetings</a><a href="@/bulletin-board/">Bulletin board</a></nav>`;
  const title = home ? 'Lakeside Club, Lakeside, Montana' : `${p.title} | Lakeside Club`, desc = p.desc || p.lead, url = `${HOST}/${slug ? slug + '/' : ''}`;
  const pic = home ? ['sunrise', 'Sunrise over Flathead Lake, seen from Lakeside Club'] : p.photo;
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">${LIVE && slug !== '404' ? '' : '<meta name="robots" content="noindex">'}
<link rel="canonical" href="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${HOST}/img/share.jpg"><meta property="og:type" content="website">
<link rel="icon" href="@/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="@/style.css"></head><body>
<a class="skip" href="#main">Skip to content</a>
<div class="sky ${home ? 'home' : pic ? 'sub' : 'sub flat'}">${pic ? `<picture>${img(pic[0], pic[1], true)}</picture>` : ''}
<header><button class="btn menu" id="open" aria-label="Open menu"><i></i><span>Menu</span></button><a class="mark" href="@/">${mark}Lakeside Club</a><a class="btn" href="@/pay-dues/">Pay dues</a></header>
${home ? `<h1>Morning comes across the lake</h1><div class="today"><div><span><b data-sun="rise">&nbsp;</b>Sunrise today</span><span><b data-sun="set">&nbsp;</b>Sunset</span></div>${nav}</div>` : `<div class="say"><div class="w"><h1>${p.title}</h1><p>${p.lead}</p></div></div>`}</div>
<main id="main">${p.body}</main>
<footer><div class="w"><div class="g"><div><h2>Lakeside Club</h2><p>Managed by ${O.name}<br>${O.street}, ${O.city}</p><p>${tel}</p></div>${[NAV.slice(0, 5), NAV.slice(5)].map(n => `<ul>${n.map(([u, t]) => `<li><a href="@/${u}/">${t}</a></li>`).join('')}</ul>`).join('')}</div><p class="c">© ${today.slice(0, 4)} Lakeside Club HOA</p></div></footer>
<dialog id="menu" aria-label="Menu"><button class="btn" id="shut">Close</button><ul>${NAV.map(([u, t]) => `<li><a href="@/${u}/"${u === slug ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></dialog>
<script src="@/site.js"></script></body></html>
`;
};
const link = (html, slug) => preview
  ? html.replace(/@\/([^"\s,]*)/g, (_, u) => (slug && slug !== '404' ? '../' : './') + (u === '' || u.endsWith('/') ? u + 'index.html' : u))
  : html.replaceAll('@/', '/');

fs.mkdirSync(out, { recursive: true });
for (const [slug, p] of Object.entries(P)) {
  const f = slug === '404' ? '404.html' : path.join(slug, 'index.html');
  fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true });
  fs.writeFileSync(path.join(out, f), link(page(slug, p), slug));
}
for (const f of ['style.css', 'site.js']) fs.copyFileSync('src/' + f, path.join(out, f));
fs.writeFileSync(path.join(out, 'icon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#2a2640"/><g fill="none" stroke="#f29a6b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="m8 35 14-13 7 6 10-12 17 19"/><path stroke="#fff" d="M12 45q7-4 13.500 0t13.500 0 13.500 0"/></g></svg>');
if (preview) for (const d of ['img', 'fonts']) fs.cpSync('public/' + d, path.join(out, d), { recursive: true });
else {
  const pages = Object.keys(P).filter(s => s !== '404');
  fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(s => `<url><loc>${HOST}/${s ? s + '/' : ''}</loc></url>`).join('')}</urlset>\n`);
  fs.writeFileSync('public/robots.txt', LIVE ? `User-agent: *\nAllow: /\nSitemap: ${HOST}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
  const moved = { governance: 'documents', 'board-of-directors': 'board', events: 'meetings', news: 'meetings', '242-2': 'runway', 'architectural-review': 'building', 'arc-guidelines': 'building', 'payment-options': 'pay-dues', 'community-bulletin-board': 'bulletin-board', 'general-announcements': 'bulletin-board', 'neighborhood-watch': 'bulletin-board', 'garage-sales': 'bulletin-board', 'lost-found-pets': 'bulletin-board' };
  fs.writeFileSync('vercel.json', JSON.stringify({ outputDirectory: 'public', buildCommand: 'node build.mjs', trailingSlash: true, redirects: [
    ...Object.entries(moved).flatMap(([a, b]) => [`/${a}`, `/${a}/(.*)`].map(source => ({ source, destination: `/${b}/`, permanent: true }))),
    ...DOCS.map(d => ({ source: new URL(d.old).pathname, destination: `/files/${d.file}.pdf`, permanent: true }))] }, null, 2) + '\n');
}
console.log(Object.keys(P).length, 'pages written to', out);
