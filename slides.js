/**
 * The deck.
 *
 * This file is the only place the presentation text lives: replace the slides
 * below with your own. Every slide needs a unique `id`, a `title` and one of
 * the layouts `title`, `bullets`, `quote`, `image`, `code` or `qr`.
 * `validateSlides` in slides-core.js checks the shape, and `npm test` runs it
 * against this deck.
 */

export const slides = [
  {
    id: "welcome",
    layout: "title",
    title: "pres-final",
    subtitle: "Your presentation starts here",
  },
  {
    id: "how-this-deck-works",
    layout: "bullets",
    title: "How this deck works",
    bullets: [
      "Edit slides.js to write your own slides.",
      "Use the arrow keys or Space to move between slides.",
      "Press F for fullscreen.",
    ],
  },
  {
    id: "add-a-slide",
    layout: "code",
    title: "Add a slide",
    lang: "js",
    code: `{
  id: "my-slide",
  layout: "bullets",
  title: "My slide",
  bullets: ["First point", "Second point"],
}`,
  },
  {
    id: "quote",
    layout: "quote",
    title: "A quote slide",
    quote: "The best way to predict the future is to invent it.",
    attribution: "Alan Kay",
  },
  {
    id: "picture",
    layout: "image",
    title: "A picture slide",
    src: "assets/example.svg",
    alt: "Abstract artwork: overlapping circle outlines and a diagonal band over a blue gradient",
    caption: "Replace assets/example.svg with your own image.",
  },
  {
    id: "scan-to-view",
    layout: "qr",
    title: "Scan to view",
    note: "Point your phone camera at the code to open this deck.",
  },
];
