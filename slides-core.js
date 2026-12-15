/**
 * Pure helpers for the pres-final deck: index maths, hash routing and deck
 * validation.
 *
 * Nothing here touches the DOM, so the same module runs in Node (for the
 * tests) and in the browser (for app.js). Keep it dependency free.
 */

/** Layouts a slide may use. Keep in sync with the renderers in app.js. */
export const LAYOUTS = [
  "title",
  "meditation",
  "bullets",
  "quote",
  "image",
  "code",
  "qr",
];

/** True for a string that has at least one non-space character. */
function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

/** True for a plain object slide (not null, not an array). */
function isSlideObject(slide) {
  return slide !== null && typeof slide === "object" && !Array.isArray(slide);
}

/** Turn a possibly broken deck size into a whole number of slides. */
function deckSize(total) {
  return Number.isFinite(total) ? Math.max(0, Math.floor(total)) : 0;
}

/**
 * Clamp an index into `0 .. total - 1`.
 *
 * @param {number} index Wanted slide index (0-based).
 * @param {number} total Number of slides in the deck.
 * @returns {number} A safe index; always 0 for an empty deck.
 */
export function clampIndex(index, total) {
  const size = deckSize(total);
  if (size <= 0) return 0;
  const value = Number.isFinite(index) ? Math.floor(index) : 0;
  if (value < 0) return 0;
  if (value > size - 1) return size - 1;
  return value;
}

/**
 * The index of the next slide, stopping on the last one.
 *
 * @param {number} index Current slide index (0-based).
 * @param {number} total Number of slides in the deck.
 * @returns {number} The next index, or 0 for an empty deck.
 */
export function nextIndex(index, total) {
  const size = deckSize(total);
  if (size <= 0) return 0;
  return clampIndex(clampIndex(index, size) + 1, size);
}

/**
 * The index of the previous slide, stopping on the first one.
 *
 * @param {number} index Current slide index (0-based).
 * @param {number} total Number of slides in the deck.
 * @returns {number} The previous index, or 0 for an empty deck.
 */
export function prevIndex(index, total) {
  const size = deckSize(total);
  if (size <= 0) return 0;
  return clampIndex(clampIndex(index, size) - 1, size);
}

/**
 * Read a 1-based location hash such as `#/3` as a 0-based slide index.
 *
 * Anything that is not `#/<positive integer>` opens the first slide, and an
 * index past the end clamps to the last slide.
 *
 * @param {string} hash The location hash, with or without the leading `#`.
 * @param {number} total Number of slides in the deck.
 * @returns {number} A safe slide index.
 */
export function parseHash(hash, total) {
  const size = deckSize(total);
  if (size <= 0) return 0;
  const match = /^#\/(\d+)$/.exec(String(hash ?? ""));
  if (!match) return 0;
  const number = Number.parseInt(match[1], 10);
  if (!Number.isFinite(number) || number < 1) return 0;
  return clampIndex(number - 1, size);
}

/**
 * Write a 0-based slide index as the 1-based hash used in the address bar.
 *
 * @param {number} index Slide index (0-based).
 * @returns {string} A hash such as `#/1` for the first slide.
 */
export function formatHash(index) {
  const value = Number.isFinite(index) ? Math.max(0, Math.floor(index)) : 0;
  return `#/${value + 1}`;
}

/**
 * Decide whether the deck should arm its one-time auto-advance.
 *
 * The rule is pure so `node --test` can check it without a DOM. Only the
 * meditation cover advances by itself, and only when the viewer has not asked
 * for reduced motion. Anything that is not a plain slide object, any other
 * layout, and a truthy `reduceMotion` all return false.
 *
 * @param {unknown} slide The slide about to be rendered (from slides.js).
 * @param {boolean} reduceMotion True when `prefers-reduced-motion: reduce` matches.
 * @returns {boolean} True when the auto-advance may arm.
 */
export function shouldAutoAdvance(slide, reduceMotion) {
  return isSlideObject(slide) && slide.layout === "meditation" && !reduceMotion;
}

/** Keys that move the deck forward, mapped to the action they trigger. */
const KEY_ACTIONS = new Map([
  ["ArrowRight", "next"],
  ["ArrowDown", "next"],
  ["Space", "next"],
  [" ", "next"],
  ["PageDown", "next"],
  ["n", "next"],
  ["N", "next"],
  ["ArrowLeft", "prev"],
  ["ArrowUp", "prev"],
  ["PageUp", "prev"],
  ["p", "prev"],
  ["P", "prev"],
  ["Home", "first"],
  ["End", "last"],
  ["f", "fullscreen"],
  ["F", "fullscreen"],
]);

/** Tags that own the Space key, so the deck must not steal it. */
const SPACE_OWNER_TAGS = new Set(["BUTTON", "A", "SUMMARY"]);

/** Tags that are form controls, where every deck shortcut is ignored. */
const FORM_TAGS = new Set(["INPUT", "TEXTAREA", "SELECT"]);

/**
 * Turn a keystroke into the navigation action the deck should run.
 *
 * The caller passes what it knows about the event target, so this stays pure
 * and testable in Node. A modifier key, a contenteditable target or a form
 * control means the browser keeps the key; Space on a button, link or summary
 * is left to that control so it activates instead of navigating.
 *
 * @param {string} key The `event.key` value.
 * @param {object} [options] What the event target looks like.
 * @param {string} [options.tagName] The target's tag name, any case.
 * @param {boolean} [options.isContentEditable] True for an editable target.
 * @param {boolean} [options.hasModifier] True when a modifier key is held.
 * @returns {string|null} One of `next`, `prev`, `first`, `last`, `fullscreen`
 *   or null when the key is not a deck shortcut.
 */
export function resolveKeyAction(key, options = {}) {
  const {
    tagName = "",
    isContentEditable = false,
    hasModifier = false,
  } = options ?? {};

  if (hasModifier || isContentEditable) return null;

  const tag = String(tagName).toUpperCase();
  if (FORM_TAGS.has(tag)) return null;

  const isSpace = key === " " || key === "Space";
  if (isSpace && SPACE_OWNER_TAGS.has(tag)) return null;

  return KEY_ACTIONS.get(key) ?? null;
}

/**
 * Check a deck against the slide contract.
 *
 * @param {unknown} slides The deck to check.
 * @returns {string[]} One message per problem; an empty array means valid.
 */
export function validateSlides(slides) {
  if (!Array.isArray(slides)) return ["slides must be an array"];
  if (slides.length === 0) return ["slides must contain at least one slide"];

  const errors = [];
  const seenIds = new Set();

  slides.forEach((slide, index) => {
    const position = `slide ${index + 1}`;

    if (!isSlideObject(slide)) {
      errors.push(`${position}: each slide must be an object`);
      return;
    }

    const where = isNonEmptyString(slide.id) ? `${position} (${slide.id})` : position;

    if (!isNonEmptyString(slide.id)) {
      errors.push(`${where}: id must be a non-empty string`);
    } else if (seenIds.has(slide.id)) {
      errors.push(`${where}: id must be unique, but "${slide.id}" is a duplicate`);
    } else {
      seenIds.add(slide.id);
    }

    if (!isNonEmptyString(slide.title)) {
      errors.push(`${where}: title must be a non-empty string`);
    }

    if (!LAYOUTS.includes(slide.layout)) {
      errors.push(`${where}: layout must be one of ${LAYOUTS.join(", ")}`);
      return;
    }

    switch (slide.layout) {
      case "bullets":
        if (!Array.isArray(slide.bullets) || slide.bullets.length === 0) {
          errors.push(`${where}: bullets must be a non-empty array of strings`);
        } else if (!slide.bullets.every(isNonEmptyString)) {
          errors.push(`${where}: every bullets entry must be a non-empty string`);
        }
        break;
      case "quote":
        if (!isNonEmptyString(slide.quote)) {
          errors.push(`${where}: quote must be a non-empty string`);
        }
        break;
      case "image":
        if (!isNonEmptyString(slide.src)) {
          errors.push(`${where}: image slides need a non-empty image src`);
        }
        if (!isNonEmptyString(slide.alt)) {
          errors.push(`${where}: image slides need non-empty alt text`);
        }
        break;
      case "code":
        if (!isNonEmptyString(slide.code)) {
          errors.push(`${where}: code must be a non-empty string`);
        }
        break;
      default:
        break;
    }
  });

  return errors;
}
