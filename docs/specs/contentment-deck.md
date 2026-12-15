# Contentment deck — conversion spec

Status: approved for build
Branch: `agentsoverflow/design-contentment-deck`
Source content: `slides for you to convert` (13 slides)
Decision record: `docs/decisions/0002-cinematic-morph.md` (supersedes
`docs/decisions/0001-contentment-deck.md`)

## Goal

Turn a raw 13-slide outline about Rodney Dow into the working deck for a
"Contentment" presentation, so the published site shows that talk instead of the
sample slides. The build replaces the six instructional placeholder slides in
`slides.js` (lines 11-61) with a 15-slide deck and adds a cinematic motion
system — a cross-slide View Transitions morph plus per-slide entrances — so the
talk visibly changes pace.

Why 15 and not 13: the 13 source slides all survive — source slide ten
(`Rodney Dow`) becomes the portrait image slide — and two new photo slides are
interleaved where the talk changes subject (after the thesis, and after the
fishing section). 13 + 2 = 15.

## Scope

In scope:

- `slides.js`: the full 15-slide deck, replacing the six placeholder slides.
- `assets/`: the three photographs, moved in from the repository root.
- `styles.css`: six cinematic entrance families keyed off a `data-transition`
  attribute, the View Transitions cross-slide morph, Ken Burns on image slides,
  and the glass/typography makeover.
- `app.js`: set `data-transition` on the slide root in `render()`, stagger
  heading words for the stagger families, and wrap navigation in
  `document.startViewTransition()` behind feature and reduced-motion guards.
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
| 4 | `rodney-photo-a` | image | A home in other people | `src`: `assets/IMG_4691.jpeg`. `alt`: "Rodney Dow with his arm around a woman, standing between rows of apple trees dotted with red apples on a sunny day." `caption`: "Rodney Dow at an apple orchard." `transition`: `flip-3d`. |
| 5 | `how-i-researched` | bullets | How I researched | Interview with Rodney Dow; the Harvard Study of Adult Development; Holt-Lunstad on close connections; Stewart et al. on trout fishing and mental health (University of Otago, 2025); Fuller on what a home is. |
| 6 | `a-reason-to-get-up` | bullets | A reason to get up | Rodney wanted a family; met Deborah Bickford at 23 and married later; repeated adoption attempts until one worked; happy couples in their 80s feel less emotional and physical pain (Mineo). |
| 7 | `an-act-you-enjoy` | bullets | An act you enjoy | Fishing is the act; the long wait for one fish makes you feel the work; anglers 52% less likely to report thoughts of self-harm and 46% less likely to have moderate-to-severe anxiety (Stewart et al.). |
| 8 | `rodney-photo-b` | image | Enjoyment, in practice | `src`: `assets/FullSizeRender.jpeg`. `alt`: "Two men holding tropical drinks outdoors beneath palm trees, one wearing a flat cap and a blue T-shirt, the other in a dark polo shirt and sunglasses." `caption`: "Rodney Dow, taking a break in the sun." `transition`: `flip-3d`. |
| 9 | `a-home-to-come-back-to` | bullets | A home to come back to | Fuller: "A house is no home unless it contains food and fire for the mind as well as for the body" (Fuller); for Rodney, home is the family he always wanted. |
| 10 | `the-hard-choices` | bullets | The hard choices | "Abuse" means improper or excessive use ("Abuse"); Jimmy Chin on finding the edge (LaLonde); a friend who turned to drugs and later died; limits on drinking and smoking; Waldinger: "Loneliness kills. It's as powerful as smoking or alcoholism" (Mineo). |
| 11 | `leaving-work-at-work` | bullets | Leaving work at work | Same Shaw's for 40 years, 40-60 hour weeks since 16; "It's a job" (Dow, 2026); rumination keeps stress high; chronic stress can change the brain (Fricchione, 2024). |
| 12 | `rodney-dow` | image | Rodney Dow | `src`: `assets/IMG_4688.jpeg`. `alt`: "Rodney Dow wearing a dark New England Patriots hoodie and sunglasses, standing in an apple orchard with red apples on the trees and grass." `caption`: "Rodney Dow. Photo by Christian Dow, 2026." `transition`: `warp`. This is the source's slide ten, kept here so the talk still ends its portrait beat before the conclusion. |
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

The motion system is cinematic: a browser-driven cross-slide morph for the
slide swap, and six entrance families assigned per slide to follow the talk's
beats. Each slide sets `transition: "<name>"`; `app.js` copies the value to
`root.dataset.transition` in `render()` (`app.js:306-307`, beside the existing
`root.dataset.layout`). `styles.css` keys the entrance off
`.slide[data-transition="..."] > *`. An unknown or missing value falls back to
the base `slide-in` animation (`styles.css:160-173`).

| Style | Slide(s) |
|-------|----------|
| `zoom-cinematic` | 1 (`contentment`), 13 (`what-the-results-mean`) |
| `stagger-up` | 2 (`what-i-investigated`), 5 (`how-i-researched`), 15 (`works-cited`) |
| `stagger-side` | 3 (`my-thesis`), 9 (`a-home-to-come-back-to`) |
| `flip-3d` | 4 (`rodney-photo-a`), 8 (`rodney-photo-b`), 10 (`the-hard-choices`) |
| `glass-rise` | 6 (`a-reason-to-get-up`), 11 (`leaving-work-at-work`), 14 (`scan-to-view`) |
| `warp` | 7 (`an-act-you-enjoy`), 12 (`rodney-dow`) |

### Cross-slide morph (View Transitions API)

`.slide` carries `view-transition-name: deck-slide` (`styles.css:157`). In
`goTo()` (`app.js:342-364`), after first paint (`started`), navigation wraps
`render()` in `document.startViewTransition()` when the browser supports the API
(`canMorph()`, `app.js:36-39`). The old snapshot scales out and fades
(`vt-slide-out`, 240ms) while the new one rises and fades in
(`vt-slide-in`, 420ms), so consecutive slides read as one PowerPoint-style
morph instead of a cut (`styles.css:364-401`). The first render is instant, with
no transition, so the page never waits on an animation to show content, and an
unsupported browser keeps the plain render plus the entrances.

The entrance from-states are deliberately **visible**: the browser snapshots the
incoming slide at each entrance's 0% frame, so a `from` state of
`opacity: 0` would cross-fade into a near-blank card. The cross-fade supplies
the fade; the entrances supply the transform. Staggered words and bullets start
at `opacity: 0.4`, faint but legible, and every `to` state is
`opacity: 1`, `transform: none`, `filter: blur(0)`.

`zoom-cinematic` is scale-only and applies no `filter`: it runs on the title
layout, whose heading uses `background-clip: text`, and a filter on that element
is a known Safari rendering bug. Blur remains on `warp` and `glass-rise`, whose
slides carry no gradient-clipped title.

### Entrances and image motion

- Animate the same elements as the base entrance: `.slide > *`
  (`styles.css:180-251`), with `animation-fill-mode: both` so the end state
  holds. The stagger families animate the words in an aria-hidden heading
  wrapper (`.slide__title-words .word`) and the bullets
  (`.slide__bullets > li`, 55ms/65ms steps), so the heading still reads as one
  string to assistive tech (`app.js:131-146`, `aria-hidden` set at `:136`).
- The heading is split into word spans only for `stagger-up`/`stagger-side`;
  every other slide keeps a plain heading.
- No transition may change layout: only `transform`, `opacity`, `filter` and
  `perspective`. Nothing may scroll, resize or move the slide itself, so the
  counter and progress bar never jump.
- The renderer paints one slide at a time (`app.js:303`), so an entrance only
  animates the slide being entered. There is no exit phase.
- Image slides drift slowly inside a clipping frame
  (`.slide[data-layout="image"] .slide__image`, `kenburns`, 22s alternate,
  `styles.css:550-562`). The animation lives on the image, not the frame, so the
  slide box never moves.

### Arrow fly-through

Each real slide change (not the first paint, not a hashchange) ends with a
decorative "crazy arrow": a giant translucent 3D cursor-arrow that swoops
diagonally across the screen, spinning and scaling as it exits. It is on brand:
a cyan-to-violet gradient stroke, glassy and see-through, with a soft drop
shadow.

- Markup: an overlay in `index.html` before the module script,
  `<div class="fx" id="fx" aria-hidden="true">`, holding one
  `svg.fx__arrow` (`aria-hidden`, `focusable="false"`). The overlay is
  `pointer-events: none` and its arrow is `mix-blend-mode: screen`, so it
  never intercepts clicks and never reads to assistive tech.
- Timing: `goTo()` (`app.js`) plays the sweep after the cross-slide morph
  settles — `transition.finished.then(playArrowFx)` — so the arrow follows the
  slide swap instead of competing with it. Browsers without View Transitions
  (or a navigation that cannot morph) play it right after `render()`.
- Motion: one 760ms WAAPI sweep (`ARROW_KEYFRAMES`) from the lower left to the
  upper right, with `fill: "none"` so nothing is left on screen. A new sweep
  cancels the one in flight, and the sweep never touches the slide index, the
  hash, or any deck state.
- Off by default under `prefers-reduced-motion: reduce` (`.fx` is `display:
  none` and `playArrowFx()` returns early) and in print (`.fx` is `display:
  none !important`).

### Reduced motion

The global `prefers-reduced-motion: reduce` rule (`styles.css:697-713`)
collapses every animation and transition to `0.001ms` and forces one iteration;
with the correct end states the deck renders fully and instantly. `canMorph()`
also returns false under reduced motion, so navigation renders without
`startViewTransition`, and the View Transition pseudo-elements are pinned to
`0.001ms` as a second guard.

### Makeover

The rest of `styles.css` restyles the deck without changing the content model:
a drifting accent wash behind the page (`bg-drift`), a glass card for `.slide`
(translucent gradient, `backdrop-filter` blur/saturate, hairline border,
shadow), a gradient-clipped display heading, accent bullet markers and eyebrow
text, and accent-tinted controls. Print mode strips the glass, gradients and
animations so the printed deck stays black on white.

## File changes

| File | Change |
|------|--------|
| `slides.js` | Replace the six placeholder slides (lines 11-61) with the 15 slides above, including the new `transition` key. Keep the file header comment accurate: adding a layout is not part of this change, so the layout list stays as it is. |
| `assets/IMG_4688.jpeg`, `assets/IMG_4691.jpeg`, `assets/FullSizeRender.jpeg` | Move the three photographs from the repository root into `assets/` and add them with `git add -f`. Today they sit at the root, and the deploy step copies only named files plus `assets/` (`.github/workflows/pages.yml:45-48`), so any image left at the root never reaches the site. No ignore rule in this repository covers them (`.gitignore` has three lines; `.git/info/exclude` is comments only), but the force-add keeps a local or global ignore rule from dropping them silently, and the image slides only validate once the files exist at the paths above. `assets/example.svg` stays; nothing references it after the placeholder image slide is replaced. |
| `styles.css` | Add the six cinematic entrance keyframe families and their `.slide[data-transition="..."] > *` selectors, next to `slide-in`; add the `view-transition-name`, the `::view-transition-*` morph rules, the Ken Burns image animation, the glass/typography makeover, and the reduced-motion guards for both entrances and View Transitions. |
| `app.js` | In `render()`, set `root.dataset.transition = slide.transition ?? ""` (or remove the attribute when absent) beside `root.dataset.layout`; split the heading into per-word spans for the stagger families (`slideHeading()`); wrap navigation in `document.startViewTransition()` from `goTo()` behind the `canMorph()` feature and reduced-motion guard, with the first render left instant. |
| `tests/` | Unchanged. |

`validateSlides` (`slides-core.js:166-231`) checks only the fields each layout
needs and ignores extra keys, so the new `transition` field passes the current
suite. Image slides still require a non-empty `src` and `alt`
(`slides-core.js:213-220`), so a green suite alone does not prove the photo copy
is done.

## Acceptance criteria

- `npm test` (`node --test`) passes with no test edits.
- The deck has exactly 15 slides and every `id` is unique.
- Each of the three image slides points at a file that exists under `assets/`
  (checked by `tests/slides.test.js:148-167`).
- The three photographs are staged inside `assets/`, so the Pages deploy
  includes them.
- Every slide renders its `data-transition`; an absent or unknown value falls
  back to the base `slide-in`, and no entrance or morph changes layout or breaks
  keyboard navigation, the hash route, or the counter.
- One of the six cinematic entrances is assigned to every slide, per the
  mapping table above.
- In a browser with View Transitions support, navigation morphs the slide card
  (old snapshot out, new snapshot in) instead of cutting; in a browser without
  it, navigation renders instantly with the entrances only.
- The entrance from-states are visible (no `opacity: 0`), so the incoming View
  Transitions snapshot is never blank, and `zoom-cinematic` applies no `filter`.
- With `prefers-reduced-motion: reduce`, all 15 slides render fully and
  instantly, with no morph or entrance animation.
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
