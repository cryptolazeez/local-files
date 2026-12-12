// Generates the Instagram posting plan (markdown) from campaign.json.
//   node build-doc.js
const fs = require('fs');
const path = require('path');
const c = JSON.parse(fs.readFileSync(path.join(__dirname, 'campaign.json'), 'utf8'));
const OUT = path.resolve(__dirname, '../../gtm/wi-experts-instagram-posting-plan.md');
const pad = (n) => String(n).padStart(2, '0');
const plain = (s) => s.replace(/\{Wi\}/g, 'Wi').replace(/\*/g, '').replace(/\n/g, ' / ');
const AUD = { consumer: 'Seeker', expert: 'Expert', both: 'Both' };
const CTA_SHORT = { consumer: 'Join the waitlist', expert: 'Join as an expert', both: 'Both CTAs' };
const TPL = { poster: 'Poster', cover: 'Cover', statement: 'Statement', step: 'Step', closing: 'Closing (QR)', split: 'Split', 'split+': 'Split + CTAs' };
const tplName = (s) => (s.t === 'split' && s.ctas ? TPL['split+'] : TPL[s.t]);
const HASH = {
  consumer: '#ExpertAdvice #AskAnExpert #CareerGuidance #ProfessionalGuidance #FindAnExpert',
  expert: '#BecomeAnExpert #ShareYourExpertise #ExpertConsulting #ProfessionalServices #Consultants',
  both: '#ExpertAdvice #BecomeAnExpert #ProfessionalGuidance #ShareYourExpertise #Consulting',
};

function slideText(s) {
  if (s.t === 'poster') return [s.headline, s.support];
  if (s.t === 'cover') return [s.headline];
  if (s.t === 'statement') return [s.text, s.sub];
  if (s.t === 'step') return [`Step ${pad(s.n)}: ${s.text}`, s.sub];
  if (s.t === 'closing') return [s.headline, s.sub];
  if (s.t === 'split') return [s.top, s.bottom, s.support, s.ctas ? 'Buttons: Join the waitlist | Join as an expert' : null];
  return [];
}
const slideLine = (s) => slideText(s).filter(Boolean).map(plain).join(' / ');
const sideOf = (s, d) => (s.t === 'split' ? 'both' : s.th || d.audience);
function alt(s, d) {
  const side = sideOf(s, d);
  const look = side === 'consumer' ? 'light paper background, dark navy text' : side === 'expert' ? 'dark navy background, white text' : 'split design, light top half and dark navy bottom half with the Wi logo on the seam';
  return `Wi Instagram ${tplName(s).toLowerCase()} slide, ${look}. Text: ${slideLine(s)}`;
}

const L = [];
const w = (s = '') => L.push(s);

w(`# ${c.name}: Instagram posting plan`);
w();
w('Dec 12, 2026 · Draft for review');
w();
w(`Theme: **${c.theme}** Flow: Curiosity → Pain points → Possibility → Wi reveal. Format: static posters and carousels only.`);
w();
w('This plan is generated from `drafts/wi-experts-campaign/campaign.json`, the same file that renders the images. Edit the copy there, then re-run the two build scripts (see section 3) so the doc and the PNGs stay in step.');
w();
w('Finished artwork is in `exports/wi-experts-campaign/`: one folder per day (`day-03/slide-01.png` …), plus `template-sheet.png` and `overview.png`.');
w();

// ---- 1 at a glance
w('## 1. Campaign at a glance');
w();
const posters = c.days.filter((d) => d.slides.length === 1).length;
const slides = c.days.reduce((n, d) => n + d.slides.length, 0);
w(`- 14 days, 1 post a day: ${posters} single posters and ${14 - posters} carousels, ${slides} images in total.`);
w('- Seeker posts (Days 1, 3, 5, 8, 11) use the **Paper** look. Expert posts (Days 2, 4, 6, 9, 12) use the **Navy** look. Two-sided posts (Days 7, 10, 13, 14) use the **Split** look: need on Paper above, expertise on Navy below.');
w('- Seekers and experts alternate through Phases 1 to 3. Phase 4 opens with the seeker reveal (Day 11), then the expert reveal (Day 12), then both sides together (Days 13 and 14).');
w();
w('| Phase | Days | Goal |');
w('| --- | --- | --- |');
w('| 1 · Curiosity | 1 to 4 | Make each side notice the gap. No product yet. |');
w('| 2 · Pain points | 5 to 7 | Name the problem on each side, then show it is one problem. |');
w('| 3 · Possibility | 8 to 10 | Picture the fix. First hints of profiles, fees and bookings. |');
w('| 4 · Wi reveal | 11 to 14 | Name Wi, show how it works, ask for the sign-up. |');
w();

// ---- 2 posting rules
w('## 2. Posting rules');
w();
w('**CTAs**');
w();
w('| Audience | CTA on image and in caption | Use on |');
w('| --- | --- | --- |');
w('| Seeker | Join the waitlist | Seeker posters and carousels |');
w('| Expert | Join as an expert | Expert posters and carousels |');
w('| Both | Both CTAs, shown as two separate buttons | Days 7, 10, 13 (last slide) and 14 |');
w();
w('**Caption format**');
w();
w('1. Caption text exactly as in each day card below (line breaks kept).');
w('2. Blank line, then the CTA line for that day.');
w('3. Blank line, then the hashtags for that audience (section 2, "Hashtags").');
w('4. Keep the first two lines strong: Instagram cuts the caption after about two lines in the feed.');
w();
w('**Links**');
w();
w('- Put the live link in the profile bio. Every image says "or tap the link in bio".');
w('- The QR codes on closing slides and posters point to `https://getwi.app` for both audiences. Set the expert URL in `campaign.json` (`links.expert.url`) once the expert registration page exists, then re-render. Do not publish placeholder links as live registration links.');
w();
w('**Hashtags** (suggested, edit before use; add the brand tag once the handle is final)');
w();
w(`- Seeker: ${HASH.consumer}`);
w(`- Expert: ${HASH.expert}`);
w(`- Both: ${HASH.both}`);
w();
w('**Alt text.** One line per slide is generated in each day card. Paste it into Instagram\'s "Alt text" field (Advanced settings) for every slide.');
w();
w('**Rhythm**');
w();
w('- Same time every day. Pick the slot once and keep it, so the grid and the audience learn it.');
w('- Within 30 minutes of posting: reply to every comment, share the post to Stories with the "Add link" sticker if available.');
w('- Do not reuse the friend-circle messaging from the Better You series in Wi Experts content.');
w();

// ---- 3 design system
w('## 3. Design system and templates');
w();
w('Matches the two live QR posters (Share & Earn on Navy, Better You on Paper) and Instagram Brand Book v1.3.');
w();
w('| Token | Value | Use |');
w('| --- | --- | --- |');
w('| Navy | #13304E | Expert ground, seeker text |');
w('| Paper | #F7F8F3 | Seeker ground |');
w('| Wi Blue | #2778E1 | Accent on Paper, the W of the logo |');
w('| Lime | #8DC41E | Accent on Navy, final full stops, CTA buttons |');
w('| Slate | #5B6B7C (Paper) / #9FB0C3 (Navy) | Eyebrows, support lines, pagers |');
w('| White | #FFFFFF | CTA band, QR cards |');
w();
w('- Font: **Bricolage Grotesque**. Headlines 800 weight, tracking −0.045em, line height 1.0. Support lines 600 weight.');
w('- Size: **1080 × 1440 px (3:4)**, the same as the two reference posters. Re-render at 1080 × 1350 (4:5) with `H=1350`.');
w('- Logo: the 3D Wi mark, top-right on single-side slides. On split slides it sits in a white circle on the seam.');
w('- Accent: one accent phrase per headline (Blue on Paper, Lime on Navy). The final full stop is always Lime.');
w('- Every post carries an eyebrow `DAY NN · FIND AN EXPERT / FOR EXPERTS / TWO SIDES` and the line "Coming soon. Stay tuned."');
w();
w('| Template | Used for | Days |');
w('| --- | --- | --- |');
w('| Poster | Single post. Headline, support line, white CTA band with QR. | 1, 2, 4, 6, 8, 9 |');
w('| Cover | Carousel slide 1. Big headline, progress bars, Swipe pill. | 3, 5, 11, 12 |');
w('| Statement | One idea per slide, optional sub line. | 3, 5, 11, 12, 13 |');
w('| Step | Big numeral plus one action, for how-it-works sequences. | 11, 12, 13 |');
w('| Closing (QR) | Last slide of a single-side carousel. Headline, QR card, CTA. | 3, 5, 11, 12 |');
w('| Split | Two-sided slides. Need on Paper, expertise on Navy. | 7, 10, 13, 14 |');
w('| Split + CTAs | Last slide of two-sided posts. Two buttons. | 7, 10, 13, 14 |');
w();
w('See `exports/wi-experts-campaign/template-sheet.png` for one sample of each.');
w();
w('**Rebuild**');
w();
w('```bash');
w('cd wi-intelligence/drafts/wi-experts-campaign');
w('npm install');
w('node build.js        # all PNGs   (ONLY=3,12 for some days, H=1350 for 4:5)');
w('node sheets.js       # template-sheet.png and overview.png');
w('node build-doc.js    # this document');
w('```');
w();
w('Headlines in `campaign.json` use `*accent*`, `{Wi}` for the inline logo, and `\\n` for line breaks. Text auto-shrinks to fit; the build prints `OVERFLOW` if anything still does not fit.');
w();

// ---- 4 calendar
w('## 4. Calendar');
w();
w('| Day | Date | Time | Phase | Side | Format | Hook | CTA | Status |');
w('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
for (const d of c.days) {
  const first = d.slides[0];
  const hook = first.t === 'split' ? `${plain(first.top)} ${plain(first.bottom)}` : plain(first.headline || first.text);
  w(`| ${pad(d.day)} | | | ${c.phases[d.phase]} | ${AUD[d.audience]} | ${d.format} | ${hook.replace(/ \/ /g, ' ')} | ${CTA_SHORT[d.audience]} | ☐ |`);
}
w();

// ---- 5 day cards
w('## 5. Day-by-day');
w();
for (const d of c.days) {
  w(`### Day ${pad(d.day)} · ${AUD[d.audience]} · ${d.format}`);
  w();
  w(`Phase ${d.phase}, ${c.phases[d.phase]}. Files: \`exports/wi-experts-campaign/day-${pad(d.day)}/\``);
  w();
  w('| Slide | Template | On the image | Alt text |');
  w('| --- | --- | --- | --- |');
  d.slides.forEach((s, i) => w(`| ${pad(i + 1)} | ${tplName(s)} | ${slideLine(s).replace(/\|/g, '/')} | ${alt(s, d).replace(/\|/g, '/')} |`));
  w();
  w('**Caption**');
  w();
  w(d.caption.split('\n').map((l) => (l ? '> ' + l : '>')).join('\n'));
  w();
  w(`**CTA line:** ${d.cta}`);
  w();
  w(`**Hashtags:** ${HASH[d.audience]}`);
  w();
}

// ---- 6 checklist
w('## 6. Pre-publish checklist');
w();
w('- ☐ Images exported at 1080 wide, PNG, in slide order. Cover first.');
w('- ☐ Text on every slide readable on a phone at arm\'s length.');
w('- ☐ Caption pasted with CTA line and hashtags. First two lines checked.');
w('- ☐ Alt text added to every slide.');
w('- ☐ Bio link is live and opens the right page (waitlist for seekers, expert page for experts).');
w('- ☐ QR code scanned from the final image on a phone.');
w('- ☐ Right side tagged correctly: Paper for seekers, Navy for experts, Split for both.');
w('- ☐ Status in the calendar updated.');
w();

// ---- 7 open items
w('## 7. Open items for review');
w();
w('1. **Colours.** The campaign brief lists Blue #195CB3. Brand Book v1.3 and the live posters use Wi Blue #2778E1, so the templates use #2778E1. Say if #195CB3 is intended.');
w('2. **Size.** The brief says 1080 × 1350. The two reference posters are 1080 × 1440, so that is the default. One flag re-renders at 1350.');
w('3. **Expert link.** Both QR codes point to getwi.app. The expert page URL is not set yet.');
w('4. **Photos.** The brief asks for real-looking people and professional settings. This pass is type-led with no photography. A photo slot (arch crop, as in the single-poster templates) can be added to the Poster and Cover templates once photos exist.');
w('5. **Copy versus Brand Book v1.3.** Several lines say "platform", "discover professionals" and use financial examples (Days 3, 7, 10). The brand book says Wi lives in WhatsApp and limits examples to the launch categories. Copy is used as written here.');
w('6. **Dates and times.** Left blank in the calendar until the start date is fixed.');
w();

fs.writeFileSync(OUT, L.join('\n'));
console.log('wrote', OUT, L.length, 'lines');
