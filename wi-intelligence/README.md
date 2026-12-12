# wi-intelligence

WI Intelligence (Wi — "your intelligence circle") project files, exported from Claude
artifacts and docs on 2026-12-11.

## Layout

| Folder | What's in it |
|---|---|
| `brand/` | Brand guidelines, brand book versions, Instagram brand book |
| `pitch/` | Investor pitch pages and the 60-second pitch video project |
| `product/` | Homepage, mobile app mockups, Experts mobile UI flow |
| `posters/` | Teaser posters, "Right people, right task" poster |
| `ads-and-films/` | Ad storyboards, film scripts, teaser approval page |
| `gtm/` | Go-to-market plans and pre-launch campaigns |
| `assets/` | Source material: logos, photos, fonts, reference posts |
| `drafts/` | Work in progress: scripts, layouts, editable files |
| `exports/` | Finished files ready to post or send |

## Index (25 sources)

Source ID = first 8 characters of the Claude artifact or doc ID.

### Brand

| Path | Source ID | Notes |
|---|---|---|
| `brand/brand-guidelines/` | 532db31c | Brand guidelines page plus its images |
| `brand/brand-book-v1.1/index.html` | 0c18d647 | Older version |
| `brand/brand-book-v1.2/index.html` | 7e2ce282 | Older version |
| `brand/brand-book-v1.3/index.html` | fc7cff06 | Latest brand book |
| `brand/instagram-brand-book-v1.3.md` | d9eb7e45 | Doc, exported as Markdown |
| *(not exported)* | cc8dd76a | "Wi Brand Book" design: had no files of its own to export |

### Pitch

| Path | Source ID | Notes |
|---|---|---|
| `pitch/investor-pitch-a/index.html` | c46319d1 | Investor pitch page |
| `pitch/investor-pitch-b-with-video/` | 3f9fb003 | Same pitch with story video (`wi-story.mp4`) and poster |
| `pitch/investor-pitch-page/project/` | 499d5d4c | Full investor pitch site project: v1 and v2 canvases, standalone HTML, mascot and ink art, hero photos, screenshots, references |
| `pitch/pitch-video/project/` | 824d6e65 | Wi Pitch 60s video and pitch cards (JSX animations, brand book source, vibes doc) |

### Product

| Path | Source ID | Notes |
|---|---|---|
| `product/homepage/index.html` | 3d098a49 | Homepage |
| `product/mobile-app-mockup/project/` | 61e7681b | Mobile app mockup canvases and two standalone HTML exports |
| `product/experts-mobile-ui-flow/project/` | 52251d0d | Experts mobile UI flow |

### Posters

| Path | Source ID |
|---|---|
| `posters/teaser-posters/project/` | ce3724a5 |
| `posters/poster-right-people-right-task/project/` | a91c8292 |

### Ads and films

| Path | Notes |
|---|---|
| `ads-and-films/teaser-approval/index.html` | Teaser approval page (e42c7ecc) |
| `ads-and-films/story-ads-v1.md` | Doc |
| `ads-and-films/roshni-diwali-ad-storyboard.md` | Doc |
| `ads-and-films/diwali-film-storyboard-ai-prompts.md` | Doc |
| `ads-and-films/experts-quick-question-film-script-v1.md` | Doc |

### GTM

| Path |
|---|
| `gtm/project-summary.md` |
| `gtm/30-day-gtm-plan.md` |
| `gtm/gtm-social-media-strategy-30-days.md` |
| `gtm/pre-launch-week-1-who-do-you-ask.md` |

### Wi Experts 14-day campaign

| Path | Notes |
|---|---|
| `gtm/wi-experts-instagram-posting-plan.html` | Posting plan (one HTML page): rules, templates, calendar, per-day slides, captions with copy buttons, alt text, checklist |
| `drafts/wi-experts-campaign/` | Template renderer: `campaign.json` (copy), `build.js` (PNGs), `sheets.js`, `build-doc.js` (HTML plan) |
| `exports/wi-experts-campaign/` | 60 PNGs (1080×1350) by day, `template-sheet.png`, `overview.png` |

## Opening the files

- **`*.html` and `* (standalone).html`** open directly in a browser.
- **`*.dc.html` canvases** (in the `project/` folders) were made for Claude's design viewer.
  The viewer's own runtime files were not exported, so these canvases may not render
  correctly in a plain browser. Use the standalone HTML version where one exists.
- **`.md` files** are Claude docs exported as Markdown.

## Not included

These files were over the 4 MiB export limit and stayed in Claude. All are in
`pitch/investor-pitch-page/project/` (source 499d5d4c):

| File | Size |
|---|---|
| `Wi Investor Pitch v2 (standalone).html` | 30.9 MB |
| `assets/wi-loader.mp4` | 10.1 MB |
| `assets/wi-loader-m.gif` | 5.7 MB |
| `uploads/Wi Investor Pitch v2 (standalone) (2).html` | 6.1 MB |
| `uploads/Wi_logo_animation_16x9_3840x2160_4K_hold2s.mp4` | 10.1 MB |
| `uploads/Wi_logo_animation_9x16_540x960.gif` | 5.7 MB |

The smaller `assets/wi-loader.webm` and the logo animation `.webm` files are included.
