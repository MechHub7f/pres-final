/**
 * pres-final slide deck.
 *
 * Renders the deck from slides.js, keeps the address bar hash in sync and
 * handles keyboard, touch and button navigation. Slide text is only ever set
 * with textContent, so a slide cannot inject markup.
 */

import { slides } from "./slides.js";
import {
  clampIndex,
  nextIndex,
  prevIndex,
  parseHash,
  formatHash,
  resolveKeyAction,
  validateSlides,
} from "./slides-core.js";

const root = document.getElementById("slide-root");
const printRoot = document.getElementById("print-root");
const counter = document.getElementById("slide-counter");
const progress = document.getElementById("progress");
const progressBar = document.getElementById("progress-bar");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const fullscreenButton = document.getElementById("fullscreen");
const skipLink = document.querySelector(".skip-link");
const fx = document.getElementById("fx");
const fxArrow = fx ? fx.querySelector(".fx__arrow") : null;

const SWIPE_THRESHOLD = 50;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/** Cross-slide morphing is possible only in a capable browser without a
 * reduced-motion request. */
const canMorph = () =>
  typeof document.startViewTransition === "function" && !reduceMotion.matches;

let index = parseHash(window.location.hash, slides.length);
let started = false;
let siteUrlPromise = null;
let fxAnimation = null;

/* Decorative arrow that swoops across the deck after each slide change.
   3D-ish cursor-arrow on a cyan-to-violet gradient, resolved in one 760ms
   sweep. The keyframes carry their own opacity, so nothing is left on screen
   when the animation ends (`fill: "none"`). */
const ARROW_KEYFRAMES = [
  {
    transform:
      "translate3d(-70vw, 45vh, 0) rotate(-48deg) rotateX(14deg) scale(0.45)",
    opacity: 0,
    offset: 0,
  },
  {
    transform:
      "translate3d(-30vw, 18vh, 0) rotate(-18deg) rotateX(10deg) scale(0.85)",
    opacity: 0.85,
    offset: 0.28,
  },
  {
    transform: "translate3d(4vw, -2vh, 0) rotate(8deg) rotateX(6deg) scale(1.35)",
    opacity: 0.95,
    offset: 0.55,
  },
  {
    transform:
      "translate3d(38vw, -22vh, 0) rotate(34deg) rotateX(2deg) scale(1.05)",
    opacity: 0.7,
    offset: 0.78,
  },
  {
    transform: "translate3d(75vw, -55vh, 0) rotate(64deg) scale(0.6)",
    opacity: 0,
    offset: 1,
  },
];

/** Run the arrow sweep, cancelling any sweep still in flight. */
function playArrowFx() {
  if (!fxArrow || reduceMotion.matches) return;
  if (fxAnimation) fxAnimation.cancel();
  fxAnimation = fxArrow.animate(ARROW_KEYFRAMES, {
    duration: 760,
    easing: "cubic-bezier(0.2, 0.75, 0.2, 1)",
    fill: "none",
  });
}

/* ------------------------------------------------------------------ */
/* Small DOM helpers                                                   */
/* ------------------------------------------------------------------ */

/**
 * Create an element with a class and, optionally, text.
 *
 * @param {string} tag Element name.
 * @param {string} [className] Class to add.
 * @param {string} [text] Text content.
 * @returns {HTMLElement} The new element.
 */
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (typeof text === "string") node.textContent = text;
  return node;
}

/**
 * A slide heading. Every slide heading is an h2 under the deck's stable h1.
 *
 * @param {string} text Heading text.
 * @param {number} [level] Heading level.
 * @returns {HTMLElement} The heading element.
 */
function heading(text, level = 2) {
  return element(`h${level}`, "slide__title", text);
}

/**
 * A slide heading whose words can animate in one after another. The full
 * string stays available to assistive tech through a visually hidden span;
 * the per-word spans are hidden from it so it is not read word by word.
 *
 * @param {string} text Heading text.
 * @param {number} [level] Heading level.
 * @returns {HTMLElement} The heading element.
 */
function staggeredHeading(text, level = 2) {
  const title = element(`h${level}`, "slide__title");
  title.append(element("span", "visually-hidden", text));

  const words = element("span", "slide__title-words");
  words.setAttribute("aria-hidden", "true");
  const parts = String(text).split(" ");
  parts.forEach((part, i) => {
    if (i > 0) words.append(" ");
    const word = element("span", "word", part);
    word.style.setProperty("--i", String(i));
    words.append(word);
  });
  title.append(words);
  return title;
}

/* ------------------------------------------------------------------ */
/* Site config (only the qr layout needs it)                           */
/* ------------------------------------------------------------------ */

/**
 * Read the site url once and cache the promise, so every qr render shares one
 * request. A missing or broken config resolves to null instead of throwing.
 *
 * @returns {Promise<string|null>} The configured url, or null.
 */
function loadSiteUrl() {
  if (!siteUrlPromise) {
    siteUrlPromise = fetch("./site.config.json")
      .then((response) => (response.ok ? response.json() : null))
      .then((config) =>
        config && typeof config.url === "string" && config.url.length > 0
          ? config.url
          : null,
      )
      .catch(() => null);
  }
  return siteUrlPromise;
}

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

/**
 * Pick the heading that matches a slide's entrance: words stagger in for the
 * stagger transitions, and every other layout keeps the plain heading.
 *
 * @param {object} slide A slide from slides.js.
 * @returns {HTMLElement} The heading element.
 */
function slideHeading(slide) {
  if (slide.transition === "stagger-up" || slide.transition === "stagger-side") {
    return staggeredHeading(slide.title);
  }
  return heading(slide.title);
}

/**
 * Build the body of one slide.
 *
 * @param {object} slide A slide from slides.js.
 * @returns {DocumentFragment} The rendered slide body.
 */
function buildSlide(slide) {
  const fragment = document.createDocumentFragment();

  switch (slide.layout) {
    case "title": {
      fragment.append(slideHeading(slide));
      if (slide.subtitle) {
        fragment.append(element("p", "slide__subtitle", slide.subtitle));
      }
      break;
    }

    case "bullets": {
      fragment.append(slideHeading(slide));
      const list = element("ul", "slide__bullets");
      for (const item of slide.bullets ?? []) {
        list.append(element("li", "slide__bullet", item));
      }
      fragment.append(list);
      break;
    }

    case "quote": {
      fragment.append(element("h2", "slide__eyebrow", slide.title));
      const quote = element("blockquote", "slide__quote");
      quote.append(element("p", "slide__quote-text", slide.quote ?? ""));
      const cite = slide.attribution || slide.cite;
      if (cite) {
        quote.append(element("footer", "slide__cite", `— ${cite}`));
      }
      fragment.append(quote);
      break;
    }

    case "image": {
      fragment.append(heading(slide.title));
      const figure = element("figure", "slide__figure");
      if (slide.src) {
        const image = element("img", "slide__image");
        image.src = slide.src;
        image.alt = slide.alt ?? "";
        image.decoding = "async";
        const frame = element("div", "slide__image-frame");
        frame.append(image);
        figure.append(frame);
      }
      if (slide.caption) {
        figure.append(element("figcaption", "slide__caption", slide.caption));
      }
      fragment.append(figure);
      break;
    }

    case "code": {
      fragment.append(heading(slide.title));
      const pre = element("pre", "slide__code");
      const code = element("code", "slide__code-text", slide.code ?? "");
      if (slide.lang) code.dataset.lang = slide.lang;
      pre.append(code);
      fragment.append(pre);
      break;
    }

    case "qr": {
      fragment.append(heading(slide.title));
      const wrap = element("div", "slide__qr");
      const image = element("img", "slide__qr-image");
      image.src = "qr.svg";
      image.alt = "QR code linking to this presentation";
      image.width = 220;
      image.height = 220;
      wrap.append(image);

      const link = element("a", "slide__qr-link", "Loading the site address…");
      wrap.append(link);

      if (slide.note) {
        wrap.append(element("p", "slide__note", slide.note));
      }
      fragment.append(wrap);

      loadSiteUrl().then((url) => {
        if (!link.isConnected) return;
        if (url) {
          link.href = url;
          link.textContent = url;
        } else {
          link.textContent = "The site address could not be loaded.";
        }
      });
      break;
    }

    default: {
      fragment.append(heading(slide.title ?? "Untitled slide"));
      break;
    }
  }

  return fragment;
}

/** Paint the current slide and every piece of chrome around it. */
function render() {
  const slide = slides[index];
  if (!slide || !root) return;

  root.replaceChildren(buildSlide(slide));
  root.dataset.layout = slide.layout;
  root.dataset.id = slide.id;
  if (slide.transition) root.dataset.transition = slide.transition;
  else delete root.dataset.transition;

  const total = slides.length;
  const percent = total > 0 ? Math.round(((index + 1) / total) * 100) : 0;

  if (counter) counter.textContent = `${index + 1} / ${total}`;
  if (progress) progress.setAttribute("aria-valuenow", String(percent));
  if (progressBar) progressBar.style.width = `${percent}%`;
  if (prevButton) prevButton.disabled = index === 0;
  if (nextButton) nextButton.disabled = index === total - 1;

  document.title =
    slide.title === "pres-final" ? "pres-final" : `${slide.title} · pres-final`;
}

/** Render every slide once for the print stylesheet. */
function renderPrintDeck() {
  if (!printRoot) return;
  const pages = slides.map((slide) => {
    const page = element("section", "print-slide");
    page.append(buildSlide(slide));
    return page;
  });
  printRoot.replaceChildren(...pages);
}

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

/**
 * Show a slide and write its hash into the address bar.
 *
 * @param {number} target Wanted slide index; clamped to the deck.
 */
function goTo(target) {
  const next = clampIndex(target, slides.length);
  const changed = next !== index;
  const apply = () => {
    index = next;
    render();
  };

  if (started && canMorph() && changed) {
    let transition = null;
    try {
      transition = document.startViewTransition(apply);
    } catch {
      apply();
    }
    if (transition) {
      transition.finished.then(playArrowFx).catch(() => {});
    }
  } else {
    apply();
    if (started && changed && !reduceMotion.matches) {
      playArrowFx();
    }
  }

  const hash = formatHash(next);
  if (window.location.hash !== hash) {
    history.replaceState(null, "", hash);
  }
}

/** Advance one slide. */
function goNext() {
  goTo(nextIndex(index, slides.length));
}

/** Step back one slide. */
function goPrev() {
  goTo(prevIndex(index, slides.length));
}

/** Enter or leave fullscreen, ignoring browsers that refuse. */
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    const target = document.documentElement;
    if (typeof target.requestFullscreen === "function") {
      target.requestFullscreen().catch(() => {});
    }
  } else if (typeof document.exitFullscreen === "function") {
    document.exitFullscreen().catch(() => {});
  }
}

/** Keep the fullscreen button honest about the current state. */
function syncFullscreenButton() {
  if (!fullscreenButton) return;
  const active = Boolean(document.fullscreenElement);
  fullscreenButton.setAttribute("aria-pressed", String(active));
  fullscreenButton.setAttribute(
    "aria-label",
    active ? "Leave fullscreen" : "Toggle fullscreen",
  );
}

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

/**
 * Describe the event target for `resolveKeyAction`, so the pure helper can
 * decide whether the key belongs to the deck or to a focused control.
 *
 * @param {EventTarget|null} target The keydown target.
 * @returns {{tagName: string, isContentEditable: boolean}} Target facts.
 */
function describeTarget(target) {
  if (!(target instanceof HTMLElement)) {
    return { tagName: "", isContentEditable: false };
  }
  return { tagName: target.tagName, isContentEditable: target.isContentEditable };
}

function onKeydown(event) {
  if (event.defaultPrevented) return;

  const action = resolveKeyAction(event.key, {
    ...describeTarget(event.target),
    hasModifier: event.ctrlKey || event.metaKey || event.altKey,
  });
  if (!action) return;

  event.preventDefault();

  switch (action) {
    case "next":
      goNext();
      break;
    case "prev":
      goPrev();
      break;
    case "first":
      goTo(0);
      break;
    case "last":
      goTo(slides.length - 1);
      break;
    case "fullscreen":
      toggleFullscreen();
      break;
    default:
      break;
  }
}

/**
 * Move focus to the slide without letting the hash change, because a hash
 * change would re-route the deck back to the first slide.
 *
 * @param {MouseEvent} event The skip link click.
 */
function onSkipLinkClick(event) {
  if (!root) return;
  event.preventDefault();
  root.focus();
}

let touchStart = null;

function onTouchStart(event) {
  const touch = event.changedTouches?.[0];
  if (!touch) return;
  touchStart = { x: touch.clientX, y: touch.clientY };
}

function onTouchEnd(event) {
  const touch = event.changedTouches?.[0];
  if (!touch || !touchStart) return;
  const dx = touch.clientX - touchStart.x;
  const dy = touch.clientY - touchStart.y;
  touchStart = null;

  if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return;
  if (dx < 0) goNext();
  else goPrev();
}

function onHashChange() {
  index = parseHash(window.location.hash, slides.length);
  render();
}

/* ------------------------------------------------------------------ */
/* Start-up                                                            */
/* ------------------------------------------------------------------ */

const problems = validateSlides(slides);
if (problems.length > 0) {
  console.warn("pres-final: the deck has problems:\n- " + problems.join("\n- "));
}

if (prevButton) prevButton.addEventListener("click", goPrev);
if (nextButton) nextButton.addEventListener("click", goNext);
if (fullscreenButton) fullscreenButton.addEventListener("click", toggleFullscreen);
if (skipLink) skipLink.addEventListener("click", onSkipLinkClick);

document.addEventListener("keydown", onKeydown);
document.addEventListener("fullscreenchange", syncFullscreenButton);
window.addEventListener("hashchange", onHashChange);
window.addEventListener("touchstart", onTouchStart, { passive: true });
window.addEventListener("touchend", onTouchEnd, { passive: true });

renderPrintDeck();
goTo(index);
started = true;
