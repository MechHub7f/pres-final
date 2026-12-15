import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

function readFile(relativePath) {
  const file = path.join(root, relativePath);
  assert.ok(fs.existsSync(file), `missing file: ${relativePath}`);
  return fs.readFileSync(file, "utf8");
}

function readJson(relativePath) {
  const text = readFile(relativePath);
  try {
    return JSON.parse(text);
  } catch (error) {
    assert.fail(`${relativePath} is not valid JSON: ${error.message}`);
  }
}

test("index.html links the stylesheet, the module entry point and the slide root", () => {
  const html = readFile("index.html");

  const links = html.match(/<link\b[^>]*>/gi) ?? [];
  assert.ok(
    links.some((tag) => /href\s*=\s*["'][^"']*styles\.css["']/i.test(tag)),
    `index.html has no <link rel="stylesheet" href="...styles.css">; found ${JSON.stringify(links)}`,
  );

  const scripts = html.match(/<script\b[^>]*>/gi) ?? [];
  assert.ok(
    scripts.some(
      (tag) =>
        /src\s*=\s*["'][^"']*app\.js["']/i.test(tag) &&
        /type\s*=\s*["']?module["']?/i.test(tag),
    ),
    `index.html has no <script type="module" src="...app.js">; found ${JSON.stringify(scripts)}`,
  );

  assert.match(
    html,
    /id\s*=\s*["']slide-root["']/i,
    'index.html must contain an element with id="slide-root"',
  );
});

test("app.js is an ES module that imports the deck and the core helpers", () => {
  const js = readFile("app.js");
  assert.match(js, /import[^;]*["']\.\/slides\.js["']/, 'app.js must import "./slides.js"');
  assert.match(
    js,
    /import[^;]*["']\.\/slides-core\.js["']/,
    'app.js must import "./slides-core.js"',
  );
});

test("site.config.json url is an https url with a trailing slash", () => {
  const config = readJson("site.config.json");
  assert.equal(typeof config.url, "string", "site.config.json needs a string url");
  assert.match(
    config.url,
    /^https:\/\/.+\/$/,
    `site.config.json url must be https with a trailing slash, got ${JSON.stringify(config.url)}`,
  );
});

test("qr.svg is an SVG that encodes the configured site url", () => {
  const config = readJson("site.config.json");
  assert.equal(typeof config.url, "string", "site.config.json needs a string url");
  assert.ok(config.url.length > 0, "site.config.json url must not be empty");

  const svg = readFile("qr.svg");
  assert.match(svg, /<svg\b/i, "qr.svg must contain an <svg> element");
  assert.ok(
    svg.includes(config.url),
    `qr.svg must contain the configured url ${config.url}`,
  );
});

test("qr.svg draws the code as a path with many module commands", () => {
  const svg = readFile("qr.svg");

  const paths = svg.match(/<path\b[^>]*\bd\s*=\s*"[^"]*"/gi) ?? [];
  assert.ok(
    paths.length > 0,
    `qr.svg must contain a <path> with a d attribute; found ${paths.length} such paths`,
  );

  const modules = paths.reduce(
    (total, tag) => total + (tag.match(/\bM\s/g) ?? []).length,
    0,
  );
  assert.ok(
    modules >= 100,
    `qr.svg must draw at least 100 QR modules as "M" commands in its path, found ${modules}`,
  );
});

test("the Pages workflow runs the tests and deploys the site", () => {
  const workflow = readFile(".github/workflows/pages.yml");
  assert.ok(workflow.includes("npm test"), "pages.yml must run `npm test`");
  assert.ok(
    workflow.includes("actions/deploy-pages"),
    "pages.yml must deploy with actions/deploy-pages",
  );
});

test("package.json runs the suite with node --test", () => {
  const pkg = readJson("package.json");
  assert.ok(pkg.scripts, "package.json needs a scripts block");
  assert.equal(pkg.scripts.test, "node --test");
});
