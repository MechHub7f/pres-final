# 0004 — Meditation cover and one uniform scale transition

- Status: Accepted
- Date: 2026-12-15
- Spec: `docs/specs/contentment-deck.md`
- Related: `docs/decisions/0002-cinematic-morph.md`,
  `docs/decisions/0003-arrow-transition.md`
- Supersedes: the transition half of `docs/decisions/0002-cinematic-morph.md`
  (its six entrance families and its rise/fade morph). `0002`'s makeover and
  Ken Burns decisions still stand.

## Context

The deck is a static, dependency-free GitHub Pages site with no build step, 15
slides and a 43-test `node --test` suite. It currently opens on a plain title
slide (`slides.js:12-19`) and moves with the six per-slide entrance families
and the rise/fade cross-slide morph accepted in `0002`: `zoom-cinematic`,
`stagger-up`, `stagger-side`, `flip-3d`, `glass-rise` and `warp`. `slides.js`
declares a `transition` on every slide, `app.js:306-307` copies it to
`data-transition`, and `styles.css:180-362` keys the families off it. The
validator never sees that field (`0001:50-52`, `0002:100-101`).

The user asked for two things. First, the opening slide should become a
meditation: an animated figure whose hands part, after which the deck advances
by itself. Second, every slide change should feel like one consistent
scale/zoom, not six different entrances. The cover must not become a video, a
webcam or a two-phase async render; `0001` already rejected the last of those
because it can interleave rapid key presses into a blank slide
(`0001:65-73`). The one scale pattern already validated here is the filter-free
scale used on the gradient-clipped title, which avoids the Safari rendering bug
on `background-clip: text` (`0002:43-46`).

Constraints: the renderer stays synchronous, `prefers-reduced-motion` must
collapse all motion, print strips decoration, the `view-transition-name` must
stay unique, and no active release animation may run while a View Transition
snapshot is taken. The code changes in this record are planned: on the branch the
six-family design is still the shipped one.

## Decision

1. Realization: an animated inline SVG figure. No video, no webcam and no
   external asset; the figure is markup in `buildSlide()`.
2. Placement: slide 1 (`id:"contentment"`) becomes `layout:"meditation"` and
   keeps its `title` ("Contentment") and `subtitle` as a small visible header
   above the figure. The SVG itself is decorative.
3. Trigger: the deck auto-advances once, after the hands part, through the
   existing `goNext()`. A session-level flag arms the advance only on the first
   render of slide 1, only when the layout is `meditation` and reduced motion is
   off; once armed, later visits to slide 1 do not re-arm it. A pure
   `shouldAutoAdvance(slide, reduceMotion)` helper owns that rule so
   `node --test` can check it.
4. Uniform scale everywhere: retire the six entrance families and apply one
   scale/zoom entrance to every slide. The cross-slide morph becomes a scale:
   the old snapshot scales up and fades, the new one scales in and settles. The
   entrance and the morph use scale and opacity only, with no `filter` and no
   `clip-path`, so the pattern stays Safari-safe on the gradient-clipped title
   (`0002:43-46`).
5. Reduced motion (`prefers-reduced-motion: reduce`): no auto-advance and no
   timer. Show a static figure and let the viewer navigate manually; the global
   rule collapses the rest of the motion.
6. WCAG 2.2.2: the cover shows a small, keyboard-accessible "Skip intro"
   control. The idle hold is at least 5s before the release, and pressing Skip
   or using any nav key, swipe or tap cancels the pending advance (Skip then
   advances to slide 2; other navigation follows its own direction). Clear all
   timers in `goTo()` before `apply()` and in `onHashChange()`, and cancel them
   on a `reduceMotion` `change` event. The release is a WAAPI animation
   (`element.animate(releaseKeyframes)`); the returned `Animation` supplies
   `.finished`, and the advance runs from it with a `.catch()`. The release is
   never active while `startViewTransition` runs.
7. Contract and tests: add `"meditation"` to `LAYOUTS` (`slides-core.js:10`)
   and validate it like `title` (non-empty title, optional subtitle). Keep
   `title` as a valid layout even though nothing uses it now. Write the tests
   first and record the red run: a valid `meditation` fixture, a
   meditation-without-title reject case, and a `shouldAutoAdvance` unit test.
   Remove `staggeredHeading()`, the stagger branch in `slideHeading()`, the
   `data-transition` write in `render()`, the six keyframe families, the
   stagger delays and all 15 per-slide `transition` fields.

## Alternatives rejected

- **A `transition:"meditation"` value instead of a layout.** Enter-only
  transitions cannot host an inline SVG or timers; they are a styling hook, not
  a render path. A layout can own both the figure and the advance.
- **A two-phase async render.** Rejected in `0001`: an exit phase makes the
  renderer asynchronous, so rapid key presses or hash jumps can interleave and
  leave a blank or half-animated slide. The cover advances with the existing
  `goNext()` instead.
- **A pure-CSS auto-advance.** CSS has no way to cancel a pending advance on
  navigation, so a viewer who moves on before the timer would still be jumped
  later. The timer has to live in `app.js` where every navigation path can clear
  it.
- **A `.is-releasing` CSS class sequenced via `animation.finished`.** A class
  toggle exposes `.finished` only through `getAnimations()`, which races the
  idle loop and is awkward to await; `element.animate()` returns the `Animation`
  directly.
- **SMIL hand animation.** SMIL lives outside the CSS cascade, so it cannot
  share the single `prefers-reduced-motion` rule and needs its own guard.
- **Keeping the six varied entrances under a uniform-scale requirement.** The
  user chose uniformity: six families still read as six different motions, and
  the cover's calm reveal sets the register the rest of the deck should follow.

## Consequences

Positive:

- The deck gets one calm, consistent scale motion that matches the meditation
  reveal, instead of six entrances competing with it.
- The auto-advance is once-only and cancellable on every path: Skip, nav keys,
  swipes, taps, hash changes and a reduced-motion change all clear the timer,
  and `goTo()`/`onHashChange()` clear it before rendering.
- Reduced motion and print stay correct: no timer arms, the figure is static,
  and `.slide__meditation` is hidden in print.
- The meditation layout is validated by `validateSlides`, the arming decision is
  unit-tested, and `title` stays in the contract.
- Dead code goes away: the stagger machinery, the six keyframe families, the
  per-slide `transition` fields and the `data-transition` write.

Negative:

- The one-shot timer has to be cleared on every exit path; a missed clear fires
  a stale advance after the viewer has already navigated.
- Visual smoothness is unverified here: there is no scriptable browser or
  console/DOM access, so the figure, release and morph are checked by reading
  CSS and code plus headless screenshots only.
- `data-transition`/`transition` leaves the slide contract. It was never
  validator-checked (`0001:50-52`, `0002:100-101`), so the removal is silent by
  design rather than a test failure.
- The `stagger` heading's `aria-hidden` word wrapper goes away with the
  stagger families, so heading markup is uniform again but the per-word effect
  is lost.
- The SVG figure's palette, breathing rhythm, release duration and exact scale
  values are unspecified; they are first shown visually and may need a tuning
  pass.
