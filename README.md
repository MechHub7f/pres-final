# pres-final

A static slide deck you can host anywhere: plain HTML, CSS and JavaScript, no
build step, no dependencies. Edit one file to add your slides. The slides that
ship with the repo are placeholders; replace their text with your own.

## Quick start

```sh
npm start                 # runs python3 -m http.server 8000
```

No npm? Run `python3 -m http.server 8000` and open <http://localhost:8000>.

Use a local server rather than opening `index.html` directly: the QR slide
fetches `site.config.json`, and browsers block that request on `file://` pages.

## Add a slide

Open `slides.js` and add one object to the `slides` array. That file is the
only place the presentation text lives.

```js
{
  id: "results",
  layout: "bullets",
  title: "What we found",
  bullets: [
    "The first finding, in one sentence.",
    "The second finding.",
    "The third finding.",
  ],
},
```

Every slide needs a unique `id`, a `layout` and a `title`. The rest depends on
the layout:

| Field         | Layouts          | Required | Notes                                                        |
| ------------- | ---------------- | -------- | ------------------------------------------------------------ |
| `id`          | all              | yes      | Unique, non-empty string. Used in error messages.            |
| `layout`      | all              | yes      | One of `title`, `meditation`, `bullets`, `quote`, `image`, `code`, `qr`. |
| `title`       | all              | yes      | Non-empty string. An `h2` under the hidden `h1`.             |
| `subtitle`    | `title`, `meditation` | no  | String shown under the title.                                |
| `bullets`     | `bullets`        | yes      | Non-empty array of non-empty strings.                        |
| `quote`       | `quote`          | yes      | Non-empty string.                                            |
| `attribution` | `quote`          | no       | String shown after the quote as `— Name`.                    |
| `src`         | `image`          | yes      | Path to the image, e.g. `assets/example.svg`.                |
| `alt`         | `image`          | yes      | Non-empty alt text. The deck will not validate without it.   |
| `caption`     | `image`          | no       | String shown under the image.                                |
| `code`        | `code`           | yes      | Non-empty string, rendered as-is in a `<pre><code>` block.   |
| `lang`        | `code`           | no       | String stored on the code element as `data-lang`.            |
| `note`        | `qr`             | no       | String shown under the QR code.                              |

On quote slides, `cite` is accepted as an alias for `attribution`.

The `meditation` layout needs a `title` and accepts an optional `subtitle`; it
has no other fields. It renders a small header above a decorative inline-SVG
figure and a "Skip intro" button. The cover is the only slide that advances by
itself, once, after the figure's hands part.

The `qr` layout has no URL field: it shows `qr.svg`, and the link under it comes
from `site.config.json` (see [QR code](#qr-code)).

`npm test` validates the deck. If a field is missing or the wrong type, the
test fails and names the slide and the field, for example
`slide 3 (results): bullets must be a non-empty array of strings`. The browser
also logs the same problems to the console when the deck is broken.

## Keyboard and touch

| Key                                        | Action                    |
| ------------------------------------------ | ------------------------- |
| `→`, `↓`, `Space`, `PageDown`, `n`         | Next slide                |
| `←`, `↑`, `PageUp`, `p`                    | Previous slide            |
| `Home`                                     | First slide               |
| `End`                                      | Last slide                |
| `f`                                        | Toggle fullscreen         |

When a button or summary has focus, `Space` activates that control instead of
changing slides; a focused link uses `Enter`.

On the meditation cover, the "Skip intro" button advances to slide 2 and
cancels the pending automatic advance.

On a touch screen, swipe left for the next slide and right for the previous
one.

The address bar tracks the slide as a 1-based hash, so `#/3` is the third
slide. You can link straight to a slide, and reloading keeps your place. An
unknown or out-of-range hash opens the first slide or the last one.

## Tests

```sh
npm test
```

This runs 52 tests with the built-in `node:test` runner, so there is nothing to
install. You need a recent Node.js; the Pages workflow uses Node 22.

- **Deck validation** — the shipped deck is valid, and the validator rejects
  duplicate ids, unknown layouts, empty bullet lists and missing required
  fields.
- **Navigation and hash maths** — index clamping, next/previous at the deck
  ends, and `#/3` hashes in both directions.
- **Keyboard resolution** — `Space` on a focused button or summary activates
  that control instead of advancing, and a focused link uses `Enter`; arrows,
  `PageUp`/`PageDown`, `n`/`p`, `Home`/`End` and `f` resolve through
  `resolveKeyAction`; form controls and contenteditable targets are ignored.
- **File references** — local `image` slides point at files that exist,
  `index.html` loads `styles.css` and the module, and the config URL is `https`
  with a trailing slash.
- **QR and workflow** — `qr.svg` contains the configured URL, the workflow runs
  `npm test` and deploys, and `package.json` runs the suite with `node --test`.

The tests can fail on purpose: break something, watch the test go red, fix it,
watch it go green. Output written to `tests/evidence/` is gitignored.

## Deploy to GitHub Pages

1. Create a GitHub repository named `pres-final` and push your `main` branch.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.

The workflow in `.github/workflows/pages.yml` runs on every push to `main`: it
runs `npm test` first and only deploys when the tests pass. It stages
`index.html`, `styles.css`, `app.js`, `slides.js`, `slides-core.js`,
`site.config.json`, `qr.svg`, `favicon.svg` and the `assets/` folder, so new
images belong in `assets/`. Your deck will be at:

```
https://<username>.github.io/pres-final/
```

## QR code

The last slide shows `qr.svg` so people can scan it and open the deck on their
phone. `site.config.json` currently points at
<https://mechhub7f.github.io/pres-final/>, and `qr.svg` is generated for that
URL.

If the repository is renamed, moved to another account, or given a custom
domain, regenerate the code:

1. Update `url` in `site.config.json`, keeping the `https` scheme and the
   trailing slash (the tests check both). The current value is:

   ```json
   {
     "url": "https://mechhub7f.github.io/pres-final/"
   }
   ```

   Change it to the new address.

2. Run `python3 scripts/make_qr.py`. It prints the URL it encoded and writes
   `qr.svg`. If the `qrcode` package is missing it prints the install command
   and exits with status 1:

   ```sh
   python3 -m pip install --user "qrcode[pil]"
   ```

3. Commit the new `qr.svg`.

Tests check that `qr.svg` contains the URL from `site.config.json` and that its
SVG path draws QR module data, but they do not decode the payload, so scan the
QR once after regenerating it.

## Print to PDF

Use your browser's print dialog (`Ctrl+P` or `Cmd+P`) and choose "Save as PDF":
the print stylesheet hides the controls and prints one slide per page, in deck
order, on a white background.

## Project structure

| Path                          | What it is                                            |
| ----------------------------- | ----------------------------------------------------- |
| `index.html`                  | The page: slide root, progress bar, controls.         |
| `favicon.svg`                 | The browser tab icon.                                 |
| `styles.css`                  | All styling, including responsive and print rules.    |
| `app.js`                      | Renders the deck, handles keys, touch and the hash.   |
| `slides.js`                   | Your slides. This is the file you edit.               |
| `slides-core.js`              | Pure helpers: index maths, hash parsing, validation.  |
| `site.config.json`            | The public URL of the deck, used by the QR slide.     |
| `qr.svg`                      | The QR code image shown on the last slide.            |
| `assets/`                     | Images used by slides.                                |
| `scripts/make_qr.py`          | Regenerates `qr.svg` from `site.config.json`.         |
| `tests/`                      | The test suite, run with `npm test`.                  |
| `.github/workflows/pages.yml` | Tests on push, then deploys to GitHub Pages.          |
| `package.json`                | Two scripts: `start` and `test`. No dependencies.     |

## Accessibility

- Every control is a real button with an accessible label, and the "Skip to the
  slide" link moves focus to the slide region for keyboard users.
- Every slide uses an `h2` heading (the quote slide included) under one stable,
  visually hidden `h1` (`pres-final`), so the page keeps a single top-level
  heading.
- The slide region is an `aria-live` area, so a screen reader announces the new
  slide, and the progress bar reports its value to assistive technology.
- Arrow keys, `Space`, `PageUp`/`PageDown`, `Home`/`End` and `f` work without a
  mouse, and keystrokes inside a form field are left alone.
- `prefers-reduced-motion` turns off animations and transitions.
- Image slides require alt text, and the QR image has its own alt text.
- The print stylesheet drops the dark background and the controls, so a printed
  or PDF copy stays readable.
