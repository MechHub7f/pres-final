# 0003 — Arrow fly-through for the Contentment deck

- Status: Accepted
- Date: 2026-12-15
- Spec: `docs/specs/contentment-deck.md`
- Related: `docs/decisions/0002-cinematic-morph.md`

## Context

The deck already morphs between slides with the View Transitions API and plays
per-slide entrance animations. The user liked the giant 3D arrow sweep seen in a
YouTube PowerPoint short and asked for that beat on this deck: a huge arrow
should fly across the screen after each slide change.

The arrow has to sit on top of the morph that already runs, without slowing the
slide swap, changing the slide index or hash, or breaking reduced motion and
print. It is decoration, so it must never be interactive or announced.

## Decision

Add a decorative SVG cursor-arrow overlay to `index.html`
(`div.fx#fx`, `aria-hidden="true"`, `pointer-events: none`) and fly it with the
Web Animations API from `app.js`:

1. `goTo()` computes `changed = next !== index`. On a real navigation, a
   View Transition is started as today and its promise is captured;
   `transition.finished.then(playArrowFx)` runs the sweep only after the morph
   settles. A navigation that cannot morph (unsupported browser) calls
   `playArrowFx()` right after `render()`. The first paint and
   hashchange rendering never play it.
2. One 760ms sweep (`ARROW_KEYFRAMES`) goes from the lower left to the upper
   right, rotating and scaling through five keyframes, with `fill: "none"` so
   the arrow ends invisible. A newer sweep cancels the older animation, and the
   sweep never writes deck state.
3. On brand: inline SVG cursor shape filled with a cyan-to-violet
   `linearGradient`, a translucent shadowed copy behind it for depth, a
   `mix-blend-mode: screen` arrow, and a cyan drop shadow.
4. Off under `prefers-reduced-motion: reduce` (`.fx` is `display: none` and
   `playArrowFx()` returns early) and in print (`.fx` is
   `display: none !important`).

## Alternatives rejected

- **Arrow-shaped `clip-path` reveal.** Clipping the incoming slide to an arrow
  reads as a masked wipe, not as a 3D object crossing the screen, and it makes
  the slide content itself jump.
- **Run the arrow during the View Transition.** View Transitions render their
  snapshots in the browser's top layer, which sits above normal content, so a
  `position: fixed` overlay animated alongside the transition is hidden until
  the snapshots finish. The arrow has to wait for the morph to settle, which is
  exactly when it should read as a follow-through.
- **Hard cut with no overlay.** The morph is the point of the current deck; a
  cut plus an arrow loses the PowerPoint-style continuity the user already has
  and gains nothing.

## Consequences

Positive:

- Every slide change ends on a dramatic, on-brand beat without a timer, lock or
  state change; `render()` stays synchronous and the hash flow is untouched.
- The arrow is decorative by construction: `aria-hidden`, no pointer events,
  no focus target, no print or reduced-motion output.
- Rapid navigation is safe: a new sweep cancels the previous one, and the
  `.catch()` on the transition promise swallows a skipped transition.

Negative:

- Visual smoothness of the 3D sweep is unverified here: there is no scriptable
  browser or console access in this environment, so it was checked by reading
  the code and by headless screenshots only.
- In a browser without View Transitions the arrow follows the plain render, so
  its timing relative to the entrance animations differs from the morphing
  path.
- The overlay is one more fixed, blended element to keep out of print and
  reduced-motion runs.
