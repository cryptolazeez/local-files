# Minbar-e-noor — STORY style (Qasas / Prophet-story videos)

Second visual style for **storytelling videos**. The existing dark cinematic Shorts template (`minbar-shorts-motion`) is untouched; STORY is a separate variant for narrative episodes (nations, prophets' stories, Qasas al-Anbiya).

Source reference: 175 s vertical Noah story, analysed frame by frame (frames in `assets/reference/story-style/`).

## 1. What the reference does (style DNA)

| Layer | Look |
|---|---|
| World | Stylised **3D diorama**: mud-brick Arabian village, low-poly grass, palms, rock mountains, wooden ark. Real-time-engine look, soft shadows, depth of field, drifting dust/sparkle particles. |
| Characters | **2D cartoon puppets** composited into the 3D scene as billboards: thick dark ink outline, flat warm fills, big round eyes, tiny nose, simple mouth, turbans/headscarves in clay colours. Soft contact shadow on the ground. They barely animate: sway, blink, arm raise, turn. |
| Palette | Golden-hour warm: terracotta, sand, grass green, saturated sky (blue day, violet-pink dusk, slate-grey storm, deep navy night). Not near-black like the Shorts style. |
| Special figures | Idols = pale grey statues. Evil = black hooded figure with two glowing red eyes + smoke. Holy figure = see section 5 (changed for Minbar). |
| Camera | Low angle behind the crowd, slow dolly-in / orbit; rack focus; **motion-blur whip** between scenes; storm scenes add lightning flash, rain, rolling water. |
| Cuts | A new shot every 2–4 s (about 60 shots in 175 s). Mostly hard cuts and whips, a few dissolves. |
| Caption | **One word at a time**, centred, lower-middle. Keyword gets a colour (red for "Shaytan", cyan for "gates"). |
| Quote card | Dark glass rounded card at the top holding the ayah translation + gold source line. Stays for the whole ayah, text swaps per ayah. |
| End card | Brand logo, SUBSCRIBE pill, "More stories from the Quran & Sunnah". |

## 2. Layout (1080x1920, scale x1.5 from the 720x1280 reference)

| Part | Spec |
|---|---|
| Scene | Full-frame render/image, 9:16. Characters in the lower 55 %; sky / architecture above. Keep the top 25 % calm for the quote card. |
| Quote card (Q) | x 80–1000, top y 90. Fill `#0E0B08` at 82 % opacity, radius 28, 2 px border `--noor`, soft outer shadow. Padding 36. Max 5 lines. |
| Q text | Manrope 800, 44–46 px, line-height 1.25, cream `--ink`, centred. |
| Q source | Courier Prime Bold, 26 px, tracking +18 %, `--noor`, thin 1 px rule above. Format `SURAH HUD · QURAN 11:43`. This is the Minbar daleel chip, folded into the card. |
| Caption (W) | One word, centred, baseline ~ y 1420 (74 % of height). Manrope 800, 72 px, white-cream, 8 px dark stroke + soft shadow. Pop-in 4 f (scale 0.85 -> 1). |
| Keyword | Same size, colour `--noor` by default; `--alert` only for evil / danger words (max 1 colour change per ~10 words). |
| End card | Logo, SUBSCRIBE pill, line "More stories from the Quran & Sunnah" (Instrument Serif italic + `--noor`). |

Tokens (`--noor #FCC018`, `--ink #F1E5D9`, `--alert #F03030`) are inherited from the Shorts system so both styles read as one channel.

## 3. STORY scene library

1. **ESTABLISH** – wide diorama, slow dolly-in, golden or dusk sky. Sets place + time.
2. **CROWD_BACKSHOT** – camera behind 4–8 cartoon villagers facing a light source or speaker. Low angle.
3. **CLOSE_CHARACTER** – single puppet mid-frame, expression carries the line (refuse, mock, fear).
4. **IDOL_REVEAL** – grey statues on plinths, villager bowing; used for shirk beats.
5. **EVIL_WHISPER** – dusk or night, black hooded figure with red eyes beside a puppet, smoke drifts. Red keyword caption.
6. **QUOTE_ANCHOR** – any scene + quote card up for the ayah (ayah text always from the Quran.com API, see Shorts skill section 9).
7. **STORM_ESCALATION** – sky darkens, lightning, rain, water rising; faster cuts.
8. **FLOOD_WIDE** – open water, boat/ark, empty sky, aftermath statues half-sunk.
9. **WHIP_TRANSITION** – 6–8 f directional motion blur between scenes.
10. **END_CARD** – logo + subscribe + series line, 3–4 s.

## 4. Motion grammar

- Every shot moves: 4–8 % push/orbit, parallax between puppets and background.
- Hard cut on narration beat, whip on place/time change, 10 f dissolve for time jumps.
- Captions sync to the VO word onset (±2 f). Quote card fades in 8 f, swaps text with a 6 f cross-fade.
- Particles: dust motes in the day, fireflies/stars at dusk, rain + lightning flash (2 f white, 6 f decay) in storms.
- Audio: calm male narrator; cinematic ambience (wind, crowd murmur, fire, thunder, water) + whoosh on whips. Follow the channel's single audio policy. Target -14 LUFS, -1 dBTP.

## 5. Changes made to fit Minbar guardrails (please confirm)

The reference breaks three Minbar rules. Proposed fixes:

| Reference does | Minbar rule | STORY handling |
|---|---|---|
| Shows the prophet as a glowing white figure | No depiction of prophets, sahaba or Ahl al-Bayt: no faces, silhouettes, portraits | **No prophet figure at all.** Show his presence as pure light (soft beam / glowing doorway / halo bloom) and let the crowd look at it, or use his POV. Never a body or silhouette. |
| Burned-in word caption | v4 decision: no burned-in caption line in Shorts | STORY only. Shorts template stays caption-free. |
| Cartoon people in every scene | Shorts prompts say "no people" | STORY allows **cartoon non-sacred characters** (the disbelieving crowd, villagers, craftsmen). Sahaba/Ahl al-Bayt stories are not covered by this style. |

Also kept from Minbar: ayah Arabic never typed from memory, hadith only sahih/hasan with number, an alim checks the Arabic on final frames. Quote card shows the English/Roman Urdu translation; Arabic can be added as a second card variant if wanted.

## 6. Image / video prompt kit

Character consistency: generate one **character sheet** per episode first (crowd man, elder, woman, child, villain leader, hooded evil), reuse it as a reference image in every prompt.

Style suffix (scene):
`vertical 9:16, 1080x1920, stylised 3D diorama render, mud-brick Arabian village, low-poly grass, golden hour warm light, soft shadows, shallow depth of field, cartoon 2D character cutouts with thick dark outline and big round eyes, flat warm colours, subtle dust particles, no text, no watermark`

Sky variants: `blue day with soft clouds` / `violet-pink dusk with first stars` / `slate storm clouds, lightning` / `deep navy night`.

Light-presence beat (replaces the prophet figure): `a doorway filled with warm white light, soft bloom, crowd of cartoon villagers seen from behind facing it, no figure inside the light`.

Negative prompt:
`text, letters, arabic script, watermark, logo, realistic human face, photoreal skin, prophet figure, robed silhouette inside the light, gore, nudity, oversaturated neon, low resolution`

Motion prompt (image-to-video): one line per shot, e.g. `slow dolly-in behind the crowd, grass sways, dust floats, light pulses gently`.

## 7. Specs and length

- 1080x1920, 30 fps, MP4 H.264.
- Reference runs 175 s; for Shorts reach, **cut into Parts of 60–90 s** with a cliffhanger line and a NEXT PART tease. Full cut (up to ~3 min) can go on Reels / YouTube.
- Roughly 20–30 shots per 60–90 s part, 8–10 quote cards max.

## 8. Open questions

1. Confirm section 5 (prophet = light only; cartoon crowd allowed).
2. Keep the reference's cartoon-puppet-in-3D look, or push toward a flatter 2D paper-cutout look that is easier to generate consistently?
3. Which episode do we storyboard first, and in which language: English captions (as in reference) or Roman Urdu?
4. Brand end card: reuse the Minbar-e-noor logo (drop it in `assets/`).
