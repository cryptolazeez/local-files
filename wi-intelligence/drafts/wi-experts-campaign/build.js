// Renders the Wi Experts 14-day campaign from campaign.json.
//   node build.js            -> PNGs in ../../exports/wi-experts-campaign/
//   H=1350 node build.js     -> 4:5 instead of the default 3:4 (1080x1440)
//   ONLY=3,12 node build.js  -> only those days
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');
const { chromium } = require('playwright');

const W = 1080;
const H = parseInt(process.env.H || '1440', 10);
const ROOT = __dirname;
const OUT = path.resolve(ROOT, '../../exports/wi-experts-campaign' + (H === 1440 ? '' : '-' + W + 'x' + H));
const campaign = JSON.parse(fs.readFileSync(path.join(ROOT, 'campaign.json'), 'utf8'));
const only = process.env.ONLY ? process.env.ONLY.split(',').map(Number) : null;

const b64 = (f) => fs.readFileSync(path.join(ROOT, 'assets', f)).toString('base64');
const FONT = `data:font/woff2;base64,${b64('bricolage-grotesque-opsz.woff2')}`;
const LOGO = `data:image/png;base64,${b64('wi-logo-3d.png')}`;

const T = {
  navy: '#13304E', paper: '#F7F8F3', blue: '#2778E1', lime: '#8DC41E',
  slate: '#5B6B7C', slateDark: '#9FB0C3', stone: '#E6E3DB', white: '#FFFFFF',
};

const css = `
@font-face{font-family:'Bricolage';src:url(${FONT}) format('woff2');font-weight:200 800;font-style:normal}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;background:#000}
.slide{position:relative;width:${W}px;height:${H}px;overflow:hidden;font-family:'Bricolage',system-ui,sans-serif;font-optical-sizing:auto;-webkit-font-smoothing:antialiased}
.th-consumer{background:${T.paper};color:${T.navy}}
.th-expert{background:${T.navy};color:#fff}
.th-consumer em{color:${T.blue}}
.th-expert em{color:${T.lime}}
em{font-style:normal}
.dot{color:${T.lime}}
.wi-inline{height:.92em;width:auto;vertical-align:-.13em;margin:0 .03em}
.top{position:absolute;left:76px;right:76px;top:64px;display:flex;justify-content:space-between;align-items:flex-start}
.eyebrow{font-size:24px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;margin-top:16px}
.th-consumer .eyebrow{color:${T.slate}}
.th-expert .eyebrow{color:${T.slateDark}}
.logo{width:112px;height:auto;display:block}

/* autofit: box has fixed height, inner text shrinks via --fs until it fits */
.fit{overflow:hidden;display:flex;flex-direction:column}
.fit.mid{justify-content:center}
.fit.end{justify-content:flex-end}
.fit.start{justify-content:flex-start}
.fit-in{width:100%}
.hl-box .fit,.sup-box .fit,.hl-top .fit,.hl-bottom .fit{height:100%}
.hl{font-weight:800;letter-spacing:-.045em;line-height:1.0;font-size:var(--fs)}
.sub{font-weight:600;letter-spacing:-.025em;line-height:1.12;font-size:calc(var(--fs)*.46);margin-top:calc(var(--fs)*.3)}
.th-consumer .sub{color:${T.slate}}
.th-expert .sub{color:${T.slateDark}}
.th-consumer .sub em,.th-expert .sub em{font-weight:700}

/* poster */
.poster .hl-box{position:absolute;left:76px;right:76px;top:230px;height:${Math.round(H * 0.4)}px}
.poster .sup-box{position:absolute;left:76px;right:150px;top:${230 + Math.round(H * 0.4) + 36}px;height:190px}
.poster .sup-box .hl{font-weight:600;letter-spacing:-.025em;line-height:1.14}
.th-consumer.poster .sup-box .hl{color:${T.slate}}
.th-expert.poster .sup-box .hl{color:${T.slateDark}}
.motif{position:absolute;left:76px;right:76px;bottom:${290 + 62}px;height:30px}
.band{position:absolute;left:0;right:0;bottom:0;height:290px;background:#fff;padding:40px 56px 40px 76px;display:flex;align-items:center;justify-content:space-between;gap:40px;color:${T.navy}}
.band .cta{font-size:56px;font-weight:800;letter-spacing:-.035em;line-height:1}
.band .status{display:flex;align-items:center;gap:14px;font-size:28px;font-weight:700;margin-top:20px}
.band .status i{width:16px;height:16px;border-radius:50%;background:${T.lime};display:block}
.band .bio{font-size:26px;font-weight:500;color:${T.slate};margin-top:8px}
.qrcard{width:206px;padding:16px 16px 12px;border:2px solid ${T.stone};border-radius:26px;background:#fff;text-align:center}
.qrcard svg{width:160px;height:160px;display:block}
.qrcard div{font-size:17px;font-weight:700;margin-top:8px;letter-spacing:.01em}

/* foot (cover / statement / step) */
.foot{position:absolute;left:76px;right:76px;bottom:68px;display:flex;align-items:center;justify-content:space-between}
.pager{font-size:24px;font-weight:700;letter-spacing:.14em}
.th-consumer .pager{color:${T.slate}}
.th-expert .pager{color:${T.slateDark}}
.swipe{display:flex;align-items:center;gap:14px;font-size:28px;font-weight:700;border-radius:999px;padding:18px 34px}
.th-consumer .swipe{background:${T.navy};color:#fff}
.th-expert .swipe{background:${T.lime};color:${T.navy}}
.bars{display:flex;gap:8px}
.bars b{display:block;height:8px;border-radius:4px;background:currentColor;opacity:.22;width:34px}
.bars b.on{opacity:1;width:64px}
.th-consumer .bars{color:${T.navy}}
.th-expert .bars{color:${T.lime}}

.cover .hl-box,.statement .hl-box{position:absolute;left:76px;right:76px}
.cover .hl-box{top:230px;bottom:190px}
.statement .hl-box{top:230px;bottom:190px}

/* step */
.step .num{position:absolute;left:70px;top:210px;font-size:340px;font-weight:800;letter-spacing:-.07em;line-height:.8}
.th-consumer.step .num{color:${T.blue}}
.th-expert.step .num{color:${T.lime}}
.step .hl-box{position:absolute;left:76px;right:76px;top:620px;bottom:190px}

/* closing (QR) */
.closing .hl-box{position:absolute;left:76px;right:76px;top:215px;height:400px}
.closing .qr-wrap{position:absolute;left:0;right:0;top:${H - 800}px;display:flex;justify-content:center}
.closing .qrbig{width:440px;height:440px;border-radius:56px;background:#fff;display:flex;align-items:center;justify-content:center}
.th-expert.closing .qrbig{border:14px solid ${T.lime}}
.th-consumer.closing .qrbig{border:2px solid ${T.stone};box-shadow:0 30px 60px -30px rgba(19,48,78,.35)}
.closing .qrbig svg{width:300px;height:300px;display:block}
.closing .after{position:absolute;left:0;right:0;bottom:64px;text-align:center}
.closing .after .cta{font-size:58px;font-weight:800;letter-spacing:-.035em;line-height:1}
.th-expert.closing .after .cta{color:${T.lime}}
.th-consumer.closing .after .cta{color:${T.navy}}
.closing .after .soon{font-size:36px;font-weight:700;margin-top:26px}
.closing .after .bio{font-size:34px;font-weight:500;margin-top:12px}
.th-consumer.closing .after .soon{color:#4f8112}
.th-expert.closing .after .soon{color:#fff}
.th-consumer.closing .after .bio{color:${T.slate}}
.th-expert.closing .after .bio{color:${T.slateDark}}

/* split (two sides) */
.split{background:${T.navy};color:#fff}
.split .half-top{position:absolute;left:0;right:0;top:0;height:${H / 2}px;background:${T.paper};color:${T.navy}}
.split .half-top .eyebrow{color:${T.slate}}
.split .half-top em,.split .hl-top em{color:${T.blue}}
.split .half-bottom em{color:${T.lime}}
.split .hl-top{color:${T.navy};position:absolute;left:76px;right:76px;top:170px;height:${H / 2 - 170 - 108}px}
.split .hl-bottom{position:absolute;left:76px;right:76px;top:${H / 2 + 108}px;height:${H / 2 - 108 - 190}px}
.split.has-ctas .hl-bottom{height:250px}
.split .seam{position:absolute;left:50%;top:50%;width:156px;height:156px;margin:-78px 0 0 -78px;border-radius:50%;background:#fff;box-shadow:0 18px 40px -16px rgba(11,24,40,.45);display:flex;align-items:center;justify-content:center}
.split .seam img{width:98px;height:auto;display:block}
.split .pager{position:absolute;right:76px;bottom:68px;color:${T.slateDark}}
.split .support{position:absolute;left:76px;right:76px;top:${H / 2 + 108 + 250 + 6}px;font-size:34px;font-weight:600;letter-spacing:-.02em;line-height:1.15;color:${T.slateDark}}
.split .ctas{position:absolute;left:76px;right:76px;bottom:118px;display:flex;gap:32px}
.split .ctas .c{flex:1}
.split .ctas .q{font-size:25px;font-weight:600;color:${T.slateDark};margin-bottom:14px;letter-spacing:-.01em}
.split .ctas .b{height:92px;border-radius:46px;display:flex;align-items:center;justify-content:center;font-size:33px;font-weight:800;letter-spacing:-.02em}
.split .ctas .b.consumer{background:#fff;color:${T.navy}}
.split .ctas .b.expert{background:${T.lime};color:${T.navy}}
.split .ctafoot{position:absolute;left:76px;right:76px;bottom:52px;text-align:center;font-size:24px;font-weight:600;color:${T.slateDark};letter-spacing:.01em}
`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// text markup: *accent*  {Wi} inline logo  \n line break  (final "." becomes a lime dot)
function rich(raw, { dot = true } = {}) {
  let s = raw;
  if (dot) {
    if (/\.\*$/.test(s)) s = s.replace(/\.\*$/, '{dot}*');
    else if (/\.$/.test(s)) s = s.replace(/\.$/, '{dot}');
  }
  s = esc(s)
    .replace(/\{Wi\}/g, `<img class="wi-inline" src="${LOGO}" alt="Wi">`)
    .replace(/\{dot\}/g, '<span class="dot">.</span>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>');
  return s;
}
const plain = (raw) => raw.replace(/\{Wi\}/g, 'Wi').replace(/\*/g, '').replace(/\n/g, ' ');

const pad2 = (n) => String(n).padStart(2, '0');
const EYEBROW_TAG = { consumer: 'Find an expert', expert: 'For experts', both: 'Two sides' };

function fitBox(cls, html, { max, min = 44, align = 'start', group = '' }) {
  return `<div class="fit ${align} ${cls}" data-max="${max}" data-min="${min}" data-group="${group}"><div class="fit-in">${html}</div></div>`;
}

async function qrSvg(url, color) {
  return QRCode.toString(url, { type: 'svg', margin: 0, color: { dark: color, light: '#0000' }, errorCorrectionLevel: 'M' });
}

async function slideHtml(day, slide, idx, total) {
  const a = day.audience;
  const th = slide.th || (slide.t === 'split' ? 'both' : a);
  const tag = EYEBROW_TAG[th === 'both' ? 'both' : th];
  const eyebrow = `Day ${pad2(day.day)} · ${tag}`;
  const link = campaign.links[th === 'expert' ? 'expert' : 'consumer'];
  const pager = total > 1 ? `${pad2(idx + 1)} / ${pad2(total)}` : '';
  const topbar = `<div class="top"><div class="eyebrow">${eyebrow}</div><img class="logo" src="${LOGO}" alt="Wi"></div>`;
  const bars = total > 1 ? `<div class="bars">${Array.from({ length: total }, (_, i) => `<b class="${i === idx ? 'on' : ''}"></b>`).join('')}</div>` : '';
  const last = idx === total - 1;

  if (slide.t === 'poster') {
    const qr = await qrSvg(link.url, T.navy);
    return `<div class="slide poster th-${th}">${topbar}
      <div class="hl-box">${fitBox('', `<div class="hl">${rich(slide.headline)}</div>`, { max: 132, min: 64, align: 'start' })}</div>
      <div class="sup-box">${fitBox('', `<div class="hl">${rich(slide.support, { dot: false })}</div>`, { max: 48, min: 30, align: 'start' })}</div>
      <svg class="motif" viewBox="0 0 928 30" preserveAspectRatio="none"><line x1="30" y1="15" x2="898" y2="15" stroke="${th === 'expert' ? T.slateDark : T.slate}" stroke-opacity=".5" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round"/><circle cx="15" cy="15" r="15" fill="${T.blue}"/><circle cx="913" cy="15" r="15" fill="${T.lime}"/></svg>
      <div class="band"><div><div class="cta">${link.label}</div><div class="status"><i></i>Coming soon. Stay tuned.</div><div class="bio">or tap the link in bio</div></div>
      <div class="qrcard">${qr}<div>getwi.app</div></div></div></div>`;
  }

  if (slide.t === 'cover') {
    return `<div class="slide cover th-${th}">${topbar}
      <div class="hl-box">${fitBox('', `<div class="hl">${rich(slide.headline)}</div>`, { max: 140, min: 64, align: 'mid' })}</div>
      <div class="foot">${bars}<div class="swipe">Swipe <span>→</span></div></div></div>`;
  }

  if (slide.t === 'statement') {
    const sub = slide.sub ? `<div class="sub">${rich(slide.sub, { dot: false })}</div>` : '';
    return `<div class="slide statement th-${th}">${topbar}
      <div class="hl-box">${fitBox('', `<div class="hl">${rich(slide.text)}</div>${sub}`, { max: 124, min: 56, align: 'mid' })}</div>
      <div class="foot">${bars}<div class="pager">${pager}</div></div></div>`;
  }

  if (slide.t === 'step') {
    const sub = slide.sub ? `<div class="sub">${rich(slide.sub, { dot: false })}</div>` : '';
    return `<div class="slide step th-${th}">${topbar}
      <div class="num">${pad2(slide.n)}</div>
      <div class="hl-box">${fitBox('', `<div class="hl">${rich(slide.text)}</div>${sub}`, { max: 104, min: 52, align: 'start' })}</div>
      <div class="foot">${bars}<div class="pager">${pager}</div></div></div>`;
  }

  if (slide.t === 'closing') {
    const qr = await qrSvg(link.url, T.navy);
    const sub = slide.sub ? `<div class="sub">${rich(slide.sub, { dot: false })}</div>` : '';
    return `<div class="slide closing th-${th}">${topbar}
      <div class="hl-box">${fitBox('', `<div class="hl">${rich(slide.headline)}</div>${sub}`, { max: 100, min: 56, align: 'start' })}</div>
      <div class="qr-wrap"><div class="qrbig">${qr}</div></div>
      <div class="after"><div class="cta">${link.label}</div><div class="soon">Coming soon. Stay tuned.</div><div class="bio">or tap the link in bio</div></div></div>`;
  }

  if (slide.t === 'split') {
    const ctas = slide.ctas ? `
      <div class="ctas">
        <div class="c"><div class="q">Looking for professional guidance?</div><div class="b consumer">${campaign.links.consumer.label}</div></div>
        <div class="c"><div class="q">Have professional expertise?</div><div class="b expert">${campaign.links.expert.label}</div></div>
      </div>
      <div class="ctafoot">Coming soon. Stay tuned. · getwi.app · link in bio</div>` : '';
    const support = slide.support ? `<div class="support">${rich(slide.support, { dot: false })}</div>` : '';
    return `<div class="slide split ${slide.ctas ? 'has-ctas' : ''}">
      <div class="half-top"><div class="top"><div class="eyebrow">${eyebrow}</div></div></div>
      <div class="hl-top">${fitBox('', `<div class="hl">${rich(slide.top)}</div>`, { max: 118, min: 56, align: 'end', group: 'sp' })}</div>
      <div class="hl-bottom">${fitBox('', `<div class="hl">${rich(slide.bottom)}</div>`, { max: 118, min: 56, align: 'start', group: 'sp' })}</div>
      <div class="seam"><img src="${LOGO}" alt="Wi"></div>
      ${support}${ctas}
      ${!slide.ctas && pager ? `<div class="pager">${pager}</div>` : ''}</div>`;
  }
  throw new Error('unknown slide type ' + slide.t);
}

const fitScript = `
function fitAll(){
  const report=[];
  const groups={};
  document.querySelectorAll('.fit').forEach(box=>{
    const inner=box.firstElementChild;
    let fs=+box.dataset.max, min=+box.dataset.min;
    const ok=()=>inner.offsetHeight<=box.clientHeight && inner.scrollWidth<=inner.clientWidth+1;
    inner.style.setProperty('--fs',fs+'px');
    while(!ok() && fs>min){fs-=2;inner.style.setProperty('--fs',fs+'px');}
    box.dataset.fs=fs;
    if(box.dataset.group){(groups[box.dataset.group]=groups[box.dataset.group]||[]).push(box);}
  });
  Object.values(groups).forEach(list=>{
    const m=Math.min(...list.map(b=>+b.dataset.fs));
    list.forEach(b=>{b.firstElementChild.style.setProperty('--fs',m+'px');b.dataset.fs=m;});
  });
  document.querySelectorAll('.fit').forEach(box=>{
    const inner=box.firstElementChild;
    const fit=inner.offsetHeight<=box.clientHeight && inner.scrollWidth<=inner.clientWidth+1;
    report.push({fs:+box.dataset.fs,min:+box.dataset.min,fit});
  });
  return report;
}
document.fonts.ready.then(()=>{window.__fit=fitAll();document.body.dataset.ready='1';});
`;

const page = (inner) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${inner}<script>${fitScript}</script></body></html>`;

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const results = [];
  const problems = [];
  for (const day of campaign.days) {
    if (only && !only.includes(day.day)) continue;
    const dir = path.join(OUT, 'day-' + pad2(day.day));
    fs.mkdirSync(dir, { recursive: true });
    const total = day.slides.length;
    for (let i = 0; i < total; i++) {
      const html = page(await slideHtml(day, day.slides[i], i, total));
      const p = await ctx.newPage();
      await p.setContent(html, { waitUntil: 'load' });
      await p.waitForSelector('body[data-ready="1"]');
      const rep = await p.evaluate(() => window.__fit);
      const file = path.join(dir, 'slide-' + pad2(i + 1) + '.png');
      await p.screenshot({ path: file, clip: { x: 0, y: 0, width: W, height: H } });
      await p.close();
      rep.forEach((r) => { if (!r.fit) problems.push(`day ${day.day} slide ${i + 1}: text does not fit at min size ${r.min}px`); });
      const small = rep.filter((r) => r.fs < 70 && r.min < 70).length; // informational
      results.push({ day: day.day, slide: i + 1, file: path.relative(OUT, file), sizes: rep.map((r) => r.fs) });
    }
  }
  fs.writeFileSync(path.join(OUT, 'render-report.json'), JSON.stringify(results, null, 1));
  await browser.close();
  console.log(`rendered ${results.length} slides -> ${OUT}`);
  if (problems.length) { console.log('OVERFLOW:\n' + problems.join('\n')); process.exitCode = 1; }
}
main().catch((e) => { console.error(e); process.exit(1); });
