# 0001 — Convert the raw deck into a 15-slide Contentment deck

- Status: Superseded by 0002 (cinematic morph)
- Date: 2026-12-15
- Branch: `agentsoverflow/design-contentment-deck`
- Spec: `docs/specs/contentment-deck.md`

## Context

The site is a static slide deck with no build step. `slides.js` is the only
place the talk text lives, and it currently holds six instructional placeholder
slides (lines 11-61) that explain how to edit the deck. `slides-core.js` exports
`validateSlides()`, which `npm test` (`node --test`) runs against that deck; the
six allowed layouts are `title`, `bullets`, `quote`, `image`, `code` and `qr`
(`slides-core.js:10`), and image slides require both `src` and non-empty `alt`
(`slides-core.js:213-220`). `tests/slides.test.js:148-167` also requires every
local image `src` to exist on disk.

The actual talk is a 13-slide outline about Rodney Dow in
`slides for you to convert`, and the deck is meant to present it, not the
sample content. The deck also needs to feel like a talk rather than a document:
one animation for every slide makes 15 slides of prose look static.

Constraints from the deployment: `.github/workflows/pages.yml:45-48` stages only
`index.html`, `styles.css`, `app.js`, `slides.js`, `slides-core.js`,
`site.config.json`, `qr.svg`, `favicon.svg` and the whole `assets/` folder, so
any image outside `assets/` is silently absent from the live site. The three
photographs for this talk (`IMG_4688.jpeg`, `IMG_4691.jpeg`,
`FullSizeRender.jpeg`) currently sit at the repository root, untracked by that
staging step.

## Decision

1. Replace the six placeholder slides with the 15-slide deck from the spec.
   The 13 source slides all survive; source slide ten becomes the portrait
   image slide (number 12), and two photo slides are interleaved at 4 and 8, so
   the count becomes 15.
2. Add an optional per-slide `transition` field, read by `app.js` in `render()`
   and written to `data-transition` on the slide root, with ten styles in
   `styles.css`: `fade`, `slide-up`, `slide-left`, `slide-right`, `zoom-in`,
   `zoom-out`, `wipe`, `tilt`, `blur`, `flip`. An unknown or missing value
   falls back to the existing `slide-in`. The styles are assigned per slide, so
   the pace follows the talk's beats.
3. Move the three photographs from the repository root into `assets/` and add
   them with `git add -f`, because the deploy stages only named files plus
   `assets/` and today's files at the root never reach the site; the force-add
   also stops a local or global ignore rule from dropping them silently. Then
   point the image slides at `assets/IMG_4691.jpeg`,
   `assets/FullSizeRender.jpeg` and `assets/IMG_4688.jpeg`.
4. Keep `slides-core.js` and the tests untouched. `validateSlides()` ignores
   extra keys, so the new field needs no validator change; the extra key is
   documented here rather than added to the contract.

## Options considered

- **Approved design (chosen):** one deck rewrite, optional field plus
  `data-transition`, ten styles, photos interleaved, force-added to `assets/`.
- **Two-phase exit and enter animations:** run an exit animation, await its end
  event, then render and run an enter animation.
- **Slide 7 as a `quote` layout:** render "The long wait for just one fish makes
  you feel the work you put in" as a pull quote.
- **One consistent transition for the whole deck.**
- **Keep the placeholder cover and add the new slides after it.**

## Rejected alternatives

- **Two-phase exit and enter animations.** The renderer replaces the slide in
  one synchronous step (`app.js:204`), and an exit phase would make rendering
  asynchronous: rapid key presses or hash jumps could interleave, leaving a
  blank or half-animated slide. It also needs a timer or `animationend`
  fallback, which the current code has nowhere to put, and the reduced-motion
  path would need separate handling. An enter-only animation gets most of the
  effect with none of that risk.
- **Slide 7 as a `quote` layout.** The `quote` layout renders one quotation and
  an attribution, but this slide's job is to say "for Rodney, the act is
  fishing" and then read the 52% and 46% figures against it. A pull quote would
  drop the Rodney gloss and the statistics, or force a second slide the talk
  does not have. It stays a bullets slide.
- **A single consistent transition.** Predictable, but it keeps the uniformity
  the approved design set out to fix: fifteen slides on one entrance read as a
  wall, and the design asks for a varied pace. Variety is also cheap here,
  because the styles differ only in transform and opacity within one keyframe
  pattern.
- **Keeping the placeholder cover.** The placeholder slides are instructions
  for editing a deck, not talk content; leaving the cover would publish
  "pres-final / Your presentation starts here" to the audience. The browser tab
  would also stay `pres-final`, because `document.title` special-cases that
  exact string (`app.js:216-217`) while every other slide shows its own title.

## Consequences

Positive:

- The published site presents the actual talk, and the deck's text stays in one
  file, as the repository intends.
- Transitions are data, not code: a slide declares `transition`, CSS defines the
  look, and no new layout or navigation code is needed. New styles are additive.
- Unknown transition names degrade to today's animation, so a typo costs
  variety, not a blank slide.
- Images live where the deploy step looks, so the photo slides work on Pages
  and in `npm test`.
- The validator and test suite are unchanged, so the safety net that already
  exists keeps covering the new deck.

Negative:

- Ten keyframe families add CSS to maintain, and they must each end at
  `opacity: 1` with no transform or the global reduced-motion rule
  (`styles.css:376-383`) will show content in an intermediate state.
- `transition` is not part of the documented slide contract, so it is invisible
  to `validateSlides()`: a misspelled value silently falls back instead of
  failing loudly.
- The three photographs are force-added, which is a deliberate exception to
  ignore rules; a future contributor may not expect tracked binaries in
  `assets/`.
- The talk now depends on three image files whose descriptions are still
  `[TODO: ...]`. Those strings satisfy the `alt` check, so a green test run
  does not mean the accessibility copy is finished.
- The deck and the source outline can drift, since the conversion is manual and
  nothing checks the two against each other.
