# Contentment deck — conversion spec

Status: approved for build
Branch: `agentsoverflow/meditation-transition`
Source content: `slides for you to convert` (13 slides)
Decision record: `docs/decisions/0005-remove-arrow-and-meditation.md` (supersedes
the arrow in `docs/decisions/0003-arrow-transition.md` and the meditation half of
`docs/decisions/0004-meditation-scale.md`; the uniform scale in `0004` and the
makeover/Ken Burns in `0002` still stand)

## Goal

Turn a raw 13-slide outline about Rodney Dow into the working deck for a
"Contentment" presentation, so the published site shows that talk instead of the
sample slides. The build replaces the six instructional placeholder slides in
`slides.js` (lines 11-61) with a 15-slide deck. The deck opens on a plain
`title` slide and every slide change is one consistent scale/zoom transition.

Two earlier visual features are removed in this change: the decorative arrow
fly-through overlay and the animated meditation cover (its layout, inline SVG
figure, Skip control and auto-advance). The opening returns to the title slide,
and the deck keeps the calm uniform scale motion.

The deck stays a static, dependency-free GitHub Pages slide deck: no build step,
no framework, no video, no webcam. `npm test` is the only automated gate.

Why 15 and not 13: the 13 source slides all survive — source slide ten
(`Rodney Dow`) becomes the portrait image slide — and two new photo slides are
interleaved where the talk changes subject (after the thesis, and after the
fishing section). 13 + 2 = 15.

## Scope

In scope:

- `slides.js`: keep the 15-slide deck, with slide 1 as a `title` slide and no
  per-slide `transition` field on any slide.
- `slides-core.js`: keep the six-layout contract (`title`, `bullets`, `quote`,
  `image`, `code`, `qr`) and remove the `meditation` layout and the
  `shouldAutoAdvance()` helper.
- `app.js`: remove the arrow sweep (`ARROW_KEYFRAMES`, `playArrowFx()` and its
  call sites in `goTo()`), and remove the meditation render case, the inline SVG
  figure, the Skip control, the idle/release timers, the auto-advance and the
  reduce-motion listener that only cancelled that timer.
- `index.html`: remove the `div.fx#fx` arrow overlay markup and its SVG.
- `styles.css`: remove the arrow rules (`.fx`, `.fx__arrow`, their reduced-motion
  and print hides) and the meditation rules (`.slide[data-layout="meditation"]`,
  `.slide__meditation`, `.meditation__figure`, `meditation-breathe`,
  `.meditation__arm*`, `.slide__skip`, their reduced-motion and print hides);
  keep the uniform scale entrance, the scale morph, Ken Burns, the makeover,
  reduced motion and print.
- `tests/slides.test.js`: the retargeted deck-shape guards, written first.
- `README.md`, updated only for the removal: layout table, "Skip intro" note and
  test count.
- Both documents in this change (this spec and decision record `0005`).

Out of scope:

- The content of slides 2-15, the works-cited copy, the QR rendering, the hash
  route, the counter, and the number of printed slides.
- `qr.svg`, `site.config.json`, the favicon, the deploy workflow and the
  photographs in `assets/`.
- Any new dependency, build step, video, webcam or asynchronous render.
- New copy: the words come from `slides for you to convert` and the approved
  design. The removal adds no user-visible string and deletes the "Skip intro"
  label.

## Implementation plan

The removal has landed on this branch, so the steps name identifiers rather than
fixed lines; line numbers move with the deletion. **Landed** marks a change on
the tree; **to run** marks a check that still has to be recorded. The red run
before the code removal is `tests/evidence/tester-removal-red.txt`: 45 tests, 44
pass, 1 fail at `tests/slides.test.js:118` because slide 1 still carried
`layout:"meditation"`.

1. Tests retargeted (`landed`). `tests/slides.test.js` now holds the existing 14
   deck cases, including "the real deck has 15 slides and slide 1 is the
   Contentment title slide" (`:118`) and "no slide has a per-slide transition
   property" (`:127`). The meditation fixtures and the `shouldAutoAdvance` test
   are gone, and the other three files are unchanged. **Check:** the red run
   reports 45 tests with the slide 1 layout as its only failure, and the
   transition guard's fail-ability is recorded in the evidence file.
2. Deck data (`landed`). In `slides.js`, slide 1 (`id:"contentment"`) is back to
   `layout:"title"` with its `title` and `subtitle` unchanged, no slide carries
   a `transition` field, and the file header lists the six layouts. **Check:**
   the deck passes `validateSlides`, `slides[0].layout === "title"`, and
   `grep -n transition slides.js` is empty.
3. Contract (`landed`). In `slides-core.js`, keep `LAYOUTS` at the six original
   layouts and delete `shouldAutoAdvance(slide, reduceMotion)`; remove it from
   the `app.js` import list at the same time. **Check:** `npm test` is green,
   `LAYOUTS` has exactly six entries, and `grep -n shouldAutoAdvance` finds
   nothing in source or tests.
4. Renderer (`landed`). In `app.js`, delete the arrow block (`ARROW_KEYFRAMES`,
   `playArrowFx()`, the `fxArrow`/`fxAnimation` bindings and the
   `transition.finished.then(playArrowFx)` and direct `playArrowFx()` calls in
   `goTo()`), and delete the meditation machinery (`case "meditation"` in
   `buildSlide()`, the inline SVG builder and its UID counter, the Skip button,
   `cancelMeditation()`, `startRelease()`, `scheduleMeditation()`, the
   `idleTimer`/`releaseAnimations`/`autoAdvanceArmed`/`IDLE_HOLD_MS`/
   `RELEASE_MS` bindings, the `scheduleMeditation()` call in `render()`, the
   `cancelMeditation()` calls in `goTo()`, `onHashChange()` and the touch/text
   handlers, and the `reduceMotion` `change` listener). Keep `canMorph()`,
   `startViewTransition()` and the plain render path. **Check:** `app.js` names
   none of the removed identifiers, `npm test` stays green, and slide 1 renders
   through `case "title"` with its heading and subtitle.
5. Overlay (`landed`). Delete `div.fx#fx` and its `svg.fx__arrow` block from
   `index.html`. **Check:** `index.html` has no `fx` id or class, and
   `tests/files.test.js` still finds the stylesheet, module entry point and
   slide root.
6. Styles (`landed`). In `styles.css`, delete the arrow section (`.fx`,
   `.fx__arrow`, the reduced-motion `.fx` hide), the meditation section
   (`[data-layout="meditation"]` align/size rules, `.slide__meditation`,
   `.meditation__figure`, `@keyframes meditation-breathe`, `.meditation__arm`
   and its left/right origins, `.slide__skip` and its hover rule), the
   reduced-motion `.meditation__figure` rule, and the print `.fx` and
   `.slide__meditation` hides. Keep `.slide > * { animation: slide-scale-in }`,
   the `::view-transition-old/new(deck-slide)` scale morph, the Ken Burns rules
   and the rest of the makeover. **Check:** no `fx`, `meditation` or
   `slide__skip` selector remains; the entrance and morph use only `transform`
   and `opacity`; the print and reduced-motion blocks still cover the deck.
7. Verify (`to run`). Run `npm test` and take headless screenshots of slide 1
   and a print render. **Check:** 45/45 green, slide 1 is the title slide with
   its subtitle, the print deck shows the same title slide with no overlay or
   figure, and the printed works-cited entries are intact.

## Deck

The deck is 15 slides, in this order. There is no per-slide `transition` field:
every slide uses the one scale entrance below. Bullet text is summarized here;
the source file holds the full wording.

| # | id | layout | title | content summary |
|---|----|--------|-------|-----------------|
| 1 | `contentment` | title | Contentment | Subtitle: "What does it mean to have a good life? Just ask Rodney Dow, one of the most content men in New Hampshire." A plain title slide with no figure, no Skip control and no auto-advance. This replaces all six placeholder slides. |
| 2 | `what-i-investigated` | bullets | What I investigated, and why | The question (high thrills vs. working toward a future); the choice of Rodney Dow; "He lives the answer." |
| 3 | `my-thesis` | bullets | My thesis | Contentment is a spectrum, not yes/no; three parts — a reason to get up, an act you enjoy, a symbolic home; the home is a house for some and a person for others. |
| 4 | `rodney-photo-a` | image | A home in other people | `src`: `assets/IMG_4691.jpeg`. `alt`: "Rodney Dow with his arm around a woman, standing between rows of apple trees dotted with red apples on a sunny day." `caption`: "Rodney Dow at an apple orchard." |
| 5 | `how-i-researched` | bullets | How I researched | Interview with Rodney Dow; the Harvard Study of Adult Development; Holt-Lunstad on close connections; Stewart et al. on trout fishing and mental health (University of Otago, 2025); Fuller on what a home is. |
| 6 | `a-reason-to-get-up` | bullets | A reason to get up | Rodney wanted a family; met Deborah Bickford at 23 and married later; repeated adoption attempts until one worked; happy couples in their 80s feel less emotional and physical pain (Mineo). |
| 7 | `an-act-you-enjoy` | bullets | An act you enjoy | Fishing is the act; the long wait for one fish makes you feel the work; anglers 52% less likely to report thoughts of self-harm and 46% less likely to have moderate-to-severe anxiety (Stewart et al.). |
| 8 | `rodney-photo-b` | image | Enjoyment, in practice | `src`: `assets/FullSizeRender.jpeg`. `alt`: "Two men holding tropical drinks outdoors beneath palm trees, one wearing a flat cap and a blue T-shirt, the other in a dark polo shirt and sunglasses." `caption`: "Rodney Dow, taking a break in the sun." |
| 9 | `a-home-to-come-back-to` | bullets | A home to come back to | Fuller: "A house is no home unless it contains food and fire for the mind as well as for the body" (Fuller); for Rodney, home is the family he always wanted. |
| 10 | `the-hard-choices` | bullets | The hard choices | "Abuse" means improper or excessive use ("Abuse"); Jimmy Chin on finding the edge (LaLonde); a friend who turned to drugs and later died; limits on drinking and smoking; Waldinger: "Loneliness kills. It's as powerful as smoking or alcoholism" (Mineo). |
| 11 | `leaving-work-at-work` | bullets | Leaving work at work | Same Shaw's for 40 years, 40-60 hour weeks since 16; "It's a job" (Dow, 2026); rumination keeps stress high; chronic stress can change the brain (Fricchione, 2024). |
| 12 | `rodney-dow` | image | Rodney Dow | `src`: `assets/IMG_4688.jpeg`. `alt`: "Rodney Dow wearing a dark New England Patriots hoodie and sunglasses, standing in an apple orchard with red apples on the trees and grass." `caption`: "Rodney Dow. Photo by Christian Dow, 2026." This is the source's slide ten, kept here so the talk still ends its portrait beat before the conclusion. |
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

Every slide enters with the same scale/zoom motion, and every slide swap is the
same scale morph. This supersedes the six-family system in `0002`. `slides.js`
carries no per-slide `transition` field, `app.js` does not write
`data-transition` in `render()`, and `styles.css` does not key an entrance off
that attribute. `transition` is outside the documented slide contract; it was
never checked by `validateSlides()` (`0001:50-52`, `0002:100-101`).

The decorative arrow overlay is gone with `0005`: a slide change now ends when
the morph settles, with no follow-through sweep and no overlay element in
`index.html`. The meditation cover is gone too; slide 1 is a plain title slide
and the deck never advances on a timer.

### Uniform scale entrance

- One entrance for `.slide > *`: `slide-scale-in`, replacing `zoom-cinematic`,
  `stagger-up`, `stagger-side`, `flip-3d`, `glass-rise` and `warp`.
- Scale and opacity only. No `filter` and no `clip-path`: this is the
  Safari-safe pattern `0002` established for the gradient-clipped title
  (`background-clip: text`, `0002:43-46`).
- The from-state stays visible: no `opacity: 0` start, so the incoming View
  Transitions snapshot is never blank. The morph supplies the cross-fade; the
  entrance supplies the settle. Every end state is fully visible.
- The stagger `nth-child` delays and the per-word animation are gone, so the
  heading is one plain string on every layout; the `aria-hidden` word wrapper
  went with them.
- `title` is a live layout again, so the gradient-clipped heading rule applies
  to slide 1.

### Cross-slide morph (View Transitions API)

`.slide` carries one `view-transition-name: deck-slide` and must stay the only
element with that name. In `goTo()`, after first paint (`started`), navigation
wraps `render()` in `document.startViewTransition()` when the browser supports
the API (`canMorph()`).

The morph is a scale: the old snapshot scales up and fades while the new
snapshot scales in and settles (`::view-transition-old/new(deck-slide)`), using
`transform` and `opacity` only. The first render is instant, with no transition,
so the page never waits on an animation to show content; an unsupported browser
keeps the plain render plus the scale entrance. With the cover gone there is no
release animation to cancel, so a snapshot can never catch a moving figure.

### Entrances and image motion

- Animate the same elements as the base entrance: `.slide > *`, with
  `animation-fill-mode: both` so the end state holds.
- No entrance may change layout: only `transform` and `opacity`. Nothing may
  scroll, resize or move the slide itself, so the counter and progress bar never
  jump.
- The renderer paints one slide at a time, so an entrance only animates the
  slide being entered. There is no exit phase.
- Image slides still drift slowly inside a clipping frame
  (`.slide[data-layout="image"] .slide__image`, `kenburns`, 22s alternate). The
  animation lives on the image, not the frame, so the slide box never moves.

### Reduced motion

Under `prefers-reduced-motion: reduce`, all motion collapses: the global rule
pins every animation and transition to `0.001ms`, and `canMorph()` returns false
so navigation renders without `startViewTransition`. There is no auto-advance
and no cover-specific rule to suppress; the viewer navigates the 15 slides
manually, and every slide renders fully and instantly.

### Makeover

The rest of `styles.css` restyles the deck without changing the content model:
a drifting accent wash behind the page (`bg-drift`), a glass card for `.slide`
(translucent gradient, `backdrop-filter` blur/saturate, hairline border,
shadow), a gradient-clipped display heading, accent bullet markers and eyebrow
text, and accent-tinted controls. Print mode strips the glass, gradients and
animations so the printed deck stays black on white. With the arrow overlay and
the meditation figure gone, print has no decorative element left to hide.

## File changes

| File | Change |
|------|--------|
| `slides.js` | Slide 1 is `layout:"title"` with its `title` and `subtitle` unchanged; no slide carries a `transition` field (already true on the branch). Keep the file header's six-layout list accurate. |
| `slides-core.js` | `LAYOUTS` is back to the six original layouts; `"meditation"` and `shouldAutoAdvance(slide, reduceMotion)` are gone. |
| `tests/slides.test.js` | Retargeted to 45 total tests: the meditation fixtures and helper test are gone; slide 1 is checked as a `title` slide and the per-slide `transition` guard remains. Written before the code, with the red run in `tests/evidence/tester-removal-red.txt`. |
| `app.js` | The arrow sweep (`ARROW_KEYFRAMES`, `playArrowFx()`, the `fx` bindings, the `goTo()` call sites) and the meditation machinery (render case, inline SVG, Skip button, idle/release timers, auto-advance, `cancelMeditation()` calls, reduce-motion listener) are removed; `canMorph()` and the morph path remain. |
| `index.html` | `div.fx#fx` and its inline arrow SVG, including `fx-gradient`, are removed. |
| `styles.css` | The `.fx`/`.fx__arrow` arrow rules and the meditation/figure/Skip rules with their reduced-motion and print hides are removed; the `slide-scale-in` entrance, the scale morph, Ken Burns, the makeover, print and the global reduced-motion rule remain. |
| `docs/decisions/0005-remove-arrow-and-meditation.md` | New decision record: removal of the arrow and the meditation cover, uniform scale kept. |
| `docs/specs/contentment-deck.md` | This spec, updated to the post-removal design. |
| `assets/IMG_4688.jpeg`, `assets/IMG_4691.jpeg`, `assets/FullSizeRender.jpeg` | Unchanged; they stay where the deploy step finds them. |

`validateSlides` checks only the fields each layout needs and ignores extra
keys. With `meditation` gone, the contract is back to the six layouts that
`0001` documented; the deck-shape tests cover slide 1, the transition field and
the images.

## Acceptance criteria

- `npm test` (`node --test`) is green at 45 tests.
- The deck has exactly 15 slides and every `id` is unique.
- Slide 1 has `layout:"title"`, `id:"contentment"`, title "Contentment" and its
  subtitle unchanged; it renders as a plain title slide with no header, figure
  or Skip control.
- `LAYOUTS` is exactly `title`, `bullets`, `quote`, `image`, `code`, `qr`; no
  `shouldAutoAdvance` helper remains in source or tests.
- No source file contains the arrow overlay: `index.html` has no `fx` element,
  `app.js` has no `ARROW_KEYFRAMES`/`playArrowFx`, and `styles.css` has no
  `.fx`/`.fx__arrow` rule.
- No source file contains meditation machinery: no `meditation` layout,
  `slide__meditation`, `meditation__*`, `slide__skip`, idle or release timer.
- No per-slide `transition` field exists and no slide renders
  `data-transition`; every slide enters with the one scale entrance.
- The scale entrance and the scale morph use only `transform`/`opacity`, with no
  `filter` and no `clip-path`; `view-transition-name: deck-slide` remains
  unique.
- With `prefers-reduced-motion: reduce`, all 15 slides render fully and
  instantly, with no timer and no morph.
- Print keeps the black-on-white treatment, the 15 slides and the works-cited
  entries, with no arrow overlay or figure.
- Headless screenshots of slide 1 (screen and print) show the plain title slide.

## Open items

The photo-copy bullets below are resolved; the last bullet is open. It covers
the limits of visual verification.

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
- This environment has no scriptable browser, only Firefox headless
  `--screenshot`, so visual smoothness is checked by reading the CSS and code
  plus timed screenshots, not by DOM or console assertions.
