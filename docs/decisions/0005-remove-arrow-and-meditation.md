# 0005 — Remove the arrow fly-through and the meditation cover

- Status: Accepted
- Date: 2026-12-15
- Spec: `docs/specs/contentment-deck.md`
- Supersedes: `docs/decisions/0003-arrow-transition.md` (the arrow sweep) and the
  meditation half of `docs/decisions/0004-meditation-scale.md` (layout, figure,
  Skip control, timers and auto-advance)
- Related: `docs/decisions/0002-cinematic-morph.md` (makeover and Ken Burns still
  stand), `docs/decisions/0004-meditation-scale.md` (the uniform scale entrance
  and scale morph still stand)

## Context

The shipped deck on `agentsoverflow/meditation-transition` carries two visual
features on top of the 15-slide conversion. `0003` adds a decorative arrow
fly-through: a fixed `div.fx#fx` SVG overlay in `index.html`, `ARROW_KEYFRAMES`
and `playArrowFx()` in `app.js`, and a `transition.finished.then(playArrowFx)`
follow-through after every morph. `0004` turns slide 1 into a meditation cover:
`layout:"meditation"`, an inline SVG figure with a breathing keyframe and a
WAAPI hand release, a "Skip intro" button, an idle timer, a once-only
auto-advance through `goNext()`, and a pure `shouldAutoAdvance()` helper. The
`node --test` suite stands at 52 tests covering both.

The user asked to remove both. The arrow reads as theatrical decoration rather
than calm motion, and the cover's figure, timers and automatic advance add
runtime machinery and a WCAG 2.2.2 consideration for an opening beat the talk
does not need. The opening should be the title slide again, and the deck should
keep the calm uniform scale motion accepted in `0004`.

Constraints: the removal touches only the source, test and documentation files
named here, must not change the talk copy, and must keep the uniform scale
entrance and morph, the glass/typography makeover, Ken Burns, print and
reduced-motion handling.

## Decision

1. Delete the arrow overlay: remove `div.fx#fx` and its SVG (including
   `fx-gradient`) from `index.html`; remove `ARROW_KEYFRAMES`, `playArrowFx()`,
   the `fxArrow`/`fxAnimation` bindings and the `playArrowFx()` calls in
   `goTo()`; remove `.fx`, `.fx__arrow` and their reduced-motion and print hides
   from `styles.css`. A slide change now ends with the morph.
2. Delete the meditation cover: slide 1 returns to `layout:"title"` with `id`
   "contentment" and its `title`/`subtitle` unchanged. Remove `"meditation"`
   from `LAYOUTS` and delete `shouldAutoAdvance()` from `slides-core.js`; remove
   the render case, inline SVG, Skip button, `cancelMeditation()`,
   `startRelease()`, `scheduleMeditation()`, the idle/release timers, the
   `autoAdvanceArmed` flag and the `reduceMotion` `change` listener from
   `app.js`; remove the meditation, figure, arm and Skip rules with their
   reduced-motion and print hides from `styles.css`.
3. Keep the uniform scale entrance (`slide-scale-in` on `.slide > *`) and the
   scale cross-slide morph (`::view-transition-old/new(deck-slide)`), scale and
   opacity only, with no `filter` and no `clip-path`. Keep the makeover, Ken
   Burns, print and the global reduced-motion rule.
4. Retarget the tests to 45: drop the meditation fixtures and the
   `shouldAutoAdvance` test, keep the deck-shape guard that slide 1 is the
   `title` slide (`tests/slides.test.js:118`) and the no-per-slide-`transition`
   guard (`:127`). The red run before the code changes is recorded in
   `tests/evidence/tester-removal-red.txt`: 45 tests, 44 pass, 1 fail on slide 1
   still being `meditation`.
5. Update the spec to the post-removal design and record the removal here.

## Alternatives rejected

- **Keep the figure without auto-advance.** A static or breathing SVG is still
  decorative motion on the opening beat the user rejected, and it keeps the
  layout, the renderer case and the figure CSS for no content the slide needs.
- **Keep the arrow as a one-off effect.** The user rejected the arrow itself,
  not only its frequency; a one-off sweep would still need the overlay markup,
  the keyframes, the reduced-motion and print hides, and a timing rule for when
  "one-off" applies.
- **Delete slide 1 instead of retitling it.** The talk still needs its title
  slide, and the deck would drop to 14 slides, breaking the 15-slide deck shape
  the tests and print flow assume.
- **Keep the meditation layout as dead code.** It would remain an unused
  contract surface: `LAYOUTS` would advertise a layout nothing renders, and
  every future validator or renderer change would have to account for it.

## Consequences

Positive:

- Smaller runtime: no overlay element, no inline figure, no timers, no
  auto-advance and no reduce-motion listener; `render()` and `goTo()` lose the
  cancellation plumbing and stay simpler.
- No WCAG 2.2.2 auto-advance concern and no Skip control to keep accessible.
- Less CSS and JavaScript to maintain, and one fewer decorative element to keep
  out of print and reduced-motion runs.
- The deck still gets the calm, uniform scale entrance and morph accepted in
  `0004`, plus the `0002` makeover and Ken Burns.

Negative:

- The opening is calmer and less theatrical: the talk starts on a static title
  slide with no reveal and no automatic move into slide 2.
- `0003` and the meditation half of `0004` become historical; a reader of those
  records must also read this one to know the current design.
- The suite drops from 52 to 45 tests; no arrow or meditation regression test
  remains beyond the deck-shape guards (15 slides, slide 1 is `title`, no
  per-slide `transition`).
- Visual acceptance is still by reading the code and headless screenshots, since
  this environment has no scriptable browser.
