// Renders the hero's live 3D sphere once and saves it as the static fallback image
// (public/images/hero-sphere.webp, shown on phones, under reduced motion and before three.js loads).
//
//   npm run build, serve out/ (e.g. on :3100), then:
//   node scripts/capture-sphere.mjs [url=http://localhost:3100] [out=public/images/hero-sphere.webp]
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const url = process.argv[2] ?? "http://localhost:3100";
const out = process.argv[3] ?? "public/images/hero-sphere.webp";

const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: "load" });
// The loader mounts the canvas when the browser is idle; give it time to load three.js and animate.
const canvas = page.locator("#top canvas");
await canvas.waitFor({ state: "attached", timeout: 30_000 });
await page.waitForTimeout(4500);

// Read the canvas in the animation frame right after three.js renders (its drawing buffer is still
// intact then), so the image keeps its transparent background. Then crop square and re-encode as WebP.
const webp = await page.evaluate(
  () =>
    new Promise((resolve) =>
      requestAnimationFrame(async () => {
        const gl = document.querySelector("#top canvas");
        const img = new Image();
        img.src = gl.toDataURL("image/png");
        await img.decode();
        const side = Math.min(img.naturalWidth, img.naturalHeight);
        const size = Math.min(side, 960);
        const c = document.createElement("canvas");
        c.width = size;
        c.height = size;
        c.getContext("2d").drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, size, size);
        resolve(c.toDataURL("image/webp", 0.82).split(",")[1]);
      }),
    ),
);

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, Buffer.from(webp, "base64"));
console.log(`saved ${out} (${Math.round(Buffer.from(webp, "base64").length / 1024)} KB)`);
await browser.close();
