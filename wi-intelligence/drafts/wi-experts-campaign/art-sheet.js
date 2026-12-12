// Contact sheet of every illustration: node art-sheet.js [out.png]
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ill = require('./illustrations');
const FONT = fs.readFileSync(path.join(__dirname, 'assets/bricolage-grotesque-opsz.woff2')).toString('base64');
const out = process.argv[2] || '/tmp/art-sheet.png';
(async () => {
  const cell = (k, svg, w) => `<div style="width:${w}px"><div style="font:600 14px sans-serif;margin:4px 0">${k}</div>${svg}</div>`;
  const inner = ill.scenes.map((k) => cell(k, ill.scene(k), 460)).join('');
  const covers = ill.covers.map((k, i) => cell(k, `<div style="background:${['#7CD256','#2778E1','#F6F4EF'][i%3]};width:320px;height:430px;border-radius:160px 160px 0 0;overflow:hidden">${ill.cover(k, { ground: ['Green','Blue','Paper'][i%3] })}</div>`, 320)).join('');
  const html = `<style>@font-face{font-family:Bricolage;src:url(data:font/woff2;base64,${FONT});font-weight:200 800}body{margin:12px;background:#ddd;width:1960px}.g{display:flex;flex-wrap:wrap;gap:14px}svg.art{width:100%;display:block}</style><div class="g">${inner}</div><hr><div class="g">${covers}</div>`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1984, height: 800 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: out, fullPage: true }); await b.close(); console.log(out, ill.scenes.length, 'scenes', ill.covers.length, 'covers');
})();
