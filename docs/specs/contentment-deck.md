# Contentment deck — conversion spec

Status: approved for build
Branch: `agentsoverflow/design-contentment-deck`
Source content: `slides for you to convert` (13 slides)
Decision record: `docs/decisions/0001-contentment-deck.md`

## Goal

Turn a raw 13-slide outline about Rodney Dow into the working deck for a
"Contentment" presentation, so the published site shows that talk instead of the
sample slides. The build replaces the six instructional placeholder slides in
`slides.js` (lines 11-61) with a 15-slide deck and adds a small, optional
per-slide transition so the talk visibly changes pace.

Why 15 and not 13: the 13 source slides all survive — source slide ten
(`Rodney Dow`) becomes the portrait image slide — and two new photo slides are
interleaved where the talk changes subject (after the thesis, and after the
fishing section). 13 + 2 = 15.

## Scope

In scope:

- `slides.js`: the full 15-slide deck, replacing the six placeholder slides.
- `assets/`: the three photographs, moved in from the repository root.
- `styles.css`: ten new transition keyframe families, selected by a
  `data-transition` attribute.
- `app.js`: set `data-transition` on the slide root in `render()`.
- Both documents in this change (this spec and the decision record).

Out of scope:

- `slides-core.js`, `index.html`, `qr.svg`, `site.config.json`, favicon.
- `tests/`: no test changes; the existing suite is the gate.
- Any new layout, any new key binding, any change to navigation, print mode or
  the QR rendering.
- New copy: the words come from `slides for you to convert` and the approved
  design. Only the three photo descriptions are outstanding (see Open items).

## Deck

The deck is 15 slides, in this order. `transition` is a new optional per-slide
field; the renderer reads it and writes `data-transition` on the slide root.
Bullet text is summarized here; the source file holds the full wording.

| # | id | layout | title | content summary |
|---|----|--------|-------|-----------------|
| 1 | `contentment` | title | Contentment | Subtitle: "What does it mean to have a good life? Just ask Rodney Dow, one of the most content men in New Hampshire." This replaces all six placeholder slides. |
| 2 | `what-i-investigated` | bullets | What I investigated, and why | The question (high thrills vs. working toward a future); the choice of Rodney Dow; "He lives the answer." |
| 3 | `my-thesis` | bullets | My thesis | Contentment is a spectrum, not yes/no; three parts — a reason to get up, an act you enjoy, a symbolic home; the home is a house for some and a person for others. |
| 4 | `rodney-photo-a` | image | [TODO: short title once the photo is described] | `src`: `assets/IMG_4691.jpeg`. `alt`: [TODO: one-sentence description of photo]. `caption`: [TODO: caption — e.g. Rodney Dow. Photo by Christian Dow, 2026.]. |
| 5 | `how-i-researched` | bullets | How I researched | Interview with Rodney Dow; the Harvard Study of Adult Development; Holt-Lunstad on close connections; Stewart et al. on trout fishing and mental health (University of Otago, 2025); Fuller on what a home is. |
| 6 | `a-reason-to-get-up` | bullets | A reason to get up | Rodney wanted a family; met Deborah Bickford at 23 and married later; repeated adoption attempts until one worked; happy couples in their 80s feel less emotional and physical pain (Mineo). |
| 7 | `an-act-you-enjoy` | bullets | An act you enjoy | Fishing is the act; the long wait for one fish makes you feel the work; anglers 52% less likely to report thoughts of self-harm and 46% less likely to have moderate-to-severe anxiety (Stewart et al.). |
| 8 | `rodney-photo-b` | image | [TODO: short title once the photo is described] | `src`: `assets/FullSizeRender.jpeg`. `alt`: [TODO: one-sentence description of photo]. `caption`: [TODO: caption]. |
| 9 | `a-home-to-come-back-to` | bullets | A home to come back to | Fuller: "A house is no home unless it contains food and fire for the mind as well as for the body" (Fuller); for Rodney, home is the family he always wanted. |
| 10 | `the-hard-choices` | bullets | The hard choices | "Abuse" means improper or excessive use ("Abuse"); Jimmy Chin on finding the edge (LaLonde); a friend who turned to drugs and later died; limits on drinking and smoking; Waldinger: "Loneliness kills. It's as powerful as smoking or alcoholism" (Mineo). |
| 11 | `leaving-work-at-work` | bullets | Leaving work at work | Same Shaw's for 40 years, 40-60 hour weeks since 16; "It's a job" (Dow, 2026); rumination keeps stress high; chronic stress can change the brain (Fricchione, 2024). |
| 12 | `rodney-dow` | image | Rodney Dow | `src`: `assets/IMG_4688.jpeg`. `alt`: [TODO: one-sentence description — the portrait]. `caption`: "Rodney Dow. Photo by Christian Dow, 2026." This is the source's slide ten, kept here so the talk still ends its portrait beat before the conclusion. |
| 13 | `what-the-results-mean` | bullets | What the results mean | Long-term contentment is a stock that never stops paying; "money doesn't buy happiness" means "money doesn't grant contentment"; small steps — find a good act, enjoy it, go home and sleep; closing question "So, do you have a good life?" |
| 14 | `scan-to-view` | qr | Scan to view | `note`: "Point your phone camera at the code to open this deck." Renders `qr.svg` through the existing qr renderer. |
| 15 | `works-cited` | bullets | Works Cited | Eight entries, alphabetical; listed in full below. |

### Works Cited slide, bullet by bullet

All eight citations must appear, in this order, as bullets on slide 15. First
words are quoted so nothing is lost if the table summary drifts.

1. `"Abuse." Merriam-Webster.com Dictionary, Merriam-Webster, https://www.merriam-webster.com/dictionary/abuse. Accessed 19 Nov. 2026.`
2. `Dow, Rodney. Personal interview. 2026.`
3. `Fricchione, Gregory, reviewer. "Stress." Harvard Health Publishing, 13 Aug. 2024, https://www.harvardhealth.org/topics/stress.`
4. `Fuller, Margaret. Woman in the Nineteenth Century. 1845.`
5. `Holt-Lunstad, Julianne, Timothy B. Smith, and J. Bradley Layton. "Social Relationships and Mortality Risk: A Meta-analytic Review." PLOS Medicine, vol. 7, no. 7, 27 July 2010, article e1000316, https://doi.org/10.1371/journal.pmed.1000316.`
6. `LaLonde, Julianne. "Quotes and Leadership Lessons from Free Solo." JMLalonde.com, https://jmlalonde.com/quotes-and-leadership-lessons-from-free-solo/. Accessed 19 Nov. 2026.`
7. `Mineo, Liz. "Over Nearly 80 Years, Harvard Study Has Been Showing How to Live a Healthy and Happy Life." Harvard Gazette, 11 Apr. 2017, https://news.harvard.edu/gazette/story/2017/04/over-nearly-80-years-harvard-study-has-been-showing-how-to-live-a-healthy-and-happy-life/.`
8. `Stewart, Cohen, et al. "Recreational Trout Fishing and Mental Health and Well-Being in Aotearoa New Zealand: A Cross-Sectional Study." Leisure Sciences, 19 June 2025, https://doi.org/10.1080/01490400.2025.2520511.`

## Transitions

Ten styles, assigned per slide to follow the talk's beats. The slide sets
`transition: "<name>"`; `app.js` copies the value to
`root.dataset.transition` in `render()` (`app.js:200-205`, immediately beside the
existing `root.dataset.layout`). `styles.css` keys the animation off
`.slide[data-transition="..."] > *`. An unknown or missing value falls back to
the existing `slide-in` animation (`styles.css:126-128`).

| Style | Slide(s) |
|-------|----------|
| `fade` | 1 (`contentment`), 14 (`scan-to-view`) |
| `slide-up` | 2 (`what-i-investigated`), 11 (`leaving-work-at-work`) |
| `slide-left` | 5 (`how-i-researched`), 15 (`works-cited`) |
| `slide-right` | 6 (`a-reason-to-get-up`), 13 (`what-the-results-mean`) |
| `zoom-in` | 3 (`my-thesis`), 12 (`rodney-dow`) |
| `zoom-out` | 4 (`rodney-photo-a`) |
| `wipe` | 7 (`an-act-you-enjoy`) |
| `tilt` | 8 (`rodney-photo-b`) |
| `blur` | 9 (`a-home-to-come-back-to`) |
| `flip` | 10 (`the-hard-choices`) |

Rules the new keyframes must follow:

- Animate the same elements as today: `.slide > *`, at the existing 260ms
  `ease-out` (`styles.css:126-128`, `130-138`), and keep
  `animation-fill-mode: both` so the end state holds.
- End every animation at `opacity: 1` and no transform. The global
  `prefers-reduced-motion` rule (`styles.css:376-383`) collapses durations to
  `0.001ms`; with a correct end state the content still appears instantly.
- No transition may change layout: only `transform`, `opacity`, `filter` and
  `clip-path`. Nothing may scroll, resize or move the slide itself, so the
  counter and progress bar never jump.
- The renderer paints one slide at a time (`app.js:204`), so a transition can
  only animate the slide being entered. Do not add an exit phase.

## File changes

| File | Change |
|------|--------|
| `slides.js` | Replace the six placeholder slides (lines 11-61) with the 15 slides above, including the new `transition` key. Keep the file header comment accurate: adding a layout is not part of this change, so the layout list stays as it is. |
| `assets/IMG_4688.jpeg`, `assets/IMG_4691.jpeg`, `assets/FullSizeRender.jpeg` | Move the three photographs from the repository root into `assets/` and add them with `git add -f`. Today they sit at the root, and the deploy step copies only named files plus `assets/` (`.github/workflows/pages.yml:45-48`), so any image left at the root never reaches the site. No ignore rule in this repository covers them (`.gitignore` has three lines; `.git/info/exclude` is comments only), but the force-add keeps a local or global ignore rule from dropping them silently, and the image slides only validate once the files exist at the paths above. `assets/example.svg` stays; nothing references it after the placeholder image slide is replaced. |
| `styles.css` | Add the ten transition keyframe families and their `.slide[data-transition="..."] > *` selectors, next to `slide-in` (line 130). |
| `app.js` | In `render()`, set `root.dataset.transition = slide.transition ?? ""` (or remove the attribute when absent) on the line after `root.dataset.layout` (line 205). Optionally coerce unknown names to the fallback here, or leave that to CSS. |
| `tests/` | Unchanged. |

`validateSlides` (`slides-core.js:166-231`) checks only the fields each layout
needs and ignores extra keys, so the new `transition` field passes the current
suite. Image slides still require a non-empty `src` and `alt`
(`slides-core.js:213-220`); the `[TODO: ...]` strings satisfy that check, which
means a green suite alone does not prove the photo copy is done.

## Acceptance criteria

- `npm test` (`node --test`) passes with no test edits.
- The deck has exactly 15 slides and every `id` is unique.
- Each of the three image slides points at a file that exists under `assets/`
  (checked by `tests/slides.test.js:148-167`).
- The three photographs are staged inside `assets/`, so the Pages deploy
  includes them.
- Every slide renders its `data-transition`; an absent or unknown value falls
  back to the existing slide-in, and no transition changes layout or breaks
  keyboard navigation, the hash route, or the counter.
- With `prefers-reduced-motion: reduce`, all 15 slides render fully and
  instantly.
- The cover shows "Contentment" and the Rodney Dow subtitle; no placeholder
  instructional slide remains.
- Slide 15 lists all eight works-cited entries in the order above.

## Open items

Resolved: the three photographs now have their slide copy. No other open items.

- Slide 4 (`rodney-photo-a`, "A home in other people",
  `assets/IMG_4691.jpeg`): alt — "Rodney Dow with his arm around a woman,
  standing between rows of apple trees dotted with red apples on a sunny day."
- Slide 8 (`rodney-photo-b`, "Enjoyment, in practice",
  `assets/FullSizeRender.jpeg`): alt — "Two men holding tropical drinks outdoors
  beneath palm trees, one wearing a flat cap and a blue T-shirt, the other in a
  dark polo shirt and sunglasses."
- Slide 12 (`rodney-dow`, "Rodney Dow", `assets/IMG_4688.jpeg`): alt — "Rodney
  Dow wearing a dark New England Patriots hoodie and sunglasses, standing in an
  apple orchard with red apples on the trees and grass."
