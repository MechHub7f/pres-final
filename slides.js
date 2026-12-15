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
      "What's a good life, anyway? contentment was a good option that I found",
  },
  {
    id: "what-i-investigated",
    layout: "bullets",
    title: "What I dug into, and why",
    bullets: [
      "I asked what a good life really is. Harverd studys say that a big part of it is connections.",
      "I found that people that value there connections end up being in a better place mentily compared to people that tried to live life alone",
    ],
  },
  {
    id: "my-thesis",
    layout: "bullets",
    title: "My thesis",
    bullets: [
      "Contentment isn't a yes or no. It's more of a scale.",
      "A content life has three parts: a reason to get up every day, an act you actually enjoy, and a symbolic home.",
      "For some people, that home is a house. For others, it's a person.",
    ],
  },
  {
    id: "rodney-photo-a",
    layout: "image",
    title: "When home is other people",
    src: "assets/IMG_4691.jpeg",
    alt: "Rodney Dow with his arm around my mom, standing between rows of apple trees dotted with red apples on a sunny day.",
    caption: "Rodney Dow at an apple orchard.",
  },
  {
    id: "how-i-researched",
    layout: "bullets",
    title: "How I found this out",
    bullets: [
      "I interviewed Rodney Dow myself (Dow, 2026).",
      "I leaned on the Harvard Study of Adult Development (Mineo).",
      "Julianne Holt-Lunstad said alot on how much close connections matter (Holt-Lunstad et al.).",
      "Cohen Stewart et al. looked at trout fishing and mental health, with support from the University of Otago in 2025 (Stewart et al.).",
      "Margaret Fuller on what actually makes a home (Fuller).",
    ],
  },
  {
    id: "a-reason-to-get-up",
    layout: "bullets",
    title: "A reason to get out of bed",
    bullets: [
      "Rodney always wanted a family. He met Deborah Bickford at 23, and they got married just a few years after that.",
      "They spend alot of time setting up there life for there faily",
      "Happy couples in their 80s feel less pain, both emotional and physical, than unhappy ones (Mineo).",
    ],
  },
  {
    id: "an-act-you-enjoy",
    layout: "bullets",
    title: "Something you actually enjoy",
    bullets: [
      "For Rodney, that act is fishing.",
      "You wait a long time for just one fish, and it makes you feel the work you put in.",
      "Anglers are 52% less likely to say they have thoughts of self-harm, and 46% less likely to have moderate-to-severe anxiety (Stewart et al.).",
    ],
  },
  {
    id: "rodney-photo-b",
    layout: "image",
    title: "Enjoyment, for real",
    src: "assets/FullSizeRender.jpeg",
    alt: "Two men holding tropical drinks outdoors beneath palm trees, one wearing a flat cap and a blue T-shirt, the other in a dark polo shirt and sunglasses.",
    caption: "Rodney Dow, taking a break in the sun.",
  },
  {
    id: "a-home-to-come-back-to",
    layout: "bullets",
    title: "Somewhere to come home to",
    bullets: [
      "\"A house is no home unless it contains food and fire for the mind as well as for the body\" (Fuller).",
      "For Rodney, that home is the family he always wanted.",
    ],
  },
  {
    id: "the-hard-choices",
    layout: "bullets",
    title: "Making the hard choices",
    bullets: [
      "\"Abuse\" means improper or excessive use (\"Abuse\").",
      "Jimmy Chin: \"If you're pushing the edge, eventually you find the edge\" (LaLonde).",
      "Rodney left a friend who turned to drugs. That friend later died.",
      "So he put a limit on his drinking and smoking.",
      "Robert Waldinger: \"Loneliness kills. It's as powerful as smoking or alcoholism\" (Mineo).",
    ],
  },
  {
    id: "leaving-work-at-work",
    layout: "bullets",
    title: "When work stays at work",
    bullets: [
      "Rodney has worked at the same Shaw's for 40 years, putting in 40 to 60 hour weeks since he was 16.",
      "Ask him if he likes the job and he'll say, \"It's a job\" (Dow, 2026).",
      "Rumination is replaying bad events over and over, and that keeps stress high.",
      "Chronic stress can actually change the brain (Fricchione, 2024).",
    ],
  },
  {
    id: "rodney-dow",
    layout: "image",
    title: "Rodney Dow",
    src: "assets/IMG_4688.jpeg",
    alt: "Rodney Dow wearing a dark New England Patriots hoodie and sunglasses, standing in an apple orchard with red apples on the trees and grass.",
    caption: "Rodney Dow. Photo by Christian Dow, 2026.",
  },
  {
    id: "what-the-results-mean",
    layout: "bullets",
    title: "So what does it all mean?",
    bullets: [
      "Long-term contentment is a stock that never stops paying.",
      "\"Money doesn't buy happiness\" is really a way of saying \"money doesn't grant contentment.\"",
      "Take small steps: find a good act, enjoy it, then go home and sleep.",
      "So, do you have a good life?",
    ],
  },
  {
    id: "scan-to-view",
    layout: "qr",
    title: "Scan to open",
    note: "Point your phone camera at the code to open this deck.",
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
  },
];
