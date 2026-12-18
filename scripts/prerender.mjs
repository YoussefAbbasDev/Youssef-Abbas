import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, '.ssr');
const htmlPath = path.join(distDir, 'index.html');

function fail(message) {
  console.error(`\n[prerender] FAILED: ${message}\n`);
  process.exit(1);
}

if (!fs.existsSync(htmlPath)) fail(`Missing ${htmlPath} — run vite build first.`);

function findServerEntry(dir) {
  if (!fs.existsSync(dir)) return null;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const nested = findServerEntry(full);
      if (nested) return nested;
    } else if (/^entry-server.*\.(js|mjs)$/.test(entry.name)) {
      return full;
    }
  }
  return null;
}

const serverEntry = findServerEntry(ssrDir);

if (!serverEntry) fail(`SSR bundle not found in ${ssrDir}.`);

const { render } = await import(pathToFileURL(serverEntry).href);
if (typeof render !== 'function') fail('SSR bundle does not export render().');

let appHtml;
try {
  appHtml = render('/');
} catch (error) {
  fail(`render('/') threw: ${error?.stack || error}`);
}

/* Sanity checks: never publish an empty shell. */
const requiredText = [
  'Youssef Abbas',
  'Full-Stack Developer',
  'Shawer',
  'Reflecto',
  'EnglishTaxo',
  'Leaf Doctor',
  'SCTE 2025',
  'id="work"',
  'id="faq"',
  'id="contact"',
];
for (const needle of requiredText) {
  if (!appHtml.includes(needle)) fail(`Prerendered HTML is missing "${needle}".`);
}

const html = fs.readFileSync(htmlPath, 'utf8');
const rootStart = html.indexOf('<div id="root">');
if (rootStart === -1) fail('Could not find <div id="root"> in dist/index.html.');
const bodyEnd = html.indexOf('</body>', rootStart);
if (bodyEnd === -1) fail('Could not find </body> after #root.');

/* Start fetching the three above-the-fold Latin fonts alongside the CSS. */
const fontsDir = path.join(distDir, 'assets', 'fonts');
const fontPatterns = [
  /^inter-latin-wght-normal-.*\.woff2$/,
  /^bricolage-grotesque-latin-wght-normal-.*\.woff2$/,
  /^jetbrains-mono-latin-wght-normal-.*\.woff2$/,
];
let fontPreloads = '';
if (fs.existsSync(fontsDir)) {
  const fontFiles = fs.readdirSync(fontsDir);
  fontPreloads = fontPatterns
    .map((pattern) => fontFiles.find((file) => pattern.test(file)))
    .filter(Boolean)
    .map(
      (file) =>
        `    <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/${file}" crossorigin />`,
    )
    .join('\n');
}

let before = html.slice(0, rootStart);
const after = html.slice(bodyEnd);

if (fontPreloads && !before.includes('rel="preload" as="font"')) {
  if (!before.includes('</head>')) fail('Could not find </head> in dist/index.html.');
  before = before.replace('</head>', `${fontPreloads}\n  </head>`);
}

/* English prerender is visible immediately; Arabic visitors see only the boot
   ring until React mounts (the early script sets html[lang] before paint). */
const rootMarkup =
  `<div id="root"><div data-prerender="true">${appHtml}</div>` +
  `<div class="boot boot-ar" aria-hidden="true"><div class="boot-ring"></div></div></div>`;

const output = `${before}${rootMarkup}${after}`;
fs.writeFileSync(htmlPath, output, 'utf8');

const kb = (Buffer.byteLength(output) / 1024).toFixed(1);
console.log(
  `[prerender] Injected ${appHtml.length.toLocaleString()} chars of homepage HTML (dist/index.html is now ${kb} KiB).`,
);
