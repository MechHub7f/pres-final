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
    id: "contentment",
    layout: "title",
    title: "Contentment",
    subtitle:
      "What does it mean to have a good life? Just ask Rodney Dow, one of the most content men in New Hampshire.",
    transition: "zoom-cinematic",
  },
  {
    id: "what-i-investigated",
    layout: "bullets",
    title: "What I investigated, and why",
    bullets: [
      "I asked what it means to have a good life: is it the high thrills of life, or working toward a future?",
      "I picked Rodney Dow, one of the most content men in New Hampshire.",
      "He lives the answer.",
    ],
    transition: "stagger-up",
  },
  {
    id: "my-thesis",
    layout: "bullets",
    title: "My thesis",
    bullets: [
      "Contentment is a spectrum, not a yes or no.",
      "A content life has three parts: a reason to get up every day, an act you actually enjoy, and a symbolic home.",
      "That home is a house for some, and a person for others.",
    ],
    transition: "stagger-side",
  },
  {
    id: "rodney-photo-a",
    layout: "image",
    title: "A home in other people",
    src: "assets/IMG_4691.jpeg",
    alt: "Rodney Dow with his arm around a woman, standing between rows of apple trees dotted with red apples on a sunny day.",
    caption: "Rodney Dow at an apple orchard.",
    transition: "flip-3d",
  },
  {
    id: "how-i-researched",
    layout: "bullets",
    title: "How I researched",
    bullets: [
      "I interviewed Rodney Dow (Dow, 2026).",
      "I used the Harvard Study of Adult Development (Mineo).",
      "Julianne Holt-Lunstad on close connections (Holt-Lunstad et al.).",
      "Cohen Stewart et al. studied trout fishing and mental health, with support from the University of Otago in 2025 (Stewart et al.).",
      "Margaret Fuller on what a home is (Fuller).",
    ],
    transition: "stagger-up",
  },
  {
    id: "a-reason-to-get-up",
    layout: "bullets",
    title: "A reason to get up",
    bullets: [
      "Rodney always wanted a family; he met Deborah Bickford at 23, and they married later.",
      "They tried to adopt many times until it worked.",
      "Happy couples in their 80s feel less emotional and even physical pain than unhappy ones (Mineo).",
    ],
    transition: "glass-rise",
  },
  {
    id: "an-act-you-enjoy",
    layout: "bullets",
    title: "An act you enjoy",
    bullets: [
      "For Rodney, the act is fishing.",
      "The long wait for just one fish makes you feel the work you put in.",
      "Anglers are 52% less likely to report thoughts of self-harm and 46% less likely to have moderate-to-severe anxiety (Stewart et al.).",
    ],
    transition: "warp",
  },
  {
    id: "rodney-photo-b",
    layout: "image",
    title: "Enjoyment, in practice",
    src: "assets/FullSizeRender.jpeg",
    alt: "Two men holding tropical drinks outdoors beneath palm trees, one wearing a flat cap and a blue T-shirt, the other in a dark polo shirt and sunglasses.",
    caption: "Rodney Dow, taking a break in the sun.",
    transition: "flip-3d",
  },
  {
    id: "a-home-to-come-back-to",
    layout: "bullets",
    title: "A home to come back to",
    bullets: [
      "\"A house is no home unless it contains food and fire for the mind as well as for the body\" (Fuller).",
      "For Rodney, home is the family he always wanted.",
    ],
    transition: "stagger-side",
  },
  {
    id: "the-hard-choices",
    layout: "bullets",
    title: "The hard choices",
    bullets: [
      "\"Abuse\" means improper or excessive use (\"Abuse\").",
      "Jimmy Chin: \"If you're pushing the edge, eventually you find the edge\" (LaLonde).",
      "Rodney left a friend who turned to drugs, and that friend later died.",
      "He put a limit on his drinking and smoking.",
      "Robert Waldinger: \"Loneliness kills. It's as powerful as smoking or alcoholism\" (Mineo).",
    ],
    transition: "flip-3d",
  },
  {
    id: "leaving-work-at-work",
    layout: "bullets",
    title: "Leaving work at work",
    bullets: [
      "Rodney has worked at the same Shaw's for 40 years, 40 to 60 hour weeks since he was 16.",
      "Asked if he likes the job, he says: \"It's a job\" (Dow, 2026).",
      "Rumination means replaying bad events, and that keeps stress high.",
      "Chronic stress can change the brain (Fricchione, 2024).",
    ],
    transition: "glass-rise",
  },
  {
    id: "rodney-dow",
    layout: "image",
    title: "Rodney Dow",
    src: "assets/IMG_4688.jpeg",
    alt: "Rodney Dow wearing a dark New England Patriots hoodie and sunglasses, standing in an apple orchard with red apples on the trees and grass.",
    caption: "Rodney Dow. Photo by Christian Dow, 2026.",
    transition: "warp",
  },
  {
    id: "what-the-results-mean",
    layout: "bullets",
    title: "What the results mean",
    bullets: [
      "Long-term contentment is a stock that never stops paying.",
      "\"Money doesn't buy happiness\" really means \"money doesn't grant contentment.\"",
      "Make small steps: find a good act, enjoy it, then go home and sleep.",
      "So, do you have a good life?",
    ],
    transition: "zoom-cinematic",
  },
  {
    id: "scan-to-view",
    layout: "qr",
    title: "Scan to view",
    note: "Point your phone camera at the code to open this deck.",
    transition: "glass-rise",
  },
  {
    id: "works-cited",
    layout: "bullets",
    title: "Works Cited",
    bullets: [
      "\"Abuse.\" Merriam-Webster.com Dictionary, Merriam-Webster, https://www.merriam-webster.com/dictionary/abuse. Accessed 19 Nov. 2026.",
      "Dow, Rodney. Personal interview. 2026.",
      "Fricchione, Gregory, reviewer. \"Stress.\" Harvard Health Publishing, 13 Aug. 2024, https://www.harvardhealth.org/topics/stress.",
      "Fuller, Margaret. Woman in the Nineteenth Century. 1845.",
      "Holt-Lunstad, Julianne, Timothy B. Smith, and J. Bradley Layton. \"Social Relationships and Mortality Risk: A Meta-analytic Review.\" PLOS Medicine, vol. 7, no. 7, 27 July 2010, article e1000316, https://doi.org/10.1371/journal.pmed.1000316.",
      "LaLonde, Julianne. \"Quotes and Leadership Lessons from Free Solo.\" JMLalonde.com, https://jmlalonde.com/quotes-and-leadership-lessons-from-free-solo/. Accessed 19 Nov. 2026.",
      "Mineo, Liz. \"Over Nearly 80 Years, Harvard Study Has Been Showing How to Live a Healthy and Happy Life.\" Harvard Gazette, 11 Apr. 2017, https://news.harvard.edu/gazette/story/2017/04/over-nearly-80-years-harvard-study-has-been-showing-how-to-live-a-healthy-and-happy-life/.",
      "Stewart, Cohen, et al. \"Recreational Trout Fishing and Mental Health and Well-Being in Aotearoa New Zealand: A Cross-Sectional Study.\" Leisure Sciences, 19 June 2025, https://doi.org/10.1080/01490400.2025.2520511.",
    ],
    transition: "stagger-up",
  },
];
