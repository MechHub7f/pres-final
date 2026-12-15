import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { slides } from "../slides.js";
import { validateSlides } from "../slides-core.js";

const root = path.resolve(import.meta.dirname, "..");

// Minimal single-slide decks, one per layout, that the contract says are valid.
// Every invalid case below mutates exactly one field of one of these, so the
// error can only come from that field and not from the fixture shape.
const fixtures = {
  title: () => ({
    id: "s1",
    title: "Title slide",
    layout: "title",
    subtitle: "A subtitle",
  }),
  bullets: () => ({
    id: "s2",
    title: "Bullets slide",
    layout: "bullets",
    bullets: ["one", "two"],
  }),
  quote: () => ({
    id: "s3",
    title: "Quote slide",
    layout: "quote",
    quote: "To be or not to be",
    attribution: "Someone",
  }),
  image: () => ({
    id: "s4",
    title: "Image slide",
    layout: "image",
    src: "qr.svg",
    alt: "A QR code pointing at the site",
  }),
  code: () => ({
    id: "s5",
    title: "Code slide",
    layout: "code",
    code: "const answer = 42;",
    lang: "js",
  }),
};

function omit(slide, ...keys) {
  const copy = { ...slide };
  for (const key of keys) delete copy[key];
  return copy;
}

// Allow control: the same machinery must accept the untouched fixture, so a
// validator that rejects everything cannot pass the deny case below.
function assertAccepts(deck, label) {
  assert.deepEqual(validateSlides(deck), [], `${label}: control deck must be valid`);
}

// Deny case: at least one error must name the broken field.
function assertRejects(deck, pattern, label) {
  const errors = validateSlides(deck);
  assert.ok(Array.isArray(errors), `${label}: validateSlides must return an array`);
  assert.ok(errors.length > 0, `${label}: expected at least one error, got none`);
  const texts = errors.map((error) => String(error));
  assert.ok(
    texts.some((error) => pattern.test(error)),
    `${label}: no error matched ${pattern}, got ${JSON.stringify(texts)}`,
  );
}

test("the real deck passes validateSlides", () => {
  assert.deepEqual(validateSlides(slides), [], "the shipped deck must be valid");
});

test("the real deck is an array of at least 3 slides", () => {
  assert.ok(Array.isArray(slides), "slides must be an array");
  assert.ok(slides.length >= 3, `expected at least 3 slides, got ${slides.length}`);
});

test("the real deck has unique non-empty slide ids", () => {
  const ids = slides.map((slide) => slide.id);
  assert.ok(
    ids.every((id) => typeof id === "string" && id.length > 0),
    `every slide needs a non-empty string id, got ${JSON.stringify(ids)}`,
  );
  assert.equal(
    new Set(ids).size,
    ids.length,
    `slide ids must be unique, got ${JSON.stringify(ids)}`,
  );
});

test("validateSlides rejects a missing deck and an empty deck", () => {
  const nullErrors = validateSlides(null);
  assert.ok(Array.isArray(nullErrors), "validateSlides(null) must return an array");
  assert.ok(nullErrors.length > 0, "validateSlides(null) must report an error");

  const emptyErrors = validateSlides([]);
  assert.ok(Array.isArray(emptyErrors), "validateSlides([]) must return an array");
  assert.ok(emptyErrors.length > 0, "validateSlides([]) must report an error");
});

test("validateSlides rejects duplicate slide ids", () => {
  assertAccepts(
    [fixtures.title(), { ...fixtures.bullets(), id: "s9" }],
    "two slides with distinct ids",
  );
  assertRejects(
    [fixtures.title(), { ...fixtures.bullets(), id: "s1" }],
    /unique|duplicate/i,
    "duplicate ids",
  );
});

test("the real deck has 15 slides and slide 1 is the Contentment title slide", () => {
  assert.equal(slides.length, 15, `expected 15 slides, got ${slides.length}`);
  assert.equal(slides[0].id, "contentment");
  assert.equal(slides[0].layout, "title", `slide 1 layout is ${slides[0].layout}`);
  assert.equal(slides[0].title, "Contentment");
});

// The per-slide `transition` field was removed with the arrow fly-through. A
// slide that carries it again means someone re-introduced a per-slide effect.
test("no slide has a per-slide transition property", () => {
  const withTransition = slides
    .filter((slide) => Object.prototype.hasOwnProperty.call(slide, "transition"))
    .map((slide) => slide.id);
  assert.deepEqual(
    withTransition,
    [],
    `these slides still carry a transition field: ${JSON.stringify(withTransition)}`,
  );
});

test("validateSlides rejects an unknown layout", () => {
  assertAccepts([fixtures.title()], "title layout");
  assertRejects([{ ...fixtures.title(), layout: "nope" }], /layout/i, "layout nope");
});

test("validateSlides rejects a bullets slide with no bullets", () => {
  assertAccepts([fixtures.bullets()], "bullets layout");
  assertRejects([{ ...fixtures.bullets(), bullets: [] }], /bullets/i, "empty bullets");
});

test("validateSlides rejects a quote slide without a quote", () => {
  assertAccepts([fixtures.quote()], "quote layout");
  assertRejects([omit(fixtures.quote(), "quote")], /quote/i, "missing quote");
});

test("validateSlides rejects an image slide without alt text", () => {
  assertAccepts([fixtures.image()], "image layout");
  assertRejects([omit(fixtures.image(), "alt")], /alt/i, "missing alt");
});

test("validateSlides rejects a code slide without code", () => {
  assertAccepts([fixtures.code()], "code layout");
  assertRejects([omit(fixtures.code(), "code")], /code/i, "missing code");
});

test("validateSlides rejects a slide without a title", () => {
  assertAccepts([fixtures.title()], "title slide with a title");
  assertRejects([omit(fixtures.title(), "title")], /title/i, "missing title");
});

test("every local image slide points at a file that exists on disk", () => {
  const imageSlides = slides.filter((slide) => slide.layout === "image");
  assert.ok(
    imageSlides.length > 0,
    "the deck must contain at least one image slide for this check to mean anything",
  );

  for (const slide of imageSlides) {
    assert.ok(
      typeof slide.src === "string" && slide.src.length > 0,
      `slide ${slide.id}: an image slide needs a non-empty src`,
    );
    if (/^https?:\/\//i.test(slide.src)) continue;

    const file = path.resolve(root, slide.src);
    assert.ok(
      fs.existsSync(file),
      `slide ${slide.id}: image file ${slide.src} does not exist at ${file}`,
    );
  }
});
