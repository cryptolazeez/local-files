# Wi · Roshni — Diwali Ad Storyboard

Nov 7, 2026 · @White HAT

## Overview

Roshni is a 40-second vertical Diwali ad. Sharma ji's lights fail an hour before puja, and no electrician will come. Wi routes his question to the one colleague who knows someone, and the story ends with two strangers lighting the first diya together.

| Spec | Value |
| --- | --- |
| Length | 40 sec, 10 frames |
| Format | 9:16 vertical, 1080 × 1920, 25 fps |
| Market | India, Hyderabad Android pilot |
| Language | Hinglish dialogue, burned-in English subtitles |
| Look | Live-action cinematic realism, with motion graphics for the Wi UI and mascot |
| Product shown | Intelligence circle: a question routed to one trusted person |
| End line | Wi knows who knows. · Happy Diwali |
| Air date | Sunday, 8 Nov 2026 |

How to read each frame card: **Shot** is the camera setup, **Image prompt** makes the still keyframe, **Video prompt** animates that keyframe in an image-to-video tool, and **Motion graphics** is the overlay added in the edit. Everything about Wi (UI, mascot, route line, supers) is overlaid as motion graphics, never generated inside the video, so the brand stays accurate.

## Look and feel

The film should look shot, not generated: a real Hyderabad society on a real Diwali night, graded like an Indian feature film. AI footage gives itself away through oversaturated orange and teal, plastic skin, perfect symmetry and glowing edges, so every prompt actively steers away from those.

| Element | Rule |
| --- | --- |
| Camera | ARRI Alexa Mini look, 35 mm for wides, 50 mm for mediums, 85 mm for close-ups |
| Movement | Handheld micro-shake, slow push-ins. No drone moves or impossible orbits |
| Grade | Kodak Portra 400 / Vision3 500T emulation, lifted blacks, soft highlight rolloff, saturation around 80% |
| Light | Motivated sources only: string lights, diyas, phone screens, tube lights, blue dusk |
| Skin | Real texture, pores, sweat, uneven tone. Indian skin tones graded true, never orange |
| Production design | Lived-in middle-class flat: faded paint, steel almirah, plastic chairs, scooters below, a cable mess on the balcony |
| Texture | Fine 35 mm grain, slight halation on practical lights, mild chromatic aberration at the edges |

### Global prompt suffix

Add this to the end of every image prompt:

```text
photorealistic cinematic film still, shot on ARRI Alexa, Kodak Vision3 500T film emulation, natural muted colour grade, lifted blacks, soft highlight rolloff, fine 35mm film grain, slight halation on practical lights, real skin texture with pores, candid unposed moment, lived-in Indian middle-class setting, motivated practical lighting, 9:16 vertical
```

### Negative prompt

Use this wherever the tool accepts one:

```text
oversaturated, orange and teal, HDR, glossy, plastic skin, airbrushed, CGI, 3D render, cartoon, illustration, symmetrical face, perfect teeth, glowing edges, bokeh balls everywhere, lens flare spam, fantasy lighting, extra fingers, distorted hands, text, watermark, logo
```

## Cast and locations

Paste each character description word for word into every prompt that character appears in. Keeping the wording identical is what keeps faces and costumes consistent from frame to frame. Generate one reference portrait per character first, then pass it as the image reference for each later frame.

| Character | Prompt description (copy exactly) | Role |
| --- | --- | --- |
| Sharma ji | Indian man, 58, slightly heavy build, salt-and-pepper hair combed back, thick grey moustache, thin gold-rimmed spectacles, cream cotton kurta with a faint mustard border, white pyjama, brown leather chappals, steel watch | Lead. Proud, then cornered, then warm |
| Mrs. Sharma | Indian woman, 54, hair in a low bun, small red bindi, maroon cotton saree with gold border, glass bangles | Voice off-screen, seen in the background of 06 |
| Gupta ji (neighbour) | Indian man, 55, lean, balding, neat black moustache, white kurta with a grey Nehru jacket, a thin red mauli thread on his wrist | Friendly rival. Teases, then gets curious |
| Sahil | Indian man, 25, slim, short fade haircut, light stubble, faded blue-and-white checked half-sleeve shirt, dark trousers, worn black canvas toolbag, small torch | Electrician. Calm, kind, quick |
| Verma | Indian man, 40, round face, trimmed beard, office polo shirt | Shown only as a Wi avatar and message, never on camera |

| Location | Prompt description (copy exactly) |
| --- | --- |
| Society exterior | Four-storey 1990s apartment block in Hyderabad, cream paint stained by monsoon, grilled balconies, potted tulsi and money plants, scooters and a Maruti parked below, a neem tree in the courtyard |
| Sharma balcony | Third-floor grilled balcony, plastic chair, a dense web of warm-white and amber jhalar string lights, an extension board taped to the wall, an old switchboard with exposed screws |
| Sharma living room | Small living room, beige sofa with a crochet cover, steel almirah, wall calendar, tube light switched off, a puja corner with a brass thali, marigold garlands and a rangoli at the door |

## Storyboard: frames 01–05

This first half runs from pride to blackout to the Wi route. End every image prompt with the global suffix and pass the character reference portraits in as image references.

### 01 · The brightest balcony · 0:00–0:03

|  |  |
| --- | --- |
| Shot | Wide, low angle from the courtyard, 35 mm, handheld, slow tilt up |
| Action | Sharma ji's balcony glows brighter than any other. Gupta ji and two neighbours stop below and look up |
| Dialogue | **Gupta ji:** "Sharma ji, iss baar toh poori society haar gayi!" (Sharma ji, the whole society lost to you this year!) |
| SFX | Jhalar hum, distant crackers, kids laughing, soft festive shehnai bed |

**Image prompt**

```text
Low-angle wide shot from a courtyard at Diwali dusk looking up at a four-storey 1990s apartment block in Hyderabad, cream paint stained by monsoon, grilled balconies. One third-floor balcony is covered in a dense web of warm-white and amber jhalar string lights, clearly brighter than every other balcony. In the foreground, slightly out of focus, an Indian man, 55, lean, balding, neat black moustache, white kurta with grey Nehru jacket, points up and laughs, with two neighbours beside him. Scooters and a Maruti parked, neem tree branches at the frame edge, deep blue dusk sky
```

**Video prompt** (image-to-video, 3 s)

```text
Slow handheld tilt up from the neighbours to the glowing balcony. String lights twinkle gently and unevenly. The neighbour in the white kurta points and laughs naturally. A child runs through the background with a sparkler. Subtle camera breathing, no zoom, realistic motion
```

**Motion graphics**

- Location super, bottom left, fades in at 0.4 s: *Hyderabad · Diwali* in Bricolage Grotesque 600, Paper white at 90%, small caps
- Subtitle bar from 0.6 s (subtitle spec below)

### 02 · Click. · 0:03–0:06

|  |  |
| --- | --- |
| Shot | Medium on Sharma ji, 50 mm, then a hard cut to the same frame in darkness |
| Action | Sharma ji puffs out his chest and adjusts his specs. Click: every light dies |
| Dialogue | **Mrs. Sharma (off-screen):** "Puja 6 baje hai, Sharma ji!" (Puja is at 6, Sharma ji!) |
| SFX | Hum, then a relay click, then total silence, then one far-off cracker |

**Image prompt A** (lit)

```text
Medium shot on a third-floor grilled balcony at dusk. Indian man, 58, slightly heavy build, salt-and-pepper hair combed back, thick grey moustache, thin gold-rimmed spectacles, cream cotton kurta with a faint mustard border, hands on hips, chest puffed, proud half-smile looking down. Behind him a dense web of warm-white and amber jhalar lights, a plastic chair, potted tulsi. Warm light on his face from the bulbs
```

**Image prompt B** (blackout)

```text
The exact same composition, but every string light is off. The balcony is almost black, lit only by blue dusk sky and faint spill from neighbouring flats. The same Indian man, 58, gold-rimmed spectacles, cream kurta, frozen mid-smile, eyes widening. Low light, heavy grain, realistic underexposure
```

**Video prompt** (A → B, 3 s, first and last frame)

```text
The man adjusts his spectacles proudly, then the lights cut out instantly with no fade. He freezes and his smile drops slowly. Hold on him in the blue darkness. Slight handheld drift
```

**Motion graphics**

- At the blackout cut, a timestamp super slams in top right: **5:12 PM**, Bricolage 800, Paper white. Scale 110% to 100% over 4 frames, no bounce
- 2-frame white flash on the click, at 15% opacity

### 03 · Nobody's coming · 0:06–0:11

|  |  |
| --- | --- |
| Shot | Rapid montage: 3 inserts of about 1 s each, then a low-angle reaction |
| Action | Caretaker's phone switched off. Three electricians turn him down. Gupta ji smirks up from below |
| Dialogue | **Electricians:** "Diwali hai bhaiya…" / "Kal aata hoon…" (It's Diwali… / I'll come tomorrow…) · **Gupta ji:** "Kya hua? Roshni bhi chhutti pe chali gayi?" (What happened? Even the lights took a holiday?) |
| SFX | Ring, "switched off" tone, ring, decline beep, call-cut beep, all on the beat |

**Image prompt A** (pacing)

```text
Small dark living room, beige sofa with crochet cover, steel almirah, tube light off. Indian man, 58, salt-and-pepper hair, thick grey moustache, gold-rimmed spectacles, cream kurta, pacing with an Android phone pressed to his ear, other hand on his forehead, frustrated. In the corner a brass puja thali with unlit diyas and marigold garlands. Lit only by the phone screen and blue window light
```

**Image prompt B** (Gupta ji)

```text
Low-angle medium from a courtyard at night. Indian man, 55, lean, balding, neat black moustache, white kurta with grey Nehru jacket, red mauli thread on his wrist, arms crossed, smirking up at a dark balcony. Other balconies behind him glow with festive lights, kids with sparklers blurred in the background
```

**Video prompt** (each insert 1 s)

```text
A: He paces two steps, lowers the phone, looks at the screen in disbelief, raises it again. Handheld, slightly urgent.
B: The neighbour tilts his head and smirks, says a line, and shakes his head with amusement. Sparkler light flickers on his face
```

**Motion graphics**

- Call cards over the pacing shots, as Paper-white squircle chips (24 px radius) sliding in from the right one after another: *Caretaker · Switched off* → *Raju electrician · Declined* → *Ali electrician · Declined* → *Babu electrician · Call ended*. Each one stacks and pushes the previous card up and dims it to 40%
- The timestamp ticks **5:12 → 5:19**, with a digit-roll animation

### 04 · Mascot enters · 0:11–0:14

|  |  |
| --- | --- |
| Shot | Over-the-shoulder close-up, 50 mm, then a push-in on the phone screen |
| Action | Cornered, Sharma ji opens Wi. The mascot pops up holding a tiny diya, glances at the dark balcony, gives a thumbs-up |
| Dialogue | **Sharma ji (muttering):** "Chalo, aaj tujhe bhi aazma lete hain." (Fine, let's try you out today.) |
| SFX | Soft Wi UI chime, a small "pop" for the mascot |

**Image prompt**

```text
Over-the-shoulder close-up of an Indian man, 58, salt-and-pepper hair, gold-rimmed spectacles, cream kurta, sitting on a beige sofa in a dark room, holding an Android phone in both hands. The phone screen faces the camera and shows a flat pure green screen (#00FF00) for compositing. His face reflects soft white light from the screen, with a sceptical but hopeful look. Shallow depth of field
```

**Video prompt** (3 s)

```text
The man exhales, raises an eyebrow, taps the phone once with his thumb. The camera pushes in slowly toward the phone screen. Screen stays solid green with no content. Natural hand micro-movement
```

**Motion graphics**

- Track the Wi app UI onto the green screen (Mocha / After Effects corner pin)
- The Wi app opens on Paper #F6F4EF with the Wi logo, which scales up from the icon over 8 frames
- **Mascot entry:** the mascot (supplied plush asset) pops up from the bottom of the screen with an overshoot (scale 0 → 108% → 100%, 10 frames), holding a tiny diya with a real flicker loop. It glances left toward the dark balcony (a 6-frame head turn), then gives a thumbs-up. It never talks
- The mascot is this frame's only green element

### 05 · Wi knows who knows · 0:14–0:20

|  |  |
| --- | --- |
| Shot | Full-screen UI (the phone fills the frame), then a cutaway to Sharma ji reading |
| Action | He types the question. The circle animates. The mascot runs the route, skips the others and taps Verma. The reply rides back on the mascot's head |
| On screen | "Koi electrician jo aaj aa sake?" → **Verma (office):** "Pichhle hafte Sahil ko bulaya tha. Ekdum bharosemand." + number (I called Sahil last week. Totally reliable.) |
| SFX | Keyboard taps, a soft tick on each avatar, a warm chime on Verma, a message-received pop |

**Image prompt** (cutaway, 1 s)

```text
Close-up of an Indian man, 58, thick grey moustache, gold-rimmed spectacles, face lit softly by a phone screen in a dark room, eyebrows rising in surprise, the beginning of a smile. Background black with a faint warm diya glow out of focus
```

**Video prompt** (1 s)

```text
His eyes read the screen, then his eyebrows lift and a small relieved smile forms. Very subtle push-in
```

**Motion graphics** (the hero sequence, 5 s, full screen)

- 0.0–1.2 s: a type-on question in the Wi input bar, at 3 characters per frame, with a blinking caret
- 1.2–2.0 s: the question card lifts and the **intelligence circle** draws in: 8 avatar squircles in a ring around Sharma ji's avatar, staggered 2 frames apart, labelled *Gupta ji, Bhabhi, Rakesh (gym), Verma (office), Pinky, Mama ji, Society group, Dr. Rao*
- 2.0–3.6 s: the mascot runs along a **Wi Blue #2778E1 route line** (3 px, rounded caps) drawn on behind it, hops past 3 avatars (each dims to 30% as it passes), and taps *Verma (office)*, which scales to 115% with a soft ring pulse
- 3.6–5.0 s: Verma's reply bubble rides back on the mascot's head and lands in the chat, followed by a contact card: *Sahil · Electrician · 98xxx xxx21*, with a **Call** button
- Super, bottom: *Wi asked the one person who knew.* (Bricolage 600)
- The route line is blue because the mascot is the green element in this frame

## Storyboard: frames 06–10

The second half runs from the fix to the payoff. Frames 07 and 08 stay fully human, with no mascot and no UI, so the emotional beat isn't interrupted.

### 06 · Roshni wapas · 0:20–0:26

|  |  |
| --- | --- |
| Shot | A: close-up on hands at the switchboard, 85 mm. B: wide from the courtyard as the lights return, 35 mm |
| Action | Sahil arrives with his toolbag, torch in his mouth, fixes the board. The lights blaze back on and the society cheers. Mrs. Sharma claps in the doorway |
| Dialogue | None. Crowd cheer |
| SFX | Screwdriver clicks, a fuse snapping in, an electrical hum rising, then dhol and shehnai swell on the lights |

**Image prompt A** (the fix)

```text
Close-up at night on a balcony switchboard with exposed screws and a tangle of wires. Indian man, 25, slim, short fade haircut, light stubble, faded blue-and-white checked half-sleeve shirt, holding a small torch in his teeth, both hands working with a screwdriver, concentrated eyes. Warm torchlight on hands and wires, the rest in darkness. Worn black canvas toolbag on the floor
```

**Image prompt B** (lights return)

```text
Wide shot from an apartment courtyard at night looking up at a four-storey 1990s Hyderabad block. One third-floor balcony bursts back to life with a dense web of warm-white and amber jhalar lights. Neighbours below cheer and clap, kids wave sparklers, diyas line the courtyard ledge. Candid real crowd, motion blur on the kids
```

**Video prompt** (A 3 s → B 3 s)

```text
A: Hands twist a wire and snap the fuse in. The torch beam shakes slightly. The bulbs start flickering on in the background.
B: The string lights flicker twice and then hold steady at full glow. The crowd below erupts in cheering, people clap and kids jump. Slow handheld push-in toward the balcony
```

**Motion graphics**

- The timestamp super returns and ticks **5:43 → 5:51**, then turns from Paper white to Wi Blue at the moment the lights return
- No UI and no mascot. Real light is the hero of this frame

### 07 · Isme paise nahi · 0:26–0:31

|  |  |
| --- | --- |
| Shot | Two-shot at the front door, 50 mm, then a close-up on Sahil, 85 mm |
| Action | Sharma ji holds out a mithai box and folded cash. Sahil takes the mithai and gently pushes the cash back with his palm |
| Dialogue | **Sahil:** "Diwali toh hum sab ka tyohaar hai. Isme paise nahi." (Diwali is everyone's festival. No money for this.) |
| SFX | Music drops to a single santoor line, a faint crowd murmur outside |

**Image prompt**

```text
Two-shot at a flat's front door at night, marigold toran above, rangoli on the floor. Indian man, 58, salt-and-pepper hair, thick grey moustache, gold-rimmed spectacles, cream kurta with mustard border, holds out an open box of kaju katli and folded rupee notes. Indian man, 25, slim, short fade, light stubble, faded blue-and-white checked shirt, toolbag on his shoulder, accepts the sweet box with one hand and gently pushes the cash back with the other palm, warm humble smile. Warm string light glow behind
```

**Video prompt** (5 s)

```text
The older man offers the box and the cash. The young man takes the sweet box, shakes his head softly, pushes the cash back with his palm and smiles as he speaks. The older man pauses, moved. Slow push-in to the young man's face. Natural, unhurried acting
```

**Motion graphics**

- Subtitles only. Nothing else on screen

### 08 · Pehla diya · 0:31–0:35

|  |  |
| --- | --- |
| Shot | Insert close-up on hands, 85 mm, shallow focus, then a tilt up to both faces |
| Action | Sharma ji hands Sahil the puja diya. They light it together |
| Dialogue | **Sharma ji:** "Toh pehla diya aap jalaiye." (Then you light the first diya.) |
| SFX | Matchstick strike, a soft temple bell, a held shehnai note |

**Image prompt**

```text
Extreme close-up of two pairs of hands, one older with a steel watch and one young with a checked shirt cuff, lighting a clay diya together on a brass puja thali with marigold petals, rice and kumkum. The flame reflects on brass. Behind, out of focus, the faces of an older man with gold-rimmed spectacles and a young man, both lit warmly by the flame
```

**Video prompt** (4 s)

```text
A matchstick lights the diya wick, the flame catches and steadies. The camera slowly tilts up from the flame to the two men's faces, smiling softly at each other. Gentle flame flicker, very slow movement
```

**Motion graphics**

- Subtitles only

### 09 · Jaan-pehchaan · 0:35–0:38

|  |  |
| --- | --- |
| Shot | A: low angle on Gupta ji, 50 mm. B: high angle on Sharma ji at the balcony rail, 50 mm |
| Action | Gupta ji, now curious, calls up. Sharma ji grins. The mascot peeks out of the phone in his kurta pocket and winks |
| Dialogue | **Gupta ji:** "Electrician kahan se mila?" (Where did you find an electrician?) · **Sharma ji:** "Jaan-pehchaan hai." (I know someone.) |
| SFX | Light crowd, a wink "ting" |

**Image prompt A**

```text
Low-angle medium in a courtyard at night. Indian man, 55, lean, balding, neat black moustache, white kurta with grey Nehru jacket, looking up curiously with one hand cupped near his mouth as if calling up, festive lights all around
```

**Image prompt B**

```text
High-angle medium on a third-floor balcony glowing with warm jhalar lights. Indian man, 58, salt-and-pepper hair, thick grey moustache, gold-rimmed spectacles, cream kurta with mustard border, leaning on the grill and grinning down knowingly. An Android phone sticks out of his kurta chest pocket, its screen showing flat pure green (#00FF00)
```

**Video prompt** (1.5 s each)

```text
A: The neighbour calls up a question with a puzzled smile.
B: The older man leans on the grill, pauses for effect, grins and gives a small shrug as he answers. Natural, confident
```

**Motion graphics**

- Track the pocket phone screen and composite a Wi Paper screen onto it
- At 0:37.2 the mascot rises out of the phone up to its eyes, winks (a 4-frame blink), and ducks back down. Scale it to fit the pocket, with a slight drop shadow on the kurta so it sits in the scene

### 10 · End card · 0:38–0:40

|  |  |
| --- | --- |
| Shot | Full-screen motion graphics on Paper #F6F4EF |
| Action | The mascot walks in and sets its tiny diya beside the Wi logo |
| On screen | **Wi knows who knows.** · Happy Diwali · CTA (open decision) |
| SFX | Wi logo sound sting (ElevenLabs), a single diya bell |

**Image prompt** — none. This frame is built entirely in motion graphics.

**Motion graphics**

- 0.0 s: the frame wipes from the balcony to Paper via a soft circular iris from the diya flame of frame 08
- 0.2 s: the Wi logo scales in at the centre (90% → 100%, ease-out, 12 frames)
- 0.5 s: the mascot walks in from the left in 3 steps and places its diya beside the logo. The flame flickers in a real loop
- 0.9 s: the line **Wi knows who knows.** types on word by word in Bricolage 800, Ink #0B1828, 72 px
- 1.3 s: *Happy Diwali* and the CTA fade up beneath it in Bricolage 600, Ink at 70%
- Hold to 40.0 s

## Motion graphics system

All motion graphics follow Wi Brand Book v1.3: Paper-dominant, Bricolage Grotesque only, squircle shapes, and one green element per frame. The live action is warm and real, and the graphics are flat and clean on top of it. That contrast is what keeps the film from looking AI-made.

| Element | Spec |
| --- | --- |
| Typeface | Bricolage Grotesque only. 800 for supers and the end line, 600 for UI and labels, 400 for subtitles |
| Colours | Paper #F6F4EF, Ink #0B1828, Wi Blue #2778E1, Wi Green #7CD256 (one element per frame). Diwali amber only in the footage, never in graphics |
| Shapes | Squircles: 24 px radius for cards, 50% for avatars, 3 px rounded-cap lines |
| Easing | Ease-out cubic (0.22, 1, 0.36, 1) for entries, ease-in for exits. Overshoot only on mascot pops |
| Timing | UI elements enter over 8–12 frames at 25 fps and stagger 2 frames apart |
| Safe area | Keep all text inside 900 × 1500 px centred, clear of Reels/Shorts buttons on the right and bottom |
| Phone UI | Built in Figma from the real Wi app screens, exported as layered PNGs, corner-pinned onto green-screen phones in After Effects |
| Light wrap | 2–3 px light wrap and matched grain on every composited UI, so screens sit in the footage |

### Mascot

| Rule | Detail |
| --- | --- |
| Asset | The supplied plush mascot only. Rig it in After Effects with puppet pins on the arms, legs and blink. Never regenerate it with AI |
| Appears in | Frames 04, 05, 09, 10. Never in 06–08 |
| Role | Messenger: carries the question and brings the answer back. Never speaks |
| Signature prop | A tiny clay diya with a real flame loop, filmed or stock, not a cartoon flame |
| Green rule | When the mascot is on screen, it is the frame's only green. The route line switches to Wi Blue |
| Grounding | A contact shadow under its feet, and in frame 09 a soft shadow on the kurta |

### Subtitles

- Burned in, Bricolage 600, 44 px, Paper white with an 8% Ink drop shadow (no box)
- Two lines maximum, centred, 280 px above the bottom edge
- Hinglish dialogue on line 1 in italic, English translation on line 2 at 80% opacity
- In UI-only moments (frame 05), no subtitles, since the screen text is the dialogue

### Timestamp super (the ticking clock)

| Frame | Shows | Behaviour |
| --- | --- | --- |
| 02 | 5:12 PM | Slams in on the blackout |
| 03 | 5:12 → 5:19 | Digit roll |
| 06 | 5:43 → 5:51 | Digit roll, turns Wi Blue when the lights return |
| 07 onward | — | Hidden. The deadline has been met |

## Production pipeline and open decisions

Diwali is tomorrow, Sunday 8 Nov, so the cut has to lock tonight. The order below lets keyframes, voices and UI run at the same time.

1. **Reference portraits:** generate one neutral portrait each of Sharma ji, Gupta ji and Sahil from the cast descriptions. Approve the faces before anything else.
2. **Keyframes:** generate every image prompt with the global suffix and the negative prompt, passing the portraits as character references. Reject anything that shows the AI tells listed under Look and feel.
3. **Grade the stills:** run every keyframe through one LUT (a Portra-style film emulation) and add matching grain, so all frames share one grade before animating.
4. **Animate:** feed each graded still plus its video prompt to an image-to-video tool (Kling, Runway or Veo). Use first-and-last-frame mode for 02 and 06. Generate 3 takes and keep the most natural.
5. **Voices:** record the Hinglish lines with ElevenLabs Indian voices (an older male, a younger male, an older female, and the neighbour), then lip-sync frames 01, 03, 07, 08 and 09.
6. **Wi UI and mascot:** build the screens in Figma, animate in After Effects, corner-pin onto the green screens, and rig the mascot.
7. **Edit and sound:** cut to the timings above, add the dhol and shehnai score, SFX and the Wi logo sting, then burn in subtitles.
8. **Export:** 1080 × 1920, H.264, plus a 6-second cutdown (frames 02 → 05 → 10) for Stories.

### Open decisions

- [ ] **Mascot reveal:** the US teaser plan reveals the mascot slowly from Nov 9–22, so showing it in full here gives that away. The alternative is a silhouette until the end card. Owner: Bakhtiyar
- [ ] **CTA on the end card:** "Now piloting in Hyderabad" or a Play Store / APK link. getwi.app still describes the wrong feature, so it shouldn't be the CTA yet
- [ ] **Neighbour name:** this storyboard names him Gupta ji so he isn't confused with Sharma ji. Confirm or rename
- [ ] **Night cinematography:** this storyboard reads the brand book's "no dark mode" rule as applying to the UI only. Confirm with Sayed
- [ ] **Avatar names in the circle (frame 05):** these are placeholders. Swap in names that match the seeded demo circle (Arsalan)
