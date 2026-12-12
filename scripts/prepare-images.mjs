// Turns downloaded photos into the site's WebP renditions.
//
//   1. Save the original (JPG / PNG / WebP, any size) under images-src/ with the slot's path, e.g.
//        images-src/industries/banking.jpg      → used by content: /images/industries/banking
//        images-src/on-prem/server-room.jpg
//   2. Run:  node scripts/prepare-images.mjs
//   3. It writes public/images/<same path>-800.webp and -1600.webp (skips ones that already exist;
//      pass --force to redo). The originals in images-src/ never ship with the site.
//
// Conversion runs in the Playwright Chromium that's already installed (no image library needed).
import { chromium } from "playwright";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative } from "node:path";

const SRC = "images-src";
const OUT = "public/images";
const WIDTHS = [800, 1600];
const force = process.argv.includes("--force");
const types = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : types[extname(p).toLowerCase()] ? [p] : [];
  });
}

const files = walk(SRC);
if (files.length === 0) {
  console.log(`No originals in ${SRC}/. Save photos there first (see docs/IMAGES.md for the names).`);
  process.exit(0);
}

const browser = await chromium.launch();
const page = await browser.newPage();
for (const file of files) {
  const rel = relative(SRC, file).replace(/\\/g, "/").replace(/\.[^.]+$/, "");
  const targets = WIDTHS.map((w) => ({ w, path: join(OUT, `${rel}-${w}.webp`) }));
  if (!force && targets.every((t) => existsSync(t.path))) {
    console.log(`skip  ${rel} (already prepared)`);
    continue;
  }
  const dataUrl = `data:${types[extname(file).toLowerCase()]};base64,${readFileSync(file).toString("base64")}`;
  const results = await page.evaluate(
    async ({ dataUrl, widths }) => {
      const img = new Image();
      img.src = dataUrl;
      await img.decode();
      return widths.map((w) => {
        const width = Math.min(w, img.naturalWidth);
        const height = Math.round((img.naturalHeight / img.naturalWidth) * width);
        const c = document.createElement("canvas");
        c.width = width;
        c.height = height;
        const ctx = c.getContext("2d");
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, width, height);
        return c.toDataURL("image/webp", 0.78).split(",")[1];
      });
    },
    { dataUrl, widths: WIDTHS },
  );
  targets.forEach((t, i) => {
    mkdirSync(dirname(t.path), { recursive: true });
    const buf = Buffer.from(results[i], "base64");
    writeFileSync(t.path, buf);
    console.log(`wrote ${t.path}  ${Math.round(buf.length / 1024)} KB`);
  });
}
await browser.close();
