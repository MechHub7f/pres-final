import test from "node:test";
import assert from "node:assert/strict";

import {
  clampIndex,
  nextIndex,
  prevIndex,
  parseHash,
  formatHash,
} from "../slides-core.js";

// Deck size used by the tables below. Every expected value is written by hand
// from the contract, never computed with the function under test.
const TOTAL = 5;

test("clampIndex keeps an index inside the deck bounds", () => {
  const cases = [
    { label: "negative index clamps to 0", index: -1, total: TOTAL, expected: 0 },
    {
      label: "index past the end clamps to total-1",
      index: 99,
      total: TOTAL,
      expected: TOTAL - 1,
    },
    { label: "valid index is unchanged", index: 2, total: TOTAL, expected: 2 },
    { label: "empty deck clamps to 0", index: 3, total: 0, expected: 0 },
  ];

  for (const c of cases) {
    assert.equal(
      clampIndex(c.index, c.total),
      c.expected,
      `clampIndex(${c.index}, ${c.total}): ${c.label}`,
    );
  }
});

test("nextIndex advances one slide and stops on the last one", () => {
  const cases = [
    { label: "first slide advances to 1", index: 0, total: TOTAL, expected: 1 },
    {
      label: "last slide stays on the last slide",
      index: TOTAL - 1,
      total: TOTAL,
      expected: TOTAL - 1,
    },
    { label: "empty deck stays at 0", index: 0, total: 0, expected: 0 },
  ];

  for (const c of cases) {
    assert.equal(
      nextIndex(c.index, c.total),
      c.expected,
      `nextIndex(${c.index}, ${c.total}): ${c.label}`,
    );
  }
});

test("prevIndex steps back one slide and stops on the first one", () => {
  const cases = [
    { label: "second slide steps back to 0", index: 1, total: TOTAL, expected: 0 },
    { label: "first slide stays on the first slide", index: 0, total: TOTAL, expected: 0 },
    { label: "empty deck stays at 0", index: 0, total: 0, expected: 0 },
  ];

  for (const c of cases) {
    assert.equal(
      prevIndex(c.index, c.total),
      c.expected,
      `prevIndex(${c.index}, ${c.total}): ${c.label}`,
    );
  }
});

test("parseHash turns a 1-based hash into a 0-based index", () => {
  const cases = [
    { label: "empty hash opens the first slide", hash: "", total: TOTAL, expected: 0 },
    { label: "#/1 opens the first slide", hash: "#/1", total: TOTAL, expected: 0 },
    { label: "#/3 opens index 2", hash: "#/3", total: TOTAL, expected: 2 },
    {
      label: "hash past the end clamps to total-1",
      hash: "#/99",
      total: TOTAL,
      expected: TOTAL - 1,
    },
    { label: "non-numeric hash falls back to 0", hash: "#/abc", total: TOTAL, expected: 0 },
    { label: "bare #/ falls back to 0", hash: "#/", total: TOTAL, expected: 0 },
    { label: "#/0 is below the first slide and clamps to 0", hash: "#/0", total: TOTAL, expected: 0 },
  ];

  for (const c of cases) {
    assert.equal(
      parseHash(c.hash, c.total),
      c.expected,
      `parseHash(${JSON.stringify(c.hash)}, ${c.total}): ${c.label}`,
    );
  }
});

test("formatHash writes the 1-based hash for an index", () => {
  assert.equal(formatHash(0), "#/1", "formatHash(0) must be the first slide hash");
  assert.equal(formatHash(2), "#/3", "formatHash(2) must be the third slide hash");
});

test("formatHash and parseHash round-trip for every slide of the deck", () => {
  for (let index = 0; index < TOTAL; index += 1) {
    assert.equal(
      parseHash(formatHash(index), TOTAL),
      index,
      `round trip broke at index ${index}`,
    );
  }
});
