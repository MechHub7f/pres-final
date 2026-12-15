# Contentment deck — conversion spec

Status: approved for build
Branch: `agentsoverflow/meditation-transition`
Source content: `slides for you to convert` (13 slides)
Decision record: `docs/decisions/0004-meditation-scale.md` (supersedes the
transition half of `docs/decisions/0002-cinematic-morph.md`; `0001` records the
deck conversion and `0003` the arrow)

## Goal

Turn a raw 13-slide outline about Rodney Dow into the working deck for a
"Contentment" presentation, so the published site shows that talk instead of the
sample slides. The build replaces the six instructional placeholder slides in
`slides.js` (lines 11-61) with a 15-slide deck. This change then turns its
opening slide into an animated-SVG meditation cover whose hands part and then
auto-advance into slide 2, and makes every slide change one consistent
scale/zoom transition.

The deck stays a static, dependency-free GitHub Pages slide deck: no build step,
no framework, no video, no webcam. `npm test` is the only automated gate.

Why 15 and not 13: the 13 source slides all survive — source slide ten
(`Rodney Dow`) becomes the portrait image slide — and two new photo slides are
interleaved where the talk changes subject (after the thesis, and after the
fishing section). 13 + 2 = 15.

## Scope

In scope:

- `slides.js`: keep the 15-slide deck, make slide 1 a `meditation` slide, and
  remove every per-slide `transition` field.
- `slides-core.js`: add `"meditation"` to the layout contract and a pure
  `shouldAutoAdvance()` helper so the arming decision can be unit-tested.
- `app.js`: render the meditation figure and Skip control, remove the stagger
  machinery and the `data-transition` write, and add the once-only,
  cancellable auto-advance.
- `styles.css`: remove the six entrance families and stagger delays; add one
  scale entrance, the meditation figure, the breathing/release motion, the
  scale morph, and print/reduced-motion handling.
- `tests/slides.test.js`: the new layout fixtures and the helper test, written
  first.
- Both documents in this change (this spec and decision record `0004`).

Out of scope:

- `index.html`, `qr.svg`, `site.config.json`, the favicon and the arrow overlay
  markup. The arrow fly-through, Ken Burns on image slides and the
  glass/typography makeover are retained as they are.
- The content of slides 2-15, the works-cited copy, the QR rendering, the hash
  route, the counter, and the number of printed slides.
- Any new dependency, build step, video, webcam or asynchronous render.
- New copy: the words come from `slides for you to convert` and the approved
  design. The only new user-visible string is the "Skip intro" button label.

## Implementation plan

Line references are to the tree before this change. **Planned** marks a code
change or command result that does not exist on the branch yet. In particular,
the identifiers `meditation`, `shouldAutoAdvance`, `releaseKeyframes` and
`.slide__meditation` are planned; the branch still carries the six-family
design.

1. Tests first, red run recorded. Add a `meditation` fixture to
   `tests/slides.test.js`: an `assertAccepts` valid meditation slide and an
   `assertRejects` meditation slide with no title. Add a unit test for the
   planned `shouldAutoAdvance()` helper. **Check:** `npm test` fails only on the
   new cases (the red run is recorded), and the existing 43 tests still pass.
2. Contract (`planned`). In `slides-core.js`, add `"meditation"` to `LAYOUTS`
   (`slides-core.js:10`) and make `validateSlides` treat it like `title`: a
   non-empty `title` is required, `subtitle` is optional. Add the pure
   `shouldAutoAdvance(slide, reduceMotion)` helper. Keep `title` as a valid
   layout — it stays in the contract even though no slide uses it now.
   **Check:** `npm test` is green, including the new fixture and helper cases.
3. Deck data. In `slides.js`, change slide 1 (`id:"contentment"`) to
   `layout:"meditation"` and keep its `title` and `subtitle` unchanged. Remove
   all 15 per-slide `transition:` fields. Keep the layout list in the file
   header accurate. **Check:** no `transition:` remains in `slides.js`, the real
   deck passes `validateSlides`, and slide 1 still has its title and subtitle.
4. Renderer (`planned`). In `app.js`, add a `case "meditation"` to
   `buildSlide()` that renders the small title/subtitle plus a
   `.slide__meditation` wrapper holding the inline SVG figure (head, torso, two
   `<g>` arm groups; `aria-hidden="true"`, `focusable="false"`) and a "Skip
   intro" button. Remove `staggeredHeading()` and the stagger branch in
   `slideHeading()` (`app.js:131-146`, `:183-188`). Remove the `data-transition`
   write in `render()` (`app.js:306-307`). **Check:** slide 1 renders the
   header, figure and skip control; no slide carries a `data-transition`
   attribute; headings are plain on every layout.
5. Styles (`planned`). In `styles.css`, remove the six keyframe families and
   the stagger `nth-child` delays (`styles.css:180-362`), and add the single
   scale entrance for `.slide > *`. Add the meditation figure layout, an idle
   breathing keyframe whose `from`/`to` are both neutral, and release keyframes
   driven by WAAPI. Hands use `transform-box: fill-box` **and** an explicit
   `transform-origin` at each shoulder. Add an explicit print rule hiding
   `.slide__meditation`. Rewrite the `::view-transition-old/new` rules to the
   scale morph (`styles.css:364-401`). **Check:** no retired family name or
   stagger delay remains; the entrance uses scale and opacity only, with no
   `filter` and no `clip-path`; the print rule exists.
6. Auto-advance (`planned`). In `app.js`, add a session-level once-only flag.
   Arm on the first render of slide 1 only when `layout==="meditation"` and
   `!reduceMotion.matches`. Hold idle for at least 5s, then run the hands-part
   release via `element.animate(releaseKeyframes)`, which returns an
   `Animation`, and advance on its `.finished` (with `.catch()`), through the
   existing `goNext()`. The release must not be active while
   `startViewTransition` runs. Clear all timers in `goTo()` (before `apply()`)
   and in `onHashChange()`; add a `reduceMotion` `change` listener that cancels
   timers; pressing Skip or using any nav key, swipe or tap cancels the pending
   advance (Skip advances to slide 2; other navigation follows its own
   direction). **Check:** the helper test covers the arming rule; code review
   confirms every exit path clears the timer; headless screenshots show the
   cover at rest, mid-release and under reduced motion.
7. Verify. Run `npm test` (the 43 existing tests plus the new cases) and take
   headless screenshots of slide 1 at rest, mid-release and under reduced
   motion; confirm print drops the figure. **Check:** green suite, the three
   screenshots, and a print render without the meditation wrapper.

## Deck

The deck is 15 slides, in this order. There is no per-slide `transition` field
now: every slide uses the one scale entrance below. Bullet text is summarized
here; the source file holds the full wording.

| # | id | layout | title | content summary |
|---|----|--------|-------|-----------------|
| 1 | `contentment` | meditation | Contentment | Subtitle: "What does it mean to have a good life? Just ask Rodney Dow, one of the most content men in New Hampshire." The title and subtitle are a small visible header above a decorative inline-SVG meditation figure; the hands part and the deck advances once. This replaces all six placeholder slides. |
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

Every slide now enters with the same scale/zoom motion, and every slide swap is
the same scale morph. This supersedes the six-family system in `0002`.
`slides.js` no longer carries a per-slide `transition` field, `app.js` no longer
writes `data-transition` in `render()`, and `styles.css` no longer keys an
entrance off that attribute. `transition` leaves the documented slide contract;
it was never checked by `validateSlides()` (`0001:50-52`, `0002:100-101`).

### Uniform scale entrance

- One entrance for `.slide > *` (planned), replacing `zoom-cinematic`,
  `stagger-up`, `stagger-side`, `flip-3d`, `glass-rise` and `warp`
  (`styles.css:180-362`).
- Scale and opacity only. No `filter` and no `clip-path`: this is the
  Safari-safe pattern `0002` established for the gradient-clipped title
  (`background-clip: text`, `0002:43-46`).
- The from-state stays visible: no `opacity: 0` start, so the incoming View
  Transitions snapshot is never blank. The morph supplies the cross-fade; the
  entrance supplies the settle. Every end state is fully visible.
- The stagger `nth-child` delays and the per-word animation are deleted, so the
  heading is one plain string on every layout again; the `aria-hidden` word
  wrapper goes away with them.
- The old `title` layout stays valid in `slides-core.js`; it is simply unused.

### Cross-slide morph (View Transitions API)

`.slide` carries one `view-transition-name: deck-slide` (`styles.css:157`) and
must stay the only element with that name. In `goTo()` (`app.js:342-371`), after
first paint (`started`), navigation wraps `render()` in
`document.startViewTransition()` when the browser supports the API
(`canMorph()`, `app.js:36-39`).

The morph is now a scale: the old snapshot scales up and fades while the new
snapshot scales in and settles (`::view-transition-old/new(deck-slide)`), using
`transform` and `opacity` only. The first render is instant, with no transition,
so the page never waits on an animation to show content; an unsupported browser
keeps the plain render plus the scale entrance. No active release animation may
run during a View Transition: navigation cancels the release first, so a
snapshot never catches a moving figure.

### Entrances and image motion

- Animate the same elements as the base entrance: `.slide > *`, with
  `animation-fill-mode: both` so the end state holds.
- No entrance may change layout: only `transform` and `opacity`. Nothing may
  scroll, resize or move the slide itself, so the counter and progress bar never
  jump.
- The renderer paints one slide at a time (`app.js:303`), so an entrance only
  animates the slide being entered. There is no exit phase.
- Image slides still drift slowly inside a clipping frame
  (`.slide[data-layout="image"] .slide__image`, `kenburns`, 22s alternate,
  `styles.css:550-562`). The animation lives on the image, not the frame, so the
  slide box never moves.

### Meditation cover

Slide 1 (`id:"contentment"`) is the only `meditation` slide. Its `title`
("Contentment") and `subtitle` stay visible as a small header above the figure;
the figure itself is decorative.

- The `meditation` case in `buildSlide()` (planned) renders that header, a
  `.slide__meditation` wrapper holding the inline SVG and a small,
  keyboard-accessible "Skip intro" button.
- The SVG is inline and dependency-free: a head, a torso and two `<g>` arm
  groups. It is `aria-hidden="true"` and `focusable="false"`; no video, no
  webcam and no external asset.
- Each hand group uses `transform-box: fill-box` and an explicit
  `transform-origin` at its shoulder, so rotation pivots at the shoulder rather
  than the SVG origin.
- At rest the figure breathes on an idle CSS keyframe whose `from` and `to` are
  both neutral, so cancelling the animation never leaves a lean. The hands-part
  release is a WAAPI animation (`element.animate(releaseKeyframes)`), not a CSS
  class toggle, because the returned `Animation` exposes `.finished` directly.
- Auto-advance is offered at most once per session. The arming rule is the pure
  `shouldAutoAdvance(slide, reduceMotion)` helper: arm only on the first render
  of slide 1, only when `layout==="meditation"`, and only when reduced motion is
  off. A session-level flag means that if it has armed, returning to slide 1
  later does not arm it again.
- After an idle hold of at least 5s, the release runs; `goNext()` is called from
  its `.finished` (with `.catch()`), so the cover advances through the normal
  morph and arrow path. The release is never active while a View Transition is
  starting.
- Every exit path clears the pending timer: `goTo()` clears it before `apply()`,
  `onHashChange()` clears it, and a `reduceMotion` `change` listener clears it.
  Skip, a nav key, a swipe or a tap cancels the pending advance. Skip advances to
  slide 2; other navigation follows its own direction.
- The cover meets WCAG 2.2.2 with the visible Skip control and an idle hold of
  at least five seconds before any automatic movement.

### Arrow fly-through

The decorative arrow overlay is unchanged. Each real slide change (not the
first paint, not a hashchange) ends with the sweep after the morph settles
(`transition.finished.then(playArrowFx)`), and an auto-advance is a normal
`goNext()`, so it gets the same follow-through. The overlay stays
`aria-hidden`, `pointer-events: none`, off under reduced motion and hidden in
print (`0003`).

### Reduced motion

Under `prefers-reduced-motion: reduce`, all motion collapses: the global rule
(`styles.css:697-713`) pins every animation and transition to `0.001ms`, and
`canMorph()` returns false so navigation renders without `startViewTransition`.
The cover adds two rules on top: the auto-advance timer never arms
(`shouldAutoAdvance` returns false), and the figure stays static with its
breathing and release motion suppressed. The viewer navigates manually; Skip, if
used, simply advances once.

### Makeover

The rest of `styles.css` restyles the deck without changing the content model:
a drifting accent wash behind the page (`bg-drift`), a glass card for `.slide`
(translucent gradient, `backdrop-filter` blur/saturate, hairline border,
shadow), a gradient-clipped display heading, accent bullet markers and eyebrow
text, and accent-tinted controls. Print mode strips the glass, gradients and
animations so the printed deck stays black on white, and now explicitly hides
`.slide__meditation` (figure and Skip control) as decoration.

## File changes

| File | Change |
|------|--------|
| `slides.js` | Slide 1 becomes `layout:"meditation"` with its `title` and `subtitle` unchanged; all 15 `transition` fields are removed. Keep the file header's layout list accurate. |
| `slides-core.js` | Add `"meditation"` to `LAYOUTS` (`slides-core.js:10`); `validateSlides` treats it like `title` (non-empty title, optional subtitle). Add the pure `shouldAutoAdvance(slide, reduceMotion)` helper (planned). `title` stays in the contract. |
| `tests/slides.test.js` | Add a `meditation` fixture (valid control plus a no-title reject case) and a unit test for `shouldAutoAdvance` (planned). Written before the code so the red run is recorded. |
| `app.js` | Add the `meditation` render case (header, `.slide__meditation` SVG, Skip button); remove `staggeredHeading()` and its branch in `slideHeading()`; remove the `data-transition` write in `render()`; add the once-only, cancellable auto-advance with timer clearing in `goTo()`/`onHashChange()` and a `reduceMotion` listener (planned). |
| `styles.css` | Delete the six entrance families and stagger delays; add the single scale entrance, the meditation figure, the neutral-from/to breathing keyframe and WAAPI release keyframes, `transform-box`/shoulder origins, the scale morph, and the print hide rule (planned). |
| `docs/decisions/0004-meditation-scale.md` | New decision record: meditation realization, placement, trigger, uniform scale, reduced motion, WCAG and testing. |
| `docs/specs/contentment-deck.md` | This spec, updated to the new design. |
| `assets/IMG_4688.jpeg`, `assets/IMG_4691.jpeg`, `assets/FullSizeRender.jpeg` | Unchanged; they stay where the deploy step finds them. |

`validateSlides` (`slides-core.js:166-231`) currently checks only the fields each
layout needs and ignores extra keys. After the change it knows `meditation`, so
the new layout is covered by the same gate; the `shouldAutoAdvance` helper is
covered by its own test.

## Acceptance criteria

- `npm test` (`node --test`) is green: the 43 existing tests plus the new
  meditation fixtures and `shouldAutoAdvance` cases.
- The deck has exactly 15 slides and every `id` is unique.
- Slide 1 is the only `meditation` slide, with `title` "Contentment" and its
  subtitle unchanged; the header sits above the decorative SVG.
- `validateSlides` accepts a meditation slide with a title and rejects one
  without a title; `title` remains a valid layout.
- All 15 per-slide `transition` fields are gone; no slide renders
  `data-transition`; every slide enters with the one scale entrance.
- The scale entrance and the scale morph use only `transform`/`opacity`, with no
  `filter` and no `clip-path`; `view-transition-name: deck-slide` remains
  unique.
- The hands-part release is a WAAPI animation; the auto-advance fires from its
  `.finished` through `goNext()`, at most once per session, after an idle hold
  of at least 5s.
- Skip is keyboard-accessible; Skip, a nav key, a swipe or a tap cancels the
  pending advance; `goTo()`, `onHashChange()` and a `reduceMotion` change all
  clear the timer; the release is not active during `startViewTransition`.
- With `prefers-reduced-motion: reduce`, the timer never arms, the figure is
  static, and all 15 slides still render fully and instantly.
- Print hides `.slide__meditation`; the printed deck keeps its black-on-white
  treatment and the works-cited entries.
- Headless screenshots of slide 1 at rest, mid-release and under reduced motion
  show the intended figure; print output has no figure.

## Open items

The photo-copy bullets below are resolved; the last two bullets are open. They
cover the figure's unspecified look and the limits of visual verification.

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
- The figure's palette, breathing rhythm, release duration and the exact scale
  values are unspecified by the design; they are first shown visually and may
  need one tuning pass after the first screenshots.
- This environment has no scriptable browser, only Firefox headless
  `--screenshot`, so visual smoothness and the mid-release frame are checked by
  reading the CSS and code plus timed screenshots, not by DOM or console
  assertions.
