// Generates the Instagram posting plan as one self-contained HTML file from campaign.json
// and the rendered slides in exports/wi-experts-campaign/.
//   node build-doc.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = __dirname;
const c = JSON.parse(fs.readFileSync(path.join(ROOT, 'campaign.json'), 'utf8'));
const EXPORTS = path.resolve(ROOT, '../../exports/wi-experts-campaign');
const OUT = path.resolve(ROOT, '../../gtm/wi-experts-instagram-posting-plan.html');
const pad = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (s) => s.replace(/\{Wi\}/g, 'Wi').replace(/\*/g, '').replace(/\n/g, ' ');
const GROUNDS = ['Green', 'Blue', 'Paper'];
const groundOf = (d) => GROUNDS[(d - 1) % 3];
const HEX = { Green: '#7CD256', Blue: '#2778E1', Paper: '#F6F4EF' };
const AUD = { consumer: 'Seeker', expert: 'Expert', both: 'Both sides' };
const CTA = { consumer: 'Join the waitlist', expert: 'Join as an expert', both: 'Scan and try Wi' };
const TPL = { poster: 'Poster', cover: 'Cover', statement: 'Statement', step: 'Step', closing: 'Closing (QR)' };
const tplName = (s) => TPL[s.t];
const daysOf = (fn) => c.days.filter((d) => d.slides.some(fn)).map((d) => d.day).join(', ');
const HASH = {
  consumer: '#ExpertAdvice #AskAnExpert #CareerGuidance #ProfessionalGuidance #FindAnExpert',
  expert: '#BecomeAnExpert #ShareYourExpertise #ExpertConsulting #ProfessionalServices #Consultants',
  both: '#ExpertAdvice #BecomeAnExpert #ProfessionalGuidance #ShareYourExpertise #Consulting',
};

// thumbnails (JPEG, 540 wide) so the page is one portable file
const thumbDir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'wi-thumbs-'));
execFileSync('python3', ['-I', '-c', `
import sys,glob,os
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]
for f in glob.glob(src+'/day-*/slide-*.png'):
    im=Image.open(f).convert('RGB'); w=540; h=round(im.height*w/im.width)
    name=os.path.basename(os.path.dirname(f))+'_'+os.path.basename(f)[:-4]+'.jpg'
    im.resize((w,h),Image.LANCZOS).save(os.path.join(dst,name),quality=82)
lg=Image.open(sys.argv[3]).convert('RGBA'); lg.thumbnail((200,200)); lg.save(os.path.join(dst,'logo.png'))
`, EXPORTS, thumbDir, path.join(ROOT, 'assets/wi-logo-3d.png')]);
const jpg = (day, n) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(thumbDir, `day-${pad(day)}_slide-${pad(n)}.jpg`)).toString('base64');
const LOGO = 'data:image/png;base64,' + fs.readFileSync(path.join(thumbDir, 'logo.png')).toString('base64');
const FONT = 'data:font/woff2;base64,' + fs.readFileSync(path.join(ROOT, 'assets/bricolage-grotesque-opsz.woff2')).toString('base64');

function slideText(s) {
  if (s.t === 'poster') return [s.headline, s.support];
  if (s.t === 'cover') return [s.headline];
  if (s.t === 'statement') return [s.text, s.sub];
  if (s.t === 'step') return [`Step ${pad(s.n)}: ${s.text}`, s.sub];
  if (s.t === 'closing') return [s.headline, s.sub, s.cta ? 'QR label: ' + s.cta : null];
  return [];
}
const slideLine = (s) => slideText(s).filter(Boolean).map(plain).join(' / ');
function alt(s, d) {
  const g = groundOf(d.day);
  const look = s.t === 'poster' || s.t === 'cover'
    ? `${g.toLowerCase()} background, giant word "${s.word || ''}" behind an arched photo of a person`
    : 'light paper background, dark navy text';
  return `Wi Instagram ${tplName(s).toLowerCase()} slide, ${look}. Text: ${slideLine(s)}`;
}

const posters = c.days.filter((d) => d.slides.length === 1).length;
const slideCount = c.days.reduce((n, d) => n + d.slides.length, 0);

const tiles = [
  ['Poster', 'Green · Blue · Paper', 'Single post. Big word behind an arched photo, white band with line, status and QR. Day 14 uses one QR labelled "Scan and try Wi".', 'Days ' + daysOf((s) => s.t === 'poster'), [1, 1], [2, 1], [14, 1]],
  ['Cover', 'Green · Blue · Paper', 'Carousel slide 1. Hook title, big word, arched photo, Swipe pill. Logo in a white corner tab on Green and Blue.', 'Days ' + daysOf((s) => s.t === 'cover'), [3, 1], [5, 1], [7, 1]],
  ['Statement', 'Paper', 'One idea per slide, optional sub line, progress bars and pager. Two-sided days put need and expertise on two lines.', 'Days ' + daysOf((s) => s.t === 'statement'), [3, 2], [7, 2]],
  ['Step', 'Paper', 'Big numeral plus one action, for how-it-works sequences.', 'Days ' + daysOf((s) => s.t === 'step'), [12, 4], [11, 5]],
  ['Closing (QR)', 'Paper', 'Last slide of a carousel. Headline, one QR card, CTA, green pill. Two-sided days say "Scan and try Wi".', 'Days ' + daysOf((s) => s.t === 'closing'), [3, 7], [12, 9]],
];

const dayCards = c.days.map((d) => {
  const g = groundOf(d.day);
  const hero = d.slides[0];
  const full = `${d.caption}\n\n${d.cta}\n\n${HASH[d.audience]}`;
  const slides = d.slides.map((s, i) => `
      <figure><a href="../exports/wi-experts-campaign/day-${pad(d.day)}/slide-${pad(i + 1)}.png" target="_blank" rel="noopener"><img loading="lazy" src="${jpg(d.day, i + 1)}" alt="${esc(alt(s, d))}"></a>
      <figcaption><b>${pad(i + 1)}</b> ${tplName(s)}</figcaption></figure>`).join('');
  const rows = d.slides.map((s, i) => `<tr><td>${pad(i + 1)}</td><td>${tplName(s)}</td><td>${esc(slideLine(s))}</td><td class="alt">${esc(alt(s, d))}</td></tr>`).join('');
  const heroNote = hero.word ? `<p class="meta"><b>Big word:</b> ${esc(hero.word)} <span class="sep">·</span> <b>Photo brief (suggested):</b> ${esc(hero.photo)} <span class="sep">·</span> drop a cut-out PNG at <code>drafts/wi-experts-campaign/assets/photos/day-${pad(d.day)}.png</code> and rebuild.</p>` : '';
  return `
  <article class="day" id="day-${pad(d.day)}" data-day="${d.day}">
    <header class="dayhead">
      <div class="num">${pad(d.day)}</div>
      <div><h3>${esc(plain(hero.headline || hero.text))}</h3>
      <p class="tags"><span class="tag g-${g}">${g} ground</span><span class="tag">${AUD[d.audience]}</span><span class="tag">${esc(d.format)}</span><span class="tag">${c.phases[d.phase]}</span><span class="tag">${CTA[d.audience]}</span></p></div>
      <select class="status" aria-label="Status for day ${d.day}"><option>Draft</option><option>Ready</option><option>Scheduled</option><option>Posted</option></select>
    </header>
    <div class="strip">${slides}</div>
    ${heroNote}
    <div class="cap">
      <div class="caphead"><h4>Caption</h4><button class="copy" data-copy="${esc(full)}">Copy caption + CTA + hashtags</button></div>
      <pre>${esc(d.caption)}</pre>
      <p class="meta"><b>CTA line:</b> ${esc(d.cta)}</p>
      <p class="meta"><b>Hashtags:</b> ${HASH[d.audience]}</p>
    </div>
    <details><summary>Slide text and alt text (${d.slides.length})</summary>
      <table class="slides"><thead><tr><th>#</th><th>Template</th><th>On the image</th><th>Alt text</th></tr></thead><tbody>${rows}</tbody></table>
    </details>
  </article>`;
}).join('\n');

const calendar = c.days.map((d) => {
  const f = d.slides[0];
  const hook = plain(f.headline || f.text);
  const g = groundOf(d.day);
  return `<tr><td><a href="#day-${pad(d.day)}">${pad(d.day)}</a></td><td><input type="date" aria-label="Date day ${d.day}"></td><td><input type="time" aria-label="Time day ${d.day}"></td><td>${c.phases[d.phase]}</td><td>${AUD[d.audience]}</td><td><span class="dotg" style="background:${HEX[g]}"></span>${g}</td><td>${esc(d.format)}</td><td>${esc(hook)}</td><td>${CTA[d.audience]}</td></tr>`;
}).join('');

const rotation = c.days.map((d) => `<a href="#day-${pad(d.day)}" class="rot" style="background:${HEX[groundOf(d.day)]};color:${groundOf(d.day) === 'Blue' ? '#fff' : '#0B1828'}">${pad(d.day)}</a>`).join('');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(c.name)}: Instagram posting plan</title>
<style>
@font-face{font-family:'Bricolage';src:url(${FONT}) format('woff2');font-weight:200 800}
:root{--ink:#0B1828;--paper:#F6F4EF;--blue:#2778E1;--green:#7CD256;--slate:#4A5562;--stone:#E6E3DB}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:76px}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.55 'Bricolage',system-ui,sans-serif}
a{color:var(--blue)}
header.site{background:var(--blue);color:#fff;padding:56px 24px 48px}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
header.site .wrap{display:flex;gap:28px;align-items:center;flex-wrap:wrap}
header.site img{width:96px;height:auto;background:#fff;border-radius:28px;padding:14px}
header.site h1{margin:0;font-size:clamp(32px,5vw,56px);line-height:1;letter-spacing:-.035em;font-weight:800}
header.site p{margin:10px 0 0;font-size:19px;opacity:.9}
nav{position:sticky;top:0;z-index:10;background:#fff;border-bottom:1px solid var(--stone)}
nav .wrap{display:flex;gap:6px;overflow-x:auto;padding:10px 24px}
nav a{white-space:nowrap;text-decoration:none;color:var(--ink);font-weight:700;font-size:15px;padding:8px 14px;border-radius:999px}
nav a:hover{background:var(--paper)}
section{padding:56px 0 8px}
h2{font-size:34px;letter-spacing:-.03em;line-height:1.05;margin:0 0 8px;font-weight:800}
h2+p.lead{margin:0 0 24px;color:var(--slate);max-width:760px}
h3{font-size:24px;letter-spacing:-.02em;line-height:1.15;margin:0;font-weight:800}
h4{margin:0;font-size:18px}
.stats{display:flex;gap:14px;flex-wrap:wrap;margin:0 0 24px}
.stat{background:#fff;border:1px solid var(--stone);border-radius:22px;padding:16px 22px}
.stat b{display:block;font-size:34px;letter-spacing:-.03em;line-height:1}
.stat span{color:var(--slate);font-size:14px}
.card{background:#fff;border:1px solid var(--stone);border-radius:28px;padding:24px 28px;margin-bottom:18px}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px}
table{border-collapse:collapse;width:100%;font-size:15px}
th,td{text-align:left;padding:9px 12px;border-bottom:1px solid var(--stone);vertical-align:top}
th{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--slate)}
.tablewrap{overflow-x:auto;background:#fff;border:1px solid var(--stone);border-radius:24px}
.sw{display:flex;gap:12px;flex-wrap:wrap}
.sw div{width:150px;border-radius:20px;overflow:hidden;border:1px solid var(--stone);background:#fff;font-size:14px}
.sw i{display:block;height:64px}.sw span{display:block;padding:8px 12px}.sw b{display:block}
.rotrow{display:flex;gap:6px;flex-wrap:wrap}.rot{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:800;text-decoration:none;border:1px solid rgba(11,24,40,.12)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.tile{background:#fff;border:1px solid var(--stone);border-radius:28px;padding:18px}
.tile .imgs{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;margin-bottom:14px}
.tile img{width:100%;height:auto;display:block;border-radius:12px;box-shadow:0 10px 24px -14px rgba(11,24,40,.5)}
.tile h3{font-size:20px}.tile p{margin:6px 0 0;color:var(--slate);font-size:15px}.tile .days{font-weight:700;color:var(--ink)!important}
.dotg{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:8px;border:1px solid rgba(11,24,40,.2)}
input[type=date],input[type=time]{font:inherit;font-size:14px;border:1px solid var(--stone);border-radius:10px;padding:4px 8px;background:#fff}
.day{background:#fff;border:1px solid var(--stone);border-radius:32px;padding:26px 28px;margin:0 0 22px}
.dayhead{display:flex;gap:18px;align-items:flex-start}
.dayhead>div:nth-child(2){flex:1;min-width:0}
.num{font-size:64px;font-weight:800;letter-spacing:-.06em;line-height:.85;color:var(--blue)}
.tags{margin:10px 0 0;display:flex;gap:8px;flex-wrap:wrap}
.tag{font-size:13px;font-weight:700;padding:4px 12px;border-radius:999px;background:var(--paper);border:1px solid var(--stone)}
.tag.g-Green{background:var(--green);border-color:transparent}.tag.g-Blue{background:var(--blue);color:#fff;border-color:transparent}
.status{font:inherit;font-size:14px;font-weight:700;border:1px solid var(--stone);border-radius:999px;padding:6px 12px;background:#fff}
.strip{display:flex;gap:14px;overflow-x:auto;padding:20px 2px 14px}
.strip figure{margin:0;flex:none;width:210px}
.strip img{width:100%;height:auto;display:block;border-radius:14px;box-shadow:0 12px 26px -14px rgba(11,24,40,.55)}
.strip figcaption{font-size:13px;color:var(--slate);margin-top:8px}.strip figcaption b{color:var(--ink);margin-right:4px}
.cap{background:var(--paper);border-radius:22px;padding:18px 22px;margin-top:6px}
.caphead{display:flex;justify-content:space-between;align-items:center;gap:12px}
pre{white-space:pre-wrap;font:inherit;margin:10px 0 0}
.meta{margin:10px 0 0;color:var(--slate);font-size:15px}.meta b{color:var(--ink)}.sep{opacity:.4}
code{background:var(--paper);padding:1px 6px;border-radius:6px;font-size:14px}
button.copy{font:inherit;font-weight:700;font-size:14px;background:var(--ink);color:#fff;border:0;border-radius:999px;padding:9px 18px;cursor:pointer}
button.copy.ok{background:var(--green);color:var(--ink)}
details{margin-top:14px}summary{cursor:pointer;font-weight:700}
table.slides td.alt{color:var(--slate);font-size:14px}
ul.check{list-style:none;padding:0;margin:0}ul.check li{padding:8px 0;border-bottom:1px solid var(--stone)}ul.check label{display:flex;gap:12px;align-items:flex-start;cursor:pointer}
ul.check input{width:20px;height:20px;margin-top:3px;accent-color:var(--blue)}
ol.open{padding-left:22px}ol.open li{margin:0 0 10px}
pre.code{background:var(--ink);color:#fff;border-radius:18px;padding:16px 20px;font:14px/1.5 ui-monospace,Menlo,monospace;overflow-x:auto}
footer{padding:40px 0 64px;color:var(--slate);font-size:14px}
@media (max-width:700px){.dayhead{flex-wrap:wrap}.num{font-size:48px}}
</style></head>
<body>
<header class="site"><div class="wrap"><img src="${LOGO}" alt="Wi"><div><h1>${esc(c.name)}</h1><p>Instagram posting plan · ${esc(c.theme)} · Dec 12, 2026 · Draft for review</p></div></div></header>
<nav><div class="wrap"><a href="#overview">Overview</a><a href="#rules">Posting rules</a><a href="#templates">Templates</a><a href="#calendar">Calendar</a><a href="#days">Days 01–14</a><a href="#checklist">Checklist</a><a href="#open">Open items</a></div></nav>
<main class="wrap">

<section id="overview"><h2>Overview</h2>
<p class="lead">Theme: <b>${esc(c.theme)}</b> Flow: Curiosity → Pain points → Possibility → Wi reveal. Static posters and carousels only. Copy lives in <code>drafts/wi-experts-campaign/campaign.json</code>; this page and every image are generated from it.</p>
<div class="stats"><div class="stat"><b>14</b><span>days, one post a day</span></div><div class="stat"><b>${posters}</b><span>single posters</span></div><div class="stat"><b>${14 - posters}</b><span>carousels</span></div><div class="stat"><b>${slideCount}</b><span>images, 1080 × 1350</span></div></div>
<div class="tablewrap"><table><thead><tr><th>Phase</th><th>Days</th><th>Goal</th></tr></thead><tbody>
<tr><td>1 · Curiosity</td><td>1 to 4</td><td>Make each side notice the gap. No product yet.</td></tr>
<tr><td>2 · Pain points</td><td>5 to 7</td><td>Name the problem on each side, then show it is one problem.</td></tr>
<tr><td>3 · Possibility</td><td>8 to 10</td><td>Picture the fix. First hints of profiles, fees and bookings.</td></tr>
<tr><td>4 · Wi reveal</td><td>11 to 14</td><td>Name Wi, show how it works, ask for the sign-up.</td></tr></tbody></table></div>
<p class="meta">Seeker days: 1, 3, 5, 8, 11. Expert days: 2, 4, 6, 9, 12. Two-sided days: 7, 10, 13, 14. Finished PNGs are in <code>exports/wi-experts-campaign/day-NN/</code>. Click any slide below to open it full size.</p>
</section>

<section id="rules"><h2>Posting rules</h2>
<div class="grid2">
<div class="card"><h4>CTAs</h4><table><thead><tr><th>Audience</th><th>CTA</th><th>Where</th></tr></thead><tbody>
<tr><td>Seeker</td><td>Join the waitlist</td><td>Seeker posters and carousels</td></tr>
<tr><td>Expert</td><td>Join as an expert</td><td>Expert posters and carousels</td></tr>
<tr><td>Both</td><td>Scan and try Wi</td><td>One QR, no separate waitlist or expert CTA. Last slide of Days 7, 10, 13 and the Day 14 poster</td></tr></tbody></table></div>
<div class="card"><h4>Caption format</h4><ol><li>Caption exactly as in the day card, line breaks kept.</li><li>Blank line, then the CTA line.</li><li>Blank line, then the hashtags for that audience.</li><li>First two lines must carry the hook: the feed cuts after about two lines.</li></ol><p class="meta">The Copy button on each day does all three.</p></div>
<div class="card"><h4>Links</h4><ul><li>The live link goes in the profile bio. Every image says "or tap the link in bio".</li><li>QR codes point to <code>https://getwi.app</code> for both audiences. Set <code>links.expert.url</code> in <code>campaign.json</code> once the expert page exists, then rebuild.</li><li>Never publish a placeholder link as a live registration link.</li></ul></div>
<div class="card"><h4>Hashtags (suggested)</h4><p class="meta"><b>Seeker:</b> ${HASH.consumer}</p><p class="meta"><b>Expert:</b> ${HASH.expert}</p><p class="meta"><b>Both:</b> ${HASH.both}</p><p class="meta">Edit before use. Add the brand tag once the handle is final.</p></div>
<div class="card"><h4>Alt text</h4><p>One line per slide is generated under each day ("Slide text and alt text"). Paste it into Instagram's Advanced settings, Alt text, for every slide.</p></div>
<div class="card"><h4>Rhythm</h4><ul><li>Same time every day. Pick the slot once.</li><li>Reply to every comment within 30 minutes of posting.</li><li>Share each post to Stories with the link sticker if available.</li><li>Do not reuse friend-circle messaging from the Better You series in Wi Experts posts.</li></ul></div>
</div></section>

<section id="templates"><h2>Templates</h2>
<p class="lead">Built from the Brand Book v1.3 canvas ("Wi Poster — The right people, for the right task"). 1080 × 1350, Bricolage Grotesque, grounds rotate Green, Blue, Paper by day. Covers and posters carry the day's ground. Inner slides are always Paper, as in the v1.3 carousel template.</p>
<div class="card"><h4>Grid rotation</h4><p class="meta">Day 1, 4, 7, 10, 13 Green · Day 2, 5, 8, 11, 14 Blue · Day 3, 6, 9, 12 Paper. Newest post sits top-left in the grid. Seeker vs expert is shown by the eyebrow and the CTA, not by colour.</p><div class="rotrow">${rotation}</div></div>
<div class="card"><h4>Tokens</h4><div class="sw">
<div><i style="background:#7CD256"></i><span><b>Wi Green</b>#7CD256 · payoff: full stops, status dot, pill</span></div>
<div><i style="background:#2778E1"></i><span><b>Wi Blue</b>#2778E1 · accent words, W of the logo</span></div>
<div><i style="background:#F6F4EF;border-bottom:1px solid #E6E3DB"></i><span><b>Paper</b>#F6F4EF · inner slides</span></div>
<div><i style="background:#0B1828"></i><span><b>Ink</b>#0B1828 · text</span></div>
<div><i style="background:#4A5562"></i><span><b>Slate</b>#4A5562 · eyebrows</span></div>
<div><i style="background:#E6E3DB"></i><span><b>Stone</b>#E6E3DB · QR card border</span></div></div></div>
<div class="tiles">${tiles.map(([name, grounds, desc, days, ...ex]) => `<div class="tile"><div class="imgs">${ex.map(([d, n]) => `<a href="../exports/wi-experts-campaign/day-${pad(d)}/slide-${pad(n)}.png" target="_blank" rel="noopener"><img loading="lazy" src="${jpg(d, n)}" alt="${name} template, day ${d} slide ${n}"></a>`).join('')}</div><h3>${name}</h3><p><b>Ground:</b> ${grounds}</p><p>${desc}</p><p class="days">${days}</p></div>`).join('')}</div>
<div class="card" style="margin-top:18px"><h4>Rebuild</h4><pre class="code">cd wi-intelligence/drafts/wi-experts-campaign
npm install
node build.js        # all PNGs   (ONLY=3,12 for some days, H=1440 for 3:4)
node sheets.js       # template-sheet.png and overview.png
node build-doc.js    # this page</pre>
<p class="meta">Headlines in <code>campaign.json</code> use <code>*accent*</code>, <code>{Wi}</code> for the inline logo and <code>\\n</code> for line breaks. Text shrinks to fit; the build prints OVERFLOW if anything still does not fit. Photos: save a transparent cut-out as <code>assets/photos/day-NN.png</code> and rebuild; without one, carousel covers show a doodle illustration (<code>illustrations.js</code>) and posters show a dashed placeholder. Every carousel slide except the CTA slide carries a matching doodle (<code>art</code> key per slide in <code>campaign.json</code>; <code>node art-sheet.js</code> previews them all).</p></div>
</section>

<section id="calendar"><h2>Calendar</h2><p class="lead">Dates and times are blank until the start date is fixed. Entries stay in this browser.</p>
<div class="tablewrap"><table id="cal"><thead><tr><th>Day</th><th>Date</th><th>Time</th><th>Phase</th><th>Side</th><th>Ground</th><th>Format</th><th>Hook</th><th>CTA</th></tr></thead><tbody>${calendar}</tbody></table></div></section>

<section id="days"><h2>Day by day</h2><p class="lead">Each day: the slides, the caption, the CTA and the alt text. Click a slide for the full-size PNG.</p>
${dayCards}
</section>

<section id="checklist"><h2>Pre-publish checklist</h2><div class="card"><ul class="check">
${['Images are 1080 wide PNGs, in slide order, cover first.', 'Photo placeholders replaced on every poster and cover (or the post held).', 'Text readable on a phone at arm\'s length.', 'Caption pasted with CTA line and hashtags. First two lines checked.', 'Alt text added to every slide.', 'Bio link is live and opens the right page: waitlist for seekers, expert page for experts.', 'QR code scanned from the final image on a phone.', 'Status updated in the day card.'].map((t, i) => `<li><label><input type="checkbox" data-k="chk${i}"> ${esc(t)}</label></li>`).join('')}
</ul></div></section>

<section id="open"><h2>Open items for review</h2><div class="card"><ol class="open">
<li><b>Big words.</b> Posters and covers use a giant word as in the v1.3 hero. I proposed them from each headline: ${c.days.filter((d) => d.slides[0].word).map((d) => `Day ${d.day} ${esc(d.slides[0].word)}`).join(', ')}. Approve or replace in <code>campaign.json</code> (<code>word</code>).</li>
<li><b>Photos and illustrations.</b> Carousel covers and inner slides use flat doodle illustrations matched to each slide, so carousels are ready to post. Single posters still show a dashed arch and a suggested brief until a cut-out photo is dropped in. Real photos override the doodle on covers. Illustrations are drawn in code and can be redrawn or swapped.</li>
<li><b>Colours.</b> The campaign brief lists Blue #195CB3. Templates use Wi Blue #2778E1 from Brand Book v1.3.</li>
<li><b>Expert link.</b> Both QR codes point to getwi.app. The expert page URL is not set.</li>
<li><b>Copy versus Brand Book v1.3.</b> Several lines say "platform" and "discover professionals" and use financial examples (Days 3, 7, 10). The brand book says Wi lives in WhatsApp and limits examples to the launch categories. Copy is used as written.</li>
<li><b>Colour no longer separates the audiences.</b> Following the v1.3 rotation, seeker and expert days share the same three grounds. The eyebrow ("Find an expert" / "For experts") and the CTA label carry the difference.</li>
<li><b>Dates and times.</b> Blank until the start date is fixed.</li>
</ol></div></section>
</main>
<footer><div class="wrap">Generated from campaign.json by drafts/wi-experts-campaign/build-doc.js. Image links open the PNGs in exports/wi-experts-campaign/ when this file is opened from the repo.</div></footer>
<script>
document.querySelectorAll('button.copy').forEach(function(b){b.addEventListener('click',function(){
  var t=b.getAttribute('data-copy');
  var done=function(){b.classList.add('ok');var o=b.textContent;b.textContent='Copied';setTimeout(function(){b.classList.remove('ok');b.textContent=o;},1600);};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,function(){fallback(t,done);});}else{fallback(t,done);}
});});
function fallback(t,done){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');done();}catch(e){}document.body.removeChild(a);}
var store={get:function(k){try{return localStorage.getItem('wiexp:'+k);}catch(e){return null;}},set:function(k,v){try{localStorage.setItem('wiexp:'+k,v);}catch(e){}}};
document.querySelectorAll('select.status').forEach(function(s){var k='st'+s.closest('.day').dataset.day;var v=store.get(k);if(v)s.value=v;s.addEventListener('change',function(){store.set(k,s.value);});});
document.querySelectorAll('input[data-k]').forEach(function(i){var v=store.get(i.dataset.k);if(v==='1')i.checked=true;i.addEventListener('change',function(){store.set(i.dataset.k,i.checked?'1':'0');});});
document.querySelectorAll('#cal input').forEach(function(i,n){var k='cal'+n;var v=store.get(k);if(v)i.value=v;i.addEventListener('change',function(){store.set(k,i.value);});});
</script>
</body></html>`;

fs.writeFileSync(OUT, html);
fs.rmSync(thumbDir, { recursive: true, force: true });
console.log('wrote', OUT, (fs.statSync(OUT).size / 1e6).toFixed(2) + ' MB');
