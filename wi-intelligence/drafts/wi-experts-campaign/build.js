// Renders the Wi Experts 14-day campaign from campaign.json.
//   node build.js            -> PNGs in ../../exports/wi-experts-campaign/
//   H=1350 node build.js     -> 4:5 instead of the default 3:4 (1080x1440)
//   ONLY=3,12 node build.js  -> only those days
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');
const { chromium } = require('playwright');

const W = 1080;
const H = parseInt(process.env.H || '1350', 10);
const ROOT = __dirname;
const OUT = path.resolve(ROOT, '../../exports/wi-experts-campaign' + (H === 1350 ? '' : '-' + W + 'x' + H));
const campaign = JSON.parse(fs.readFileSync(path.join(ROOT, 'campaign.json'), 'utf8'));
const only = process.env.ONLY ? process.env.ONLY.split(',').map(Number) : null;

const b64 = (f) => fs.readFileSync(path.join(ROOT, 'assets', f)).toString('base64');
const FONT = `data:font/woff2;base64,${b64('bricolage-grotesque-opsz.woff2')}`;
const LOGO = `data:image/png;base64,${b64('wi-logo-3d.png')}`;

// Brand Book v1.3 tokens
const T = { ink: '#0B1828', paper: '#F6F4EF', blue: '#2778E1', green: '#7CD256', slate: '#4A5562', stone: '#E6E3DB', white: '#FFFFFF' };
const GROUNDS = ['Green', 'Blue', 'Paper']; // post 1,4,7.. Green; 2,5,8.. Blue; 3,6,9.. Paper
const groundOf = (day) => GROUNDS[(day - 1) % 3];
const LOOK = {
  Green: { bg: T.green, fg: T.ink, soft: 'rgba(11,24,40,.6)', dash: 'rgba(11,24,40,.35)', tint: 'rgba(255,255,255,.22)' },
  Blue: { bg: T.blue, fg: '#fff', soft: 'rgba(255,255,255,.75)', dash: 'rgba(255,255,255,.55)', tint: 'rgba(255,255,255,.12)' },
  Paper: { bg: T.paper, fg: T.ink, soft: T.slate, dash: 'rgba(11,24,40,.3)', tint: 'rgba(11,24,40,.04)' },
};

const css = `
@font-face{font-family:'Bricolage';src:url(${FONT}) format('woff2');font-weight:200 800;font-style:normal}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;background:#000}
.slide{position:relative;width:${W}px;height:${H}px;overflow:hidden;font-family:'Bricolage',system-ui,sans-serif;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;color:${T.ink};background:${T.paper}}
.g-Green{background:${T.green};color:${T.ink}} .g-Blue{background:${T.blue};color:#fff} .g-Paper{background:${T.paper};color:${T.ink}}
em{font-style:normal}
.g-Paper em{color:${T.blue}}
.g-Green em{color:${T.ink};box-shadow:inset 0 -.3em 0 #fff}
.g-Blue em{color:${T.ink}}
.dot{color:${T.green}} .g-Green .dot{color:#fff}
.wi-inline{height:.92em;width:auto;vertical-align:-.13em;margin:0 .03em}
.eyebrow{font-size:22px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${T.slate}}

.fit{overflow:hidden;display:flex;flex-direction:column}
.fit.mid{justify-content:center}.fit.end{justify-content:flex-end}.fit.start{justify-content:flex-start}
.fit-in{width:100%}
.hl-box .fit,.sup-box .fit,.hl-top .fit,.hl-bottom .fit,.word-box .fit,.hook-box .fit,.line .fit{height:100%}
.hl{font-weight:800;letter-spacing:-.04em;line-height:.97;font-size:var(--fs)}
.sub{font-weight:600;letter-spacing:-.025em;line-height:1.12;font-size:calc(var(--fs)*.46);margin-top:calc(var(--fs)*.3);color:${T.slate}}
.sub em{font-weight:700}

/* chip + hero */
.chip{position:absolute;top:56px;right:56px;width:96px;height:96px;border-radius:28px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px -14px rgba(11,24,40,.4)}
.chip img{width:68px;height:auto}
.corner{position:absolute;top:0;right:0;width:156px;height:136px;padding:24px 32px 24px 36px;border-radius:0 0 0 44px;background:#fff;display:flex;align-items:center;justify-content:center}
.corner img{width:100%;height:auto}
.plainlogo{position:absolute;top:56px;right:64px;width:96px;height:auto}
.hook-box{position:absolute;left:72px;top:72px;right:210px;height:250px}
.word-box{position:absolute;left:36px;right:36px;text-align:center;height:300px}
.word-box .hl{font-size:var(--fs);letter-spacing:-.06em;line-height:.85;white-space:nowrap}
.arch{position:absolute;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;overflow:hidden}
.arch.ph{border:4px dashed var(--dash);border-bottom:none;background:var(--tint)}
.arch .l1{font-size:30px;font-weight:700}.arch .l2{font-size:22px;font-weight:500;max-width:380px;line-height:1.35}
.arch img{width:100%;height:100%;object-fit:contain;object-position:bottom}
.swipe{position:absolute;right:56px;bottom:56px;display:flex;align-items:center;gap:12px;font-size:28px;font-weight:700;border-radius:999px;padding:16px 32px;z-index:3}
.g-Green .swipe,.g-Paper .swipe{background:${T.ink};color:#fff}.g-Blue .swipe{background:#fff;color:${T.blue}}

/* poster band */
.band{position:absolute;left:0;right:0;bottom:0;height:290px;background:#fff;padding:40px 56px 40px 64px;display:flex;align-items:center;gap:40px;color:${T.ink};z-index:3}
.band .col{flex:1;min-width:0;height:100%;display:flex;flex-direction:column;gap:12px}
.band .eyebrow{font-size:20px;flex:none}
.band .line{flex:1;min-height:0}
.band .line .hl{font-weight:600;letter-spacing:-.01em;line-height:1.2}
.band .status{flex:none;display:flex;align-items:center;gap:10px;font-size:26px;font-weight:700}
.band .status i{width:12px;height:12px;border-radius:50%;background:${T.green};display:block}
.qrcard{flex:none;width:196px;padding:16px 16px 12px;border:2px solid ${T.stone};border-radius:26px;background:#fff;text-align:center}
.qrcard svg{width:160px;height:160px;display:block}
.qrcard div{font-size:17px;font-weight:700;margin-top:8px}

/* inner slides (Paper) */
.inner .top{position:absolute;left:80px;right:80px;top:64px;display:flex;justify-content:space-between;align-items:flex-start}
.inner .top .eyebrow{margin-top:14px}
.inner .top img{width:84px;height:auto;display:block}
.inner .hl-box{position:absolute;left:80px;right:80px;top:200px;bottom:170px}
.foot{position:absolute;left:80px;right:80px;bottom:60px;display:flex;align-items:center;justify-content:space-between}
.pager{font-size:24px;font-weight:700;letter-spacing:.14em;color:${T.slate}}
.bars{display:flex;gap:8px;color:${T.ink}}.bars b{display:block;height:8px;border-radius:4px;background:currentColor;opacity:.2;width:34px}.bars b.on{opacity:1;width:64px;background:${T.blue}}
.step .num{position:absolute;left:74px;top:190px;font-size:300px;font-weight:800;letter-spacing:-.07em;line-height:.8;color:${T.blue}}
.step .hl-box{top:520px}
.th-expert .num{color:${T.ink}}

/* closing (v1.3 slide 3) */
.closing .hl-box{position:absolute;left:80px;right:80px;top:190px;height:290px;text-align:center}
.closing .hl-box .hl,.closing .hl-box .sub{text-align:center}
.closing .qr{position:absolute;left:340px;top:500px;width:400px;height:400px;padding:48px;background:#fff;border-radius:56px;box-shadow:0 30px 60px -30px rgba(11,24,40,.3)}
.closing .qr svg{width:304px;height:304px;display:block}
.closing .after{position:absolute;left:0;right:0;top:940px;display:flex;flex-direction:column;align-items:center}
.closing .cta{font-size:54px;font-weight:800;letter-spacing:-.03em}
.closing .pill{margin-top:22px;background:${T.green};color:${T.ink};border-radius:999px;padding:14px 34px;font-size:30px;font-weight:700}
.closing .scan{margin-top:22px;font-size:26px;color:${T.slate}}

/* split: need on Paper, expertise on the day's ground */
.split{background:${T.paper}}
.split .half-top{position:absolute;left:0;right:0;top:0;height:${H / 2}px;background:${T.paper};color:${T.ink}}
.split .half-bottom{position:absolute;left:0;right:0;bottom:0;height:${H / 2}px}
.split .eyebrow{position:absolute;left:72px;top:72px}
.split .hl-top{position:absolute;left:72px;right:72px;top:150px;height:${H / 2 - 150 - 84}px;color:${T.ink}}
.split .hl-top em{box-shadow:none;color:${T.blue}}
.split .hl-top .dot{color:${T.green}}
.split .hl-bottom{position:absolute;left:72px;right:72px;top:${H / 2 + 84}px;height:${H / 2 - 84 - 150}px}
.split.has-ctas .hl-bottom{height:200px}
.split .seam{position:absolute;left:50%;top:50%;width:124px;height:124px;margin:-62px 0 0 -62px;border-radius:34px;background:#fff;box-shadow:0 14px 34px -14px rgba(11,24,40,.5);display:flex;align-items:center;justify-content:center}
.split .seam img{width:88px;height:auto}
.split .pager{position:absolute;right:72px;bottom:56px;color:var(--soft)}
.split .support{position:absolute;left:72px;right:72px;top:${H / 2 + 84 + 200 + 4}px;font-size:32px;font-weight:600;letter-spacing:-.02em;line-height:1.15;color:var(--soft)}
.split .ctas{position:absolute;left:72px;right:72px;bottom:104px;display:flex;gap:28px}
.split .ctas .c{flex:1}
.split .ctas .q{font-size:24px;font-weight:600;color:var(--soft);margin-bottom:12px}
.split .ctas .b{height:88px;border-radius:44px;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:800;letter-spacing:-.02em}
.g-Green .b.consumer{background:#fff;color:${T.ink}}.g-Green .b.expert{background:${T.ink};color:#fff}
.g-Blue .b.consumer{background:#fff;color:${T.blue}}.g-Blue .b.expert{background:${T.green};color:${T.ink}}
.split .ctafoot{position:absolute;left:72px;right:72px;bottom:48px;text-align:center;font-size:24px;font-weight:600;color:var(--soft)}
`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function rich(raw, { dot = true } = {}) {
  let s = raw;
  if (dot) {
    if (/\.\*$/.test(s)) s = s.replace(/\.\*$/, '{dot}*');
    else if (/\.$/.test(s)) s = s.replace(/\.$/, '{dot}');
  }
  return esc(s)
    .replace(/\{Wi\}/g, `<img class="wi-inline" src="${LOGO}" alt="Wi">`)
    .replace(/\{dot\}/g, '<span class="dot">.</span>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>');
}
const pad2 = (n) => String(n).padStart(2, '0');
const EYEBROW_TAG = { consumer: 'Find an expert', expert: 'For experts', both: 'Two sides' };
const fitBox = (html, { max, min = 44, align = 'start', group = '' }) =>
  `<div class="fit ${align}" data-max="${max}" data-min="${min}" data-group="${group}"><div class="fit-in">${html}</div></div>`;
const qrSvg = (url) => QRCode.toString(url, { type: 'svg', margin: 0, color: { dark: T.ink, light: '#0000' }, errorCorrectionLevel: 'M' });
const photoFile = (day) => {
  const f = path.join(ROOT, 'assets', 'photos', 'day-' + pad2(day) + '.png');
  return fs.existsSync(f) ? 'data:image/png;base64,' + fs.readFileSync(f).toString('base64') : null;
};
const archHtml = (day, brief, style) => {
  const ph = photoFile(day);
  if (ph) return `<div class="arch" style="${style}"><img src="${ph}" alt=""></div>`;
  return `<div class="arch ph" style="${style}"><div class="l1">[Photo]</div><div class="l2">${esc(brief || 'One real person, waist up, cut out.')}</div></div>`;
};

async function slideHtml(day, slide, idx, total) {
  const a = day.audience;
  const th = slide.th || (slide.t === 'split' ? 'both' : a);
  const ground = groundOf(day.day);
  const look = LOOK[ground];
  const vars = `--dash:${look.dash};--tint:${look.tint};--soft:${look.soft}`;
  const eyebrow = `Day ${pad2(day.day)} · ${EYEBROW_TAG[th]}`;
  const link = campaign.links[th === 'expert' ? 'expert' : 'consumer'];
  const pager = total > 1 ? `${pad2(idx + 1)} / ${pad2(total)}` : '';
  const bars = total > 1 ? `<div class="bars">${Array.from({ length: total }, (_, i) => `<b class="${i === idx ? 'on' : ''}"></b>`).join('')}</div>` : '';
  const innerTop = `<div class="top"><div class="eyebrow">${eyebrow}</div><img src="${LOGO}" alt="Wi"></div>`;
  const word = (top, max) => `<div class="word-box" style="top:${top}px">${fitBox(`<div class="hl">${esc(slide.word || '')}</div>`, { max, min: 120, align: 'start' })}</div>`;

  if (slide.t === 'cover') {
    const chip = ground === 'Paper' ? `<img class="plainlogo" src="${LOGO}" alt="Wi" style="top:56px;right:64px">` : `<div class="corner"><img src="${LOGO}" alt="Wi"></div>`;
    return `<div class="slide g-${ground}" style="${vars}">${chip}
      <div class="hook-box">${fitBox(`<div class="hl">${rich(slide.headline)}</div>`, { max: 100, min: 52 })}</div>
      ${slide.word ? word(350, 300) : ''}
      ${archHtml(day.day, slide.photo, 'left:220px;width:640px;height:860px;bottom:0;border-radius:320px 320px 0 0')}
      <div class="swipe">Swipe <span>→</span></div></div>`;
  }

  if (slide.t === 'poster') {
    const qr = await qrSvg(link.url);
    return `<div class="slide g-${ground}" style="${vars}">
      <div class="chip"><img src="${LOGO}" alt="Wi"></div>
      <div class="hook-box" style="right:200px;height:250px">${fitBox(`<div class="hl">${rich(slide.headline)}</div>`, { max: 84, min: 44 })}</div>
      ${slide.word ? word(330, 280) : ''}
      ${archHtml(day.day, slide.photo, `left:260px;width:560px;top:420px;height:${H - 290 - 420}px;border-radius:280px 280px 0 0`)}
      <div class="band"><div class="col"><div class="eyebrow">${eyebrow}</div><div class="line">${fitBox(`<div class="hl">${rich(slide.support, { dot: false })}</div>`, { max: 38, min: 24 })}</div><div class="status"><i></i>Coming soon. Stay tuned.</div></div>
      <div class="qrcard">${qr}<div>${link.label}</div></div></div></div>`;
  }

  if (slide.t === 'statement') {
    const sub = slide.sub ? `<div class="sub">${rich(slide.sub, { dot: false })}</div>` : '';
    return `<div class="slide inner g-Paper th-${th}">${innerTop}
      <div class="hl-box">${fitBox(`<div class="hl">${rich(slide.text)}</div>${sub}`, { max: 112, min: 56, align: 'mid' })}</div>
      <div class="foot">${bars}<div class="pager">${pager}</div></div></div>`;
  }

  if (slide.t === 'step') {
    const sub = slide.sub ? `<div class="sub">${rich(slide.sub, { dot: false })}</div>` : '';
    return `<div class="slide inner step g-Paper th-${th}">${innerTop}
      <div class="num">${pad2(slide.n)}</div>
      <div class="hl-box">${fitBox(`<div class="hl">${rich(slide.text)}</div>${sub}`, { max: 92, min: 48, align: 'start' })}</div>
      <div class="foot">${bars}<div class="pager">${pager}</div></div></div>`;
  }

  if (slide.t === 'closing') {
    const qr = await qrSvg(link.url);
    const sub = slide.sub ? `<div class="sub">${rich(slide.sub, { dot: false })}</div>` : '';
    return `<div class="slide inner closing g-Paper th-${th}">${innerTop}
      <div class="hl-box">${fitBox(`<div class="hl">${rich(slide.headline)}</div>${sub}`, { max: 96, min: 52, align: 'mid' })}</div>
      <div class="qr">${qr}</div>
      <div class="after"><div class="cta">${link.label}</div><div class="pill">Coming soon. Stay tuned.</div><div class="scan">Scan, or tap the link in bio · getwi.app</div></div></div>`;
  }

  if (slide.t === 'split') {
    const ctas = slide.ctas ? `
      <div class="ctas">
        <div class="c"><div class="q">Looking for professional guidance?</div><div class="b consumer">${campaign.links.consumer.label}</div></div>
        <div class="c"><div class="q">Have professional expertise?</div><div class="b expert">${campaign.links.expert.label}</div></div>
      </div>
      <div class="ctafoot">Coming soon. Stay tuned. · getwi.app · link in bio</div>` : '';
    const support = slide.support ? `<div class="support">${rich(slide.support, { dot: false })}</div>` : '';
    return `<div class="slide split g-${ground} ${slide.ctas ? 'has-ctas' : ''}" style="${vars};background:${T.paper}">
      <div class="half-top"></div><div class="half-bottom g-${ground}"></div>
      <div class="eyebrow">${eyebrow}</div>
      <div class="hl-top">${fitBox(`<div class="hl">${rich(slide.top)}</div>`, { max: 112, min: 52, align: 'end', group: 'sp' })}</div>
      <div class="hl-bottom">${fitBox(`<div class="hl">${rich(slide.bottom)}</div>`, { max: 112, min: 52, align: 'start', group: 'sp' })}</div>
      <div class="seam"><img src="${LOGO}" alt="Wi"></div>
      ${support}${ctas}${!slide.ctas && pager ? `<div class="pager">${pager}</div>` : ''}</div>`;
  }
  throw new Error('unknown slide type ' + slide.t);
}

const fitScript = `
function fitAll(){
  const report=[], groups={};
  document.querySelectorAll('.fit').forEach(box=>{
    const inner=box.firstElementChild;
    let fs=+box.dataset.max, min=+box.dataset.min;
    const wOf=()=>{const r=document.createRange();r.selectNodeContents(inner);return r.getBoundingClientRect().width;};
    const ok=()=>inner.offsetHeight<=box.clientHeight && inner.scrollWidth<=inner.clientWidth+1 && wOf()<=inner.clientWidth+1;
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
    const wOf2=(()=>{const r=document.createRange();r.selectNodeContents(inner);return r.getBoundingClientRect().width;})();
    const fit=inner.offsetHeight<=box.clientHeight && inner.scrollWidth<=inner.clientWidth+1 && wOf2<=inner.clientWidth+1;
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
