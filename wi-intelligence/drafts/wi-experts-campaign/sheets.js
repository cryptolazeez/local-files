// Builds template-sheet.png (one sample of each template) and overview.png (all days) from rendered slides.
const fs = require('fs'); const path = require('path');
const { chromium } = require('playwright');
const H = parseInt(process.env.H || '1350', 10);
const OUT = path.resolve(__dirname, '../../exports/wi-experts-campaign' + (H === 1350 ? '' : '-1080x' + H));
const campaign = JSON.parse(fs.readFileSync(path.join(__dirname, 'campaign.json'), 'utf8'));
const img = (d, s) => 'day-' + String(d).padStart(2, '0') + '/slide-' + String(s).padStart(2, '0') + '.png';
const load = async (p, html) => { const f = path.join(OUT, '_sheet.html'); fs.writeFileSync(f, html); await p.goto('file://' + f); await p.waitForLoadState('load'); await p.waitForTimeout(500); };
const css = `body{margin:0;background:#E9E7E0;font-family:system-ui,sans-serif;color:#13304E}
.g{display:grid;gap:28px;padding:40px}.c{display:flex;flex-direction:column;gap:10px}
.c img{width:100%;display:block;border-radius:10px;box-shadow:0 10px 30px -14px rgba(19,48,78,.5)}
.c b{font-size:22px}.c span{font-size:17px;color:#5B6B7C;line-height:1.35}
h1{margin:0;padding:40px 40px 0;font-size:34px}p.s{margin:6px 40px 0;color:#5B6B7C;font-size:18px}`;
const tiles = [
  ['Poster · Green ground', 1, 1, 'Big word behind an arched photo, white band with line, status and QR. Days 1, 4.'],
  ['Poster · Blue ground', 2, 1, 'Same layout on Blue. Days 2, 8.'],
  ['Poster · Paper ground', 6, 1, 'Same layout on Paper. Days 6, 9.'],
  ['Cover · Paper', 3, 1, 'Carousel slide 1. Hook title, big word, arched photo, Swipe pill. Days 3, 12.'],
  ['Cover · Blue', 5, 1, 'Logo in a white corner tab on Green and Blue. Days 5, 11.'],
  ['Statement', 3, 2, 'Paper. One idea per slide, optional sub line.'],
  ['Step', 12, 4, 'Paper. Big numeral plus one action. Days 11, 12, 13.'],
  ['Closing · seeker', 3, 7, 'Paper. Headline, QR card, Join the waitlist, green pill.'],
  ['Closing · expert', 12, 9, 'Same, with Join as an expert.'],
  ['Split · Green', 7, 2, 'Need on Paper above, expertise on the day ground below. Days 7, 10, 13.'],
  ['Split + CTAs · Blue', 14, 1, 'Last slide of two-sided posts. Two buttons. Days 7, 10, 13, 14.'],
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
  await load(p, `<style>${css}.g{grid-template-columns:repeat(4,1fr)}</style><h1>Wi Experts campaign: template set</h1><p class="s">1080 × ${H} px (${H === 1440 ? '3:4' : '4:5'}). Bricolage Grotesque 800. Grounds rotate Green, Blue, Paper by day (Brand Book v1.3). Inner slides are Paper.</p><div class="g">${tiles.map(([n, d, s, t]) => `<div class="c"><img src="${img(d, s)}"><b>${n}</b><span>${t}</span></div>`).join('')}</div>`);
  await p.screenshot({ path: path.join(OUT, 'template-sheet.png'), fullPage: true });
  const cols = 9;
  const rows = campaign.days.map((d) => `<div style="grid-column:1/-1;font-weight:800;font-size:20px;margin-top:10px">Day ${d.day} · ${campaign.phases[d.phase]} · ${d.audience} · ${d.format}</div>` + d.slides.map((_, i) => `<img src="${img(d.day, i + 1)}" style="width:100%;border-radius:6px">`).join('')).join('');
  await p.setViewportSize({ width: 2400, height: 900 });
  await load(p, `<style>${css}.g{grid-template-columns:repeat(${cols},1fr);gap:14px}</style><h1>Wi Experts campaign: all 60 slides</h1><div class="g">${rows}</div>`);
  await p.screenshot({ path: path.join(OUT, 'overview.png'), fullPage: true });
  fs.unlinkSync(path.join(OUT, '_sheet.html'));
  await b.close();
})();
