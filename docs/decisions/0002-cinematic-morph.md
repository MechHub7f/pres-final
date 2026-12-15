# 0002 — Cinematic morph for the Contentment deck

- Status: Accepted
- Date: 2026-12-15
- Supersedes: `docs/decisions/0001-contentment-deck.md`
- Spec: `docs/specs/contentment-deck.md`

## Context

The deck (15 slides) shipped with an optional per-slide `transition` field read
by `app.js` into `data-transition`, and ten enter-only CSS transitions defined
in `styles.css`: `fade`, `slide-up`, `slide-left`, `slide-right`, `zoom-in`,
`zoom-out`, `wipe`, `tilt`, `blur` and `flip`. Each animated `.slide > *` with
a short transform plus a fade; the slide swap itself was a hard cut.

The user asked for something closer to PowerPoint's Morph — a slide that
morphs from the previous one — at maximum drama, and for a visual makeover of
the whole deck. The ten styles read as flat variation: they all fade the same
elements in slightly different directions, and the cut between slides breaks
the illusion of one continuous talk. The flat card, system type and plain
controls also look like a document rather than a presentation.

## Decision

1. Add a cross-slide morph with the View Transitions API. `.slide` carries
   `view-transition-name: deck-slide`; `goTo()` wraps `render()` in
   `document.startViewTransition()` (old snapshot scales out and fades, new
   snapshot rises and fades in). This is behind two guards: a feature check
   (`startViewTransition` is not defined in every browser) and a
   `prefers-reduced-motion` check in `canMorph()`. The first render after load
   is instant, so the page never waits on an animation to show content.
2. Replace the ten transitions with six cinematic entrances, assigned per
   slide: `zoom-cinematic` (1, 13), `stagger-up` (2, 5, 15), `stagger-side`
   (3, 9), `flip-3d` (4, 8, 10), `glass-rise` (6, 11, 14) and `warp` (7, 12).
   `stagger-up`/`stagger-side` split the heading into per-word spans inside an
   `aria-hidden` wrapper and animate the words and bullets in sequence; every
   other slide keeps a plain heading.
3. Keep the entrance from-states visible. The browser snapshots the incoming
   slide at each entrance's 0% frame, so `opacity: 0` (plus heavy blur) made the
   morph cross-fade into a near-blank card. The four families now start at
   `opacity: 1`; staggered words and bullets start at `opacity: 0.4`; every end
   state is `opacity: 1`, `transform: none`, `filter: blur(0)`.
   `zoom-cinematic` drops `filter` entirely (scale only), because it runs on the
   title layout whose heading uses `background-clip: text`, and a filter on that
   element is a known Safari rendering bug. Blur stays on `warp` and
   `glass-rise`, which carry no gradient-clipped title.
4. Add Ken Burns motion to image slides: the photo drifts inside a clipping
   frame (`.slide__image-frame`), on the image element rather than the slide, so
   nothing reflows.
5. Make the deck over: a drifting accent wash behind the page, a glass card with
   `backdrop-filter`, a gradient-clipped display heading, accent markers and
   eyebrow text, and accent-tinted controls. Print mode strips the glass,
   gradients and animation.
6. Handle reduced motion: the global rule collapses every animation and
   transition to `0.001ms`, the View Transition pseudo-elements are pinned to
   the same duration as a second guard, and `canMorph()` returns false so
   navigation renders directly.

## Alternatives rejected

- **Two-phase exit and enter animations.** The renderer replaces the slide in
  one synchronous step. An exit phase makes rendering asynchronous, so rapid
  key presses or hash jumps could interleave and leave a blank or half-animated
  slide; it also needs timers or `animationend` fallbacks and a separate
  reduced-motion path.
- **Keeping the entrance hidden during the morph.** `opacity: 0` on the
  incoming snapshot means the cross-fade lands on a blank frame; the drama of
  the morph comes from both frames being visible. Visible starts also keep the
  reduced-motion path correct.
- **Skipping View Transitions and only sharpening the entrances.** Enter-only
  animation can never morph one slide into the next; the cut between slides
  stays, which is the effect the user asked to remove.
- **Keeping the flat ten transitions.** They all fade the same elements in
  different directions and read as uniform motion, not as a presentation. Six
  distinct families plus the morph add more drama with less CSS.

## Consequences

Positive:

- Consecutive slides read as one PowerPoint-style morph rather than a cut, and
  the six entrances vary the pace of the talk.
- The morph is browser-driven: no timers, no exit state, and `render()` stays
  synchronous. Navigation, the hash route, the counter and print mode are
  unaffected.
- An unsupported browser or a reduced-motion request falls back cleanly to an
  instant render with the plain `slide-in` entrance.
- The visible-start rule makes the snapshot safe by construction: an entrance
  cannot cross-fade into a blank card.
- The makeover modernizes glass, typography and controls without changing the
  slide content model or the validator.

Negative:

- Browsers without the View Transitions API get no morph at all; they see the
  entrances and a hard cut. That is a graceful but clearly lesser experience.
- Visual smoothness is unverified here: there is no scriptable browser or
  console/DOM access in this environment, so the morph and the glass/typography
  result were checked by reading the CSS and by headless screenshots only.
- `transition` is still outside the documented slide contract, so a misspelled
  name silently falls back to `slide-in` instead of failing loudly.
- The stagger headings add an `aria-hidden` word wrapper that the other
  layouts do not have, so heading markup now varies by transition.
- Six keyframe families plus the morph and makeover rules are more CSS to
  maintain than the flat ten, and each must keep the visible-start/end-state
  invariants or the snapshot bug returns.
