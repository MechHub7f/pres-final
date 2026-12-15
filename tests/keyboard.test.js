import test from "node:test";
import assert from "node:assert/strict";

import * as core from "../slides-core.js";

/**
 * The resolver is read off the module namespace instead of a named import on
 * purpose. A named import of a missing export fails while the module graph
 * links, so the whole file becomes one opaque "import error" and hides which
 * behaviour is broken. Reading it here lets every test below fail on its own,
 * with a message that names the missing contract.
 */
const resolveKeyAction = core.resolveKeyAction;

/**
 * Call the resolver, first proving it is exported.
 *
 * @param {string} key The `event.key` value to resolve.
 * @param {object} [options] The target description.
 * @returns {string|null} The action the deck should run.
 */
function resolve(key, options) {
  assert.equal(
    typeof resolveKeyAction,
    "function",
    "slides-core.js must export resolveKeyAction(key, options)",
  );
  return resolveKeyAction(key, options);
}

/** Keys that should move the deck forward. */
const NEXT_KEYS = ["ArrowRight", "ArrowDown", "Space", "PageDown", "n", "N"];

/** Keys that should move the deck backward. */
const PREV_KEYS = ["ArrowLeft", "ArrowUp", "PageUp", "p", "P"];

/** Every key the deck handles, both spellings of Space included. */
const ALL_KEYS = [...NEXT_KEYS, ...PREV_KEYS, "Home", "End", "f", "F", " ", "Space"];

/* ------------------------------------------------------------------ */
/* Plain key mapping                                                   */
/* ------------------------------------------------------------------ */

test("every next key resolves to next", () => {
  for (const key of NEXT_KEYS) {
    assert.equal(
      resolve(key),
      "next",
      `resolveKeyAction(${JSON.stringify(key)}) with no options should be "next"`,
    );
    assert.equal(
      resolve(key, {}),
      "next",
      `resolveKeyAction(${JSON.stringify(key)}, {}) should be "next"`,
    );
  }
});

test("every prev key resolves to prev", () => {
  for (const key of PREV_KEYS) {
    assert.equal(
      resolve(key),
      "prev",
      `resolveKeyAction(${JSON.stringify(key)}) with no options should be "prev"`,
    );
    assert.equal(
      resolve(key, {}),
      "prev",
      `resolveKeyAction(${JSON.stringify(key)}, {}) should be "prev"`,
    );
  }
});

test("Home jumps to the first slide", () => {
  assert.equal(resolve("Home"), "first", 'Home should resolve to "first"');
});

test("End jumps to the last slide", () => {
  assert.equal(resolve("End"), "last", 'End should resolve to "last"');
});

test("f and F toggle fullscreen", () => {
  for (const key of ["f", "F"]) {
    assert.equal(
      resolve(key),
      "fullscreen",
      `resolveKeyAction(${JSON.stringify(key)}) should be "fullscreen"`,
    );
  }
});

/* ------------------------------------------------------------------ */
/* Space on a focused control (the reported bug)                       */
/* ------------------------------------------------------------------ */

test("Space on the page body advances the slide", () => {
  for (const key of [" ", "Space"]) {
    assert.equal(
      resolve(key, { tagName: "BODY" }),
      "next",
      `Space on BODY should advance the slide, so the deny case below is real`,
    );
  }
  assert.equal(
    resolve(" "),
    "next",
    "Space with no target information should advance the slide",
  );
});

test("Space on a button, a link or a summary does not advance the slide", () => {
  for (const tagName of ["BUTTON", "A", "SUMMARY"]) {
    for (const key of [" ", "Space"]) {
      assert.equal(
        resolve(key, { tagName }),
        null,
        `Space on ${tagName} must be left to the control, so it activates instead of navigating`,
      );
    }
  }
});

test("ArrowRight on a button still advances the slide", () => {
  assert.equal(
    resolve("ArrowRight", { tagName: "BUTTON" }),
    "next",
    "only Space is reserved for the control; arrow keys must still navigate",
  );
});

/* ------------------------------------------------------------------ */
/* Form controls and editable targets                                  */
/* ------------------------------------------------------------------ */

test("form controls ignore every deck shortcut", () => {
  for (const tagName of ["INPUT", "TEXTAREA", "SELECT"]) {
    for (const key of ALL_KEYS) {
      assert.equal(
        resolve(key, { tagName }),
        null,
        `${JSON.stringify(key)} inside ${tagName} must not drive the deck`,
      );
    }
  }
});

test("ArrowRight outside a form control still advances the slide", () => {
  for (const tagName of ["", "BODY", "DIV", "MAIN"]) {
    assert.equal(
      resolve("ArrowRight", { tagName }),
      "next",
      `ArrowRight on ${tagName || "an empty tagName"} should still advance`,
    );
  }
});

test("a contenteditable target ignores every deck shortcut", () => {
  for (const key of ALL_KEYS) {
    assert.equal(
      resolve(key, { isContentEditable: true }),
      null,
      `${JSON.stringify(key)} in a contenteditable target must not drive the deck`,
    );
  }
});

test("the same keys act when the target is not editable", () => {
  for (const key of ALL_KEYS) {
    assert.notEqual(
      resolve(key, { isContentEditable: false }),
      null,
      `${JSON.stringify(key)} with isContentEditable false should still act`,
    );
  }
});

test("a held modifier swallows every deck shortcut", () => {
  for (const key of ALL_KEYS) {
    assert.equal(
      resolve(key, { hasModifier: true }),
      null,
      `${JSON.stringify(key)} with a modifier must be left to the browser`,
    );
  }
});

test("the same keys act when no modifier is held", () => {
  for (const key of ALL_KEYS) {
    assert.notEqual(
      resolve(key, { hasModifier: false }),
      null,
      `${JSON.stringify(key)} with hasModifier false should still act`,
    );
  }
});

test("a modifier or an editable target wins over the key mapping", () => {
  assert.equal(
    resolve("ArrowRight", { hasModifier: true, tagName: "BODY" }),
    null,
    "a modifier must beat a plain ArrowRight on the body",
  );
  assert.equal(
    resolve("ArrowRight", { isContentEditable: true, tagName: "BODY" }),
    null,
    "contenteditable must beat a plain ArrowRight on the body",
  );
});

/* ------------------------------------------------------------------ */
/* Unknown input and the Space alias                                   */
/* ------------------------------------------------------------------ */

test("unknown keys resolve to null", () => {
  for (const key of ["q", "Enter", "Escape", "Tab", "0", "arrowright", ""]) {
    assert.equal(
      resolve(key),
      null,
      `resolveKeyAction(${JSON.stringify(key)}) should be null`,
    );
  }
});

test('the "Space" string is an alias for " "', () => {
  assert.equal(resolve(" "), "next", '" " should advance the slide');
  assert.equal(resolve("Space"), "next", '"Space" should advance the slide');
  assert.equal(
    resolve("Space", { tagName: "BUTTON" }),
    null,
    '"Space" on a button must be left to the button, like " "',
  );
  assert.equal(
    resolve(" ", { tagName: "BUTTON" }),
    null,
    '" " on a button must be left to the button',
  );
});

test("resolveKeyAction only returns a documented action or null", () => {
  const allowed = new Set(["next", "prev", "first", "last", "fullscreen", null]);
  for (const key of [...ALL_KEYS, "q", "Enter"]) {
    const action = resolve(key);
    assert.ok(
      allowed.has(action),
      `resolveKeyAction(${JSON.stringify(key)}) returned ${JSON.stringify(action)}, which is not in the contract`,
    );
  }
});
