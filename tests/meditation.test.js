import test from "node:test";
import assert from "node:assert/strict";

import { shouldAutoAdvance } from "../slides-core.js";
import { slides } from "../slides.js";

// The meditation cover arms an auto-advance only on the first slide, only for
// the meditation layout, and never when reduced motion is on. The expected
// values below are written by hand from the spec, not derived from the helper.

test("shouldAutoAdvance is true only for a meditation slide with motion allowed", () => {
  const slide = { id: "contentment", layout: "meditation", title: "Contentment" };
  assert.equal(shouldAutoAdvance(slide, false), true);
});

test("shouldAutoAdvance is false for a bullets slide", () => {
  const slide = { id: "s2", layout: "bullets", title: "Bullets", bullets: ["one"] };
  assert.equal(shouldAutoAdvance(slide, false), false);
});

test("shouldAutoAdvance is false for a meditation slide when reduced motion is on", () => {
  const slide = { id: "contentment", layout: "meditation", title: "Contentment" };
  assert.equal(shouldAutoAdvance(slide, true), false);
});

test("shouldAutoAdvance is false for a null slide", () => {
  assert.equal(shouldAutoAdvance(null, false), false);
});

test("the shipped deck has exactly one meditation slide and it is the first slide", () => {
  assert.ok(Array.isArray(slides), "slides must be an array");
  const meditationSlides = slides.filter((slide) => slide.layout === "meditation");
  assert.equal(
    meditationSlides.length,
    1,
    `expected exactly one meditation slide, got ${meditationSlides.length}`,
  );
  assert.equal(slides[0].layout, "meditation", "slide 1 must be the meditation cover");
});

test("the first slide is the contentment cover with its title", () => {
  assert.equal(slides[0].id, "contentment");
  assert.equal(slides[0].title, "Contentment");
});

test("the shipped deck has 15 slides", () => {
  assert.equal(slides.length, 15);
});

test("no slide has a transition property", () => {
  const withTransition = slides
    .filter((slide) => Object.prototype.hasOwnProperty.call(slide, "transition"))
    .map((slide) => slide.id);
  assert.deepEqual(
    withTransition,
    [],
    `these slides still carry a transition field: ${JSON.stringify(withTransition)}`,
  );
});
