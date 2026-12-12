# Wi Experts — 14-Day Pre-Launch Content Campaign: Instagram posting plan

Dec 12, 2026 · Draft for review

Theme: **The right people. For the right task.** Flow: Curiosity → Pain points → Possibility → Wi reveal. Format: static posters and carousels only.

This plan is generated from `drafts/wi-experts-campaign/campaign.json`, the same file that renders the images. Edit the copy there, then re-run the two build scripts (see section 3) so the doc and the PNGs stay in step.

Finished artwork is in `exports/wi-experts-campaign/`: one folder per day (`day-03/slide-01.png` …), plus `template-sheet.png` and `overview.png`.

## 1. Campaign at a glance

- 14 days, 1 post a day: 7 single posters and 7 carousels, 60 images in total.
- Seeker posts (Days 1, 3, 5, 8, 11) use the **Paper** look. Expert posts (Days 2, 4, 6, 9, 12) use the **Navy** look. Two-sided posts (Days 7, 10, 13, 14) use the **Split** look: need on Paper above, expertise on Navy below.
- Seekers and experts alternate through Phases 1 to 3. Phase 4 opens with the seeker reveal (Day 11), then the expert reveal (Day 12), then both sides together (Days 13 and 14).

| Phase | Days | Goal |
| --- | --- | --- |
| 1 · Curiosity | 1 to 4 | Make each side notice the gap. No product yet. |
| 2 · Pain points | 5 to 7 | Name the problem on each side, then show it is one problem. |
| 3 · Possibility | 8 to 10 | Picture the fix. First hints of profiles, fees and bookings. |
| 4 · Wi reveal | 11 to 14 | Name Wi, show how it works, ask for the sign-up. |

## 2. Posting rules

**CTAs**

| Audience | CTA on image and in caption | Use on |
| --- | --- | --- |
| Seeker | Join the waitlist | Seeker posters and carousels |
| Expert | Join as an expert | Expert posters and carousels |
| Both | Both CTAs, shown as two separate buttons | Days 7, 10, 13 (last slide) and 14 |

**Caption format**

1. Caption text exactly as in each day card below (line breaks kept).
2. Blank line, then the CTA line for that day.
3. Blank line, then the hashtags for that audience (section 2, "Hashtags").
4. Keep the first two lines strong: Instagram cuts the caption after about two lines in the feed.

**Links**

- Put the live link in the profile bio. Every image says "or tap the link in bio".
- The QR codes on closing slides and posters point to `https://getwi.app` for both audiences. Set the expert URL in `campaign.json` (`links.expert.url`) once the expert registration page exists, then re-render. Do not publish placeholder links as live registration links.

**Hashtags** (suggested, edit before use; add the brand tag once the handle is final)

- Seeker: #ExpertAdvice #AskAnExpert #CareerGuidance #ProfessionalGuidance #FindAnExpert
- Expert: #BecomeAnExpert #ShareYourExpertise #ExpertConsulting #ProfessionalServices #Consultants
- Both: #ExpertAdvice #BecomeAnExpert #ProfessionalGuidance #ShareYourExpertise #Consulting

**Alt text.** One line per slide is generated in each day card. Paste it into Instagram's "Alt text" field (Advanced settings) for every slide.

**Rhythm**

- Same time every day. Pick the slot once and keep it, so the grid and the audience learn it.
- Within 30 minutes of posting: reply to every comment, share the post to Stories with the "Add link" sticker if available.
- Do not reuse the friend-circle messaging from the Better You series in Wi Experts content.

## 3. Design system and templates

Matches the two live QR posters (Share & Earn on Navy, Better You on Paper) and Instagram Brand Book v1.3.

| Token | Value | Use |
| --- | --- | --- |
| Navy | #13304E | Expert ground, seeker text |
| Paper | #F7F8F3 | Seeker ground |
| Wi Blue | #2778E1 | Accent on Paper, the W of the logo |
| Lime | #8DC41E | Accent on Navy, final full stops, CTA buttons |
| Slate | #5B6B7C (Paper) / #9FB0C3 (Navy) | Eyebrows, support lines, pagers |
| White | #FFFFFF | CTA band, QR cards |

- Font: **Bricolage Grotesque**. Headlines 800 weight, tracking −0.045em, line height 1.0. Support lines 600 weight.
- Size: **1080 × 1440 px (3:4)**, the same as the two reference posters. Re-render at 1080 × 1350 (4:5) with `H=1350`.
- Logo: the 3D Wi mark, top-right on single-side slides. On split slides it sits in a white circle on the seam.
- Accent: one accent phrase per headline (Blue on Paper, Lime on Navy). The final full stop is always Lime.
- Every post carries an eyebrow `DAY NN · FIND AN EXPERT / FOR EXPERTS / TWO SIDES` and the line "Coming soon. Stay tuned."

| Template | Used for | Days |
| --- | --- | --- |
| Poster | Single post. Headline, support line, white CTA band with QR. | 1, 2, 4, 6, 8, 9 |
| Cover | Carousel slide 1. Big headline, progress bars, Swipe pill. | 3, 5, 11, 12 |
| Statement | One idea per slide, optional sub line. | 3, 5, 11, 12, 13 |
| Step | Big numeral plus one action, for how-it-works sequences. | 11, 12, 13 |
| Closing (QR) | Last slide of a single-side carousel. Headline, QR card, CTA. | 3, 5, 11, 12 |
| Split | Two-sided slides. Need on Paper, expertise on Navy. | 7, 10, 13, 14 |
| Split + CTAs | Last slide of two-sided posts. Two buttons. | 7, 10, 13, 14 |

See `exports/wi-experts-campaign/template-sheet.png` for one sample of each.

**Rebuild**

```bash
cd wi-intelligence/drafts/wi-experts-campaign
npm install
node build.js        # all PNGs   (ONLY=3,12 for some days, H=1350 for 4:5)
node sheets.js       # template-sheet.png and overview.png
node build-doc.js    # this document
```

Headlines in `campaign.json` use `*accent*`, `{Wi}` for the inline logo, and `\n` for line breaks. Text auto-shrinks to fit; the build prints `OVERFLOW` if anything still does not fit.

## 4. Calendar

| Day | Date | Time | Phase | Side | Format | Hook | CTA | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | | | Curiosity | Seeker | Static poster | Every question has an answer. But do you know whom to ask? | Join the waitlist | ☐ |
| 02 | | | Curiosity | Expert | Static poster | How many people know what you really know? | Join as an expert | ☐ |
| 03 | | | Curiosity | Seeker | Carousel · 7 slides | Everyone has an opinion. But who has the right expertise? | Join the waitlist | ☐ |
| 04 | | | Curiosity | Expert | Static poster | People already seek your expertise. Why should it stop there? | Join as an expert | ☐ |
| 05 | | | Pain points | Seeker | Carousel · 7 slides | The real problem isn't always the question. | Join the waitlist | ☐ |
| 06 | | | Pain points | Expert | Static poster | Being good at what you do is one thing. Reaching the right people is another. | Join as an expert | ☐ |
| 07 | | | Pain points | Both | Carousel · 7 slides | One person has a question. Another person has the experience. | Both CTAs | ☐ |
| 08 | | | Possibility | Seeker | Static poster | Imagine finding the right person for the question that matters. | Join the waitlist | ☐ |
| 09 | | | Possibility | Expert | Static poster | Your expertise shouldn't be limited to your contact list. | Join as an expert | ☐ |
| 10 | | | Possibility | Both | Carousel · 7 slides | The world doesn't need more noise. It needs the right connections. | Both CTAs | ☐ |
| 11 | | | Wi reveal | Seeker | Carousel · 7 slides | What if you could connect with people who know? | Join the waitlist | ☐ |
| 12 | | | Wi reveal | Expert | Carousel · 9 slides | Your knowledge has value. | Join as an expert | ☐ |
| 13 | | | Wi reveal | Both | Carousel · 9 slides | One platform. Two sides. One meaningful connection. | Both CTAs | ☐ |
| 14 | | | Wi reveal | Both | Launch poster | The right people. For the right task. | Both CTAs | ☐ |

## 5. Day-by-day

### Day 01 · Seeker · Static poster

Phase 1, Curiosity. Files: `exports/wi-experts-campaign/day-01/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Poster | Every question has an answer. / But do you know whom to ask? / Sometimes, finding the right person matters more than finding another answer. | Wi Instagram poster slide, light paper background, dark navy text. Text: Every question has an answer. / But do you know whom to ask? / Sometimes, finding the right person matters more than finding another answer. |

**Caption**

> We search Google. We watch videos. We read opinions.
>
> But when a question really matters, information alone may not be enough.
>
> You need someone who understands the subject, has real experience, and can guide you in the right direction.
>
> What if finding that person became easier?
>
> Something meaningful is coming.

**CTA line:** Join the Waitlist.

**Hashtags:** #ExpertAdvice #AskAnExpert #CareerGuidance #ProfessionalGuidance #FindAnExpert

### Day 02 · Expert · Static poster

Phase 1, Curiosity. Files: `exports/wi-experts-campaign/day-02/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Poster | How many people know / what you really know? / Years of knowledge. Real experience. Expertise worth sharing. | Wi Instagram poster slide, dark navy background, white text. Text: How many people know / what you really know? / Years of knowledge. Real experience. Expertise worth sharing. |

**Caption**

> Your expertise wasn't built overnight.
>
> It took years of learning, professional experience, difficult decisions, and problems solved.
>
> But how many people outside your existing network know what you can actually help them with?
>
> Your knowledge could reach people who are actively looking for it.
>
> A new opportunity for professionals is coming.

**CTA line:** Join as an Expert.

**Hashtags:** #BecomeAnExpert #ShareYourExpertise #ExpertConsulting #ProfessionalServices #Consultants

### Day 03 · Seeker · Carousel · 7 slides

Phase 1, Curiosity. Files: `exports/wi-experts-campaign/day-03/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Cover | Everyone has an opinion. / But who has the right expertise? | Wi Instagram cover slide, light paper background, dark navy text. Text: Everyone has an opinion. / But who has the right expertise? |
| 02 | Statement | Thinking about changing your career? | Wi Instagram statement slide, light paper background, dark navy text. Text: Thinking about changing your career? |
| 03 | Statement | Searching online for financial guidance? | Wi Instagram statement slide, light paper background, dark navy text. Text: Searching online for financial guidance? |
| 04 | Statement | Getting different answers from different people? | Wi Instagram statement slide, light paper background, dark navy text. Text: Getting different answers from different people? |
| 05 | Statement | Not sure whose advice you can trust? | Wi Instagram statement slide, light paper background, dark navy text. Text: Not sure whose advice you can trust? |
| 06 | Statement | Sometimes, you don't need another opinion. / You need someone with relevant professional experience. | Wi Instagram statement slide, light paper background, dark navy text. Text: Sometimes, you don't need another opinion. / You need someone with relevant professional experience. |
| 07 | Closing (QR) | The right guidance can start with the right person. | Wi Instagram closing (qr) slide, light paper background, dark navy text. Text: The right guidance can start with the right person. |

**Caption**

> There is no shortage of opinions online.
>
> But when it comes to important decisions, the person guiding you matters.
>
> Whether it's your career, finances, business, or another important area of life, finding someone with relevant expertise can make a difference.
>
> We're working on a better way to discover the right professionals.

**CTA line:** Join the Waitlist.

**Hashtags:** #ExpertAdvice #AskAnExpert #CareerGuidance #ProfessionalGuidance #FindAnExpert

### Day 04 · Expert · Static poster

Phase 1, Curiosity. Files: `exports/wi-experts-campaign/day-04/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Poster | People already seek your expertise. / Why should it stop there? / Your professional knowledge deserves a wider reach. | Wi Instagram poster slide, dark navy background, white text. Text: People already seek your expertise. / Why should it stop there? / Your professional knowledge deserves a wider reach. |

**Caption**

> People come to you because of what you know.
>
> Your experience, your skills, and the perspective you've developed over the years have value.
>
> But your reach shouldn't be limited to the people who already know you.
>
> Imagine making your expertise discoverable to people who are actively looking for professional guidance.
>
> That's the opportunity we're building towards.

**CTA line:** Join as an Expert.

**Hashtags:** #BecomeAnExpert #ShareYourExpertise #ExpertConsulting #ProfessionalServices #Consultants

### Day 05 · Seeker · Carousel · 7 slides

Phase 2, Pain points. Files: `exports/wi-experts-campaign/day-05/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Cover | The real problem isn't always the question. | Wi Instagram cover slide, light paper background, dark navy text. Text: The real problem isn't always the question. |
| 02 | Statement | You have an important decision to make. | Wi Instagram statement slide, light paper background, dark navy text. Text: You have an important decision to make. |
| 03 | Statement | You search online for answers. | Wi Instagram statement slide, light paper background, dark navy text. Text: You search online for answers. |
| 04 | Statement | Too much information. Too many opinions. | Wi Instagram statement slide, light paper background, dark navy text. Text: Too much information. Too many opinions. |
| 05 | Statement | Different people. Different advice. | Wi Instagram statement slide, light paper background, dark navy text. Text: Different people. Different advice. |
| 06 | Statement | But who understands your situation? | Wi Instagram statement slide, light paper background, dark navy text. Text: But who understands your situation? |
| 07 | Closing (QR) | Sometimes, you need more than information. / You need the right professional. | Wi Instagram closing (qr) slide, light paper background, dark navy text. Text: Sometimes, you need more than information. / You need the right professional. |

**Caption**

> Finding information is easy.
>
> Finding someone with the right expertise for your situation can be much harder.
>
> A search result cannot always understand your circumstances or provide the personal context you need.
>
> That's why access to the right professional matters.
>
> We're building something to make that connection easier.

**CTA line:** Join the Waitlist.

**Hashtags:** #ExpertAdvice #AskAnExpert #CareerGuidance #ProfessionalGuidance #FindAnExpert

### Day 06 · Expert · Static poster

Phase 2, Pain points. Files: `exports/wi-experts-campaign/day-06/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Poster | Being good at what you do is one thing. / Reaching the right people is another. / Let people looking for your expertise discover you. | Wi Instagram poster slide, dark navy background, white text. Text: Being good at what you do is one thing. / Reaching the right people is another. / Let people looking for your expertise discover you. |

**Caption**

> You're experienced in your field.
>
> You have knowledge to share and the ability to help people make better-informed decisions.
>
> But reaching the right audience often depends on referrals, existing clients, and personal connections.
>
> What if people looking for your professional expertise could discover you through one platform?
>
> Wi is creating a new way for professionals to connect with people who need their knowledge.

**CTA line:** Join as an Expert.

**Hashtags:** #BecomeAnExpert #ShareYourExpertise #ExpertConsulting #ProfessionalServices #Consultants

### Day 07 · Both · Carousel · 7 slides

Phase 2, Pain points. Files: `exports/wi-experts-campaign/day-07/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Split | One person has a question. / Another person has the experience. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: One person has a question. / Another person has the experience. |
| 02 | Split | Someone needs career guidance. / Someone has years of career experience. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: Someone needs career guidance. / Someone has years of career experience. |
| 03 | Split | Someone needs financial guidance. / Someone has professional financial expertise. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: Someone needs financial guidance. / Someone has professional financial expertise. |
| 04 | Split | Someone needs business advice. / Someone has built and managed businesses. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: Someone needs business advice. / Someone has built and managed businesses. |
| 05 | Split | The need exists. / The expertise exists. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: The need exists. / The expertise exists. |
| 06 | Split | What if the right people / could find each other? | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: What if the right people / could find each other? |
| 07 | Split + CTAs | That's the connection / we're building. / Buttons: Join the waitlist / Join as an expert | Wi Instagram split + ctas slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: That's the connection / we're building. / Buttons: Join the waitlist / Join as an expert |

**Caption**

> Every day, people look for guidance.
>
> And every day, professionals have the knowledge and experience to help.
>
> The challenge is bringing the right people together.
>
> Wi is being built to connect people seeking expertise with professionals who provide it.

**CTA line:** Consumers: Join the Waitlist. Professionals: Join as an Expert.

**Hashtags:** #ExpertAdvice #BecomeAnExpert #ProfessionalGuidance #ShareYourExpertise #Consulting

### Day 08 · Seeker · Static poster

Phase 3, Possibility. Files: `exports/wi-experts-campaign/day-08/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Poster | Imagine finding the right person / for the question that matters. / Not another random opinion. A professional with relevant expertise. | Wi Instagram poster slide, light paper background, dark navy text. Text: Imagine finding the right person / for the question that matters. / Not another random opinion. A professional with relevant expertise. |

**Caption**

> Imagine having a place where you can discover professionals based on the expertise you need.
>
> Explore their professional profiles.
>
> Understand their experience.
>
> Find someone relevant to your question and book a consultation.
>
> Because sometimes, the most valuable next step is speaking to the right person.
>
> That possibility is coming with Wi.

**CTA line:** Join the Waitlist.

**Hashtags:** #ExpertAdvice #AskAnExpert #CareerGuidance #ProfessionalGuidance #FindAnExpert

### Day 09 · Expert · Static poster

Phase 3, Possibility. Files: `exports/wi-experts-campaign/day-09/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Poster | Your expertise shouldn't be / limited to your contact list. / Make your professional knowledge discoverable. | Wi Instagram poster slide, dark navy background, white text. Text: Your expertise shouldn't be / limited to your contact list. / Make your professional knowledge discoverable. |

**Caption**

> Your knowledge has been built through education, experience, and real professional work.
>
> There are people who may need exactly what you know.
>
> Wi is creating a platform where professionals can build their profiles, showcase their expertise, set consultation fees, and receive paid consultation bookings.
>
> Make your expertise easier to discover.

**CTA line:** Join as an Expert.

**Hashtags:** #BecomeAnExpert #ShareYourExpertise #ExpertConsulting #ProfessionalServices #Consultants

### Day 10 · Both · Carousel · 7 slides

Phase 3, Possibility. Files: `exports/wi-experts-campaign/day-10/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Split | The world doesn't need more noise. / It needs the right connections. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: The world doesn't need more noise. / It needs the right connections. |
| 02 | Split | A person needs career guidance. / A professional has the experience to guide them. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: A person needs career guidance. / A professional has the experience to guide them. |
| 03 | Split | A person needs financial guidance. / A financial professional has relevant expertise. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: A person needs financial guidance. / A financial professional has relevant expertise. |
| 04 | Split | A business owner needs direction. / A business consultant has practical experience. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: A business owner needs direction. / A business consultant has practical experience. |
| 05 | Split | Different questions. Different professionals. / One meaningful connection. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: Different questions. Different professionals. / One meaningful connection. |
| 06 | Split | The right people / should be easier to find. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: The right people / should be easier to find. |
| 07 | Split + CTAs | Wi is bringing / expertise and need together. / Buttons: Join the waitlist / Join as an expert | Wi Instagram split + ctas slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: Wi is bringing / expertise and need together. / Buttons: Join the waitlist / Join as an expert |

**Caption**

> People have questions.
>
> Professionals have knowledge.
>
> The opportunity is to connect them in a meaningful way.
>
> Wi is designed to help people discover professionals and book consultations, while giving experts a way to make their knowledge accessible.

**CTA line:** Consumers: Join the Waitlist. Professionals: Join as an Expert.

**Hashtags:** #ExpertAdvice #BecomeAnExpert #ProfessionalGuidance #ShareYourExpertise #Consulting

### Day 11 · Seeker · Carousel · 7 slides

Phase 4, Wi reveal. Files: `exports/wi-experts-campaign/day-11/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Cover | What if you could connect with people who know? | Wi Instagram cover slide, light paper background, dark navy text. Text: What if you could connect with people who know? |
| 02 | Statement | Some questions need more than a search result. | Wi Instagram statement slide, light paper background, dark navy text. Text: Some questions need more than a search result. |
| 03 | Statement | Sometimes, you need someone with real professional experience. | Wi Instagram statement slide, light paper background, dark navy text. Text: Sometimes, you need someone with real professional experience. |
| 04 | Statement | Someone whose expertise matches your needs. | Wi Instagram statement slide, light paper background, dark navy text. Text: Someone whose expertise matches your needs. |
| 05 | Step | Step 01: Discover professionals. / Explore their profiles. | Wi Instagram step slide, light paper background, dark navy text. Text: Step 01: Discover professionals. / Explore their profiles. |
| 06 | Step | Step 02: Book a consultation. / Get guidance directly from the right professional. | Wi Instagram step slide, light paper background, dark navy text. Text: Step 02: Book a consultation. / Get guidance directly from the right professional. |
| 07 | Closing (QR) | Meet Wi. / The right people. For the right task. | Wi Instagram closing (qr) slide, light paper background, dark navy text. Text: Meet Wi. / The right people. For the right task. |

**Caption**

> Introducing Wi — a platform designed to connect you with professionals who have the expertise you're looking for.
>
> Discover professionals, explore their profiles, and book paid consultations when you need professional guidance.
>
> Because the right question deserves the right person.

**CTA line:** Join the Waitlist.

**Hashtags:** #ExpertAdvice #AskAnExpert #CareerGuidance #ProfessionalGuidance #FindAnExpert

### Day 12 · Expert · Carousel · 9 slides

Phase 4, Wi reveal. Files: `exports/wi-experts-campaign/day-12/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Cover | Your knowledge has value. | Wi Instagram cover slide, dark navy background, white text. Text: Your knowledge has value. |
| 02 | Statement | Years of learning. / Years of professional experience. | Wi Instagram statement slide, dark navy background, white text. Text: Years of learning. / Years of professional experience. |
| 03 | Statement | Make your expertise discoverable. | Wi Instagram statement slide, dark navy background, white text. Text: Make your expertise discoverable. |
| 04 | Step | Step 01: Create your professional profile on Wi. | Wi Instagram step slide, dark navy background, white text. Text: Step 01: Create your professional profile on Wi. |
| 05 | Step | Step 02: Complete identity verification. | Wi Instagram step slide, dark navy background, white text. Text: Step 02: Complete identity verification. |
| 06 | Step | Step 03: Set your consultation fee. | Wi Instagram step slide, dark navy background, white text. Text: Step 03: Set your consultation fee. |
| 07 | Step | Step 04: Receive paid consultation bookings. | Wi Instagram step slide, dark navy background, white text. Text: Step 04: Receive paid consultation bookings. |
| 08 | Step | Step 05: Manage your client interactions through Wi Expert Desk. | Wi Instagram step slide, dark navy background, white text. Text: Step 05: Manage your client interactions through Wi Expert Desk. |
| 09 | Closing (QR) | Your expertise. Your professional profile. Your opportunity. / Become a Wi Expert. | Wi Instagram closing (qr) slide, dark navy background, white text. Text: Your expertise. Your professional profile. Your opportunity. / Become a Wi Expert. |

**Caption**

> Your professional experience can help someone make a more informed decision.
>
> Wi gives professionals a platform to:
>
> - Create a professional profile.
> - Complete identity verification.
> - Showcase their expertise.
> - Set their consultation fees.
> - Receive paid consultation bookings.
> - Manage client interactions through Wi Expert Desk.
>
> Make your knowledge accessible to people looking for it.

**CTA line:** Join as an Expert.

**Hashtags:** #BecomeAnExpert #ShareYourExpertise #ExpertConsulting #ProfessionalServices #Consultants

### Day 13 · Both · Carousel · 9 slides

Phase 4, Wi reveal. Files: `exports/wi-experts-campaign/day-13/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Split | One platform. Two sides. / One meaningful connection. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: One platform. Two sides. / One meaningful connection. |
| 02 | Statement | Someone needs professional guidance. | Wi Instagram statement slide, light paper background, dark navy text. Text: Someone needs professional guidance. |
| 03 | Step | Step 01: They discover a relevant expert on Wi. | Wi Instagram step slide, light paper background, dark navy text. Text: Step 01: They discover a relevant expert on Wi. |
| 04 | Step | Step 02: They explore the expert's professional profile. | Wi Instagram step slide, light paper background, dark navy text. Text: Step 02: They explore the expert's professional profile. |
| 05 | Step | Step 03: They book a consultation. | Wi Instagram step slide, light paper background, dark navy text. Text: Step 03: They book a consultation. |
| 06 | Step | Step 04: The expert shares their knowledge and experience. | Wi Instagram step slide, dark navy background, white text. Text: Step 04: The expert shares their knowledge and experience. |
| 07 | Step | Step 05: The expert receives payment for the consultation. | Wi Instagram step slide, dark navy background, white text. Text: Step 05: The expert receives payment for the consultation. |
| 08 | Split | A meaningful connection / begins with the right expertise. | Wi Instagram split slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: A meaningful connection / begins with the right expertise. |
| 09 | Split + CTAs | Wi — connecting / expertise with need. / Buttons: Join the waitlist / Join as an expert | Wi Instagram split + ctas slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: Wi — connecting / expertise with need. / Buttons: Join the waitlist / Join as an expert |

**Caption**

> Wi brings two sides together.
>
> For people: discover professionals and book consultations when you need expertise.
>
> For professionals: create your profile, set your consultation fees, and receive paid consultation bookings.
>
> One platform. A shared purpose.

**CTA line:** Consumers: Join the Waitlist. Professionals: Join as an Expert.

**Hashtags:** #ExpertAdvice #BecomeAnExpert #ProfessionalGuidance #ShareYourExpertise #Consulting

### Day 14 · Both · Launch poster

Phase 4, Wi reveal. Files: `exports/wi-experts-campaign/day-14/`

| Slide | Template | On the image | Alt text |
| --- | --- | --- | --- |
| 01 | Split + CTAs | The right people. / For the right task. / Meet Wi — connecting people with professional expertise. / Buttons: Join the waitlist / Join as an expert | Wi Instagram split + ctas slide, split design, light top half and dark navy bottom half with the Wi logo on the seam. Text: The right people. / For the right task. / Meet Wi — connecting people with professional expertise. / Buttons: Join the waitlist / Join as an expert |

**Caption**

> The questions are real.
>
> The need for professional guidance is real.
>
> And the expertise already exists.
>
> Wi is bringing these two sides together.
>
> A platform where people can discover professionals and book consultations — and where experts can showcase their knowledge and receive paid consultation bookings.
>
> Whether you're looking for expertise or ready to share yours, there's a place for you on Wi.
>
> For consumers: Join the Waitlist.
> For professionals: Join as an Expert.
>
> WI
> The right people. For the right task.

**CTA line:** Consumers: Join the Waitlist. Professionals: Join as an Expert.

**Hashtags:** #ExpertAdvice #BecomeAnExpert #ProfessionalGuidance #ShareYourExpertise #Consulting

## 6. Pre-publish checklist

- ☐ Images exported at 1080 wide, PNG, in slide order. Cover first.
- ☐ Text on every slide readable on a phone at arm's length.
- ☐ Caption pasted with CTA line and hashtags. First two lines checked.
- ☐ Alt text added to every slide.
- ☐ Bio link is live and opens the right page (waitlist for seekers, expert page for experts).
- ☐ QR code scanned from the final image on a phone.
- ☐ Right side tagged correctly: Paper for seekers, Navy for experts, Split for both.
- ☐ Status in the calendar updated.

## 7. Open items for review

1. **Colours.** The campaign brief lists Blue #195CB3. Brand Book v1.3 and the live posters use Wi Blue #2778E1, so the templates use #2778E1. Say if #195CB3 is intended.
2. **Size.** The brief says 1080 × 1350. The two reference posters are 1080 × 1440, so that is the default. One flag re-renders at 1350.
3. **Expert link.** Both QR codes point to getwi.app. The expert page URL is not set yet.
4. **Photos.** The brief asks for real-looking people and professional settings. This pass is type-led with no photography. A photo slot (arch crop, as in the single-poster templates) can be added to the Poster and Cover templates once photos exist.
5. **Copy versus Brand Book v1.3.** Several lines say "platform", "discover professionals" and use financial examples (Days 3, 7, 10). The brand book says Wi lives in WhatsApp and limits examples to the launch categories. Copy is used as written here.
6. **Dates and times.** Left blank in the calendar until the start date is fixed.
