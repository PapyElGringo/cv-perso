// Prints the CV pages of the built site (dist/cv/{lang}/) to
// dist/cv/adrien-peslerbe-cv-{lang}.pdf with headless Chromium.
// Run after `astro build` (see the "build" script in package.json).
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const langs = ["en", "fr"];

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

// Minimal static server so absolute /_astro/... URLs resolve like in production.
const server = createServer(async (req, res) => {
  try {
    let path = join(dist, normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)));
    if (!path.startsWith(dist)) throw new Error("outside dist");
    if ((await stat(path)).isDirectory()) path = join(path, "index.html");
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" });
    res.end(await readFile(path));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: "print" });
  for (const lang of langs) {
    await page.goto(`${base}/cv/${lang}/`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    // Shrink the body text (8.5pt → 7.6pt at most) until the CV fits on one A4 page.
    const fs = await page.evaluate(async () => {
      const el = document.querySelector(".page");
      let size = 8.5;
      while (el.getBoundingClientRect().height > 1122 && size > 7.6) {
        size = Math.round((size - 0.1) * 10) / 10;
        document.documentElement.style.setProperty("--fs", `${size}pt`);
        await new Promise(requestAnimationFrame);
      }
      return size;
    });
    const out = join(dist, "cv", `adrien-peslerbe-cv-${lang}.pdf`);
    await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
    const pages = await page.evaluate(() => Math.ceil(document.querySelector(".page").getBoundingClientRect().height / 1123));
    console.log(`cv: ${out.replace(dist, "dist/")} (${fs}pt)${pages > 1 ? `  ⚠ ${pages} pages` : ""}`);
  }
} finally {
  await browser.close();
  server.close();
}
