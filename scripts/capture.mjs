// Usage: node scripts/capture.mjs <url> <out.png> [--viewport] [--wait=ms] [--width=1440]
// Captures a page (default 1440×900; --width=375 / 768 for phone and tablet checks). Also used for
// reference/ screenshots (study only; never copy text, images or layouts).
// Scrolls the whole page first so lazy-loaded and scroll-reveal sections render, tries to close
// cookie banners, then takes a full-page screenshot (or just the first viewport with --viewport).
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

const [url, out, ...flags] = process.argv.slice(2);
if (!url || !out) {
  console.error("Usage: node scripts/capture.mjs <url> <out.png> [--viewport] [--wait=ms] [--width=1440]");
  process.exit(1);
}
const viewportOnly = flags.includes("--viewport");
// Extra settle time for pages that load their content client-side (default 2.5 s).
const settle = Number(flags.find((f) => f.startsWith("--wait="))?.slice(7) ?? 2500);
const width = Number(flags.find((f) => f.startsWith("--width="))?.slice(8) ?? 1440);
const height = width < 640 ? 812 : width < 1024 ? 1024 : 900;
mkdirSync(dirname(out), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width, height },
  deviceScaleFactor: width < 640 ? 2 : 1,
  isMobile: width < 1024,
  hasTouch: width < 1024,
});

try {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.waitForLoadState("load", { timeout: 30_000 }).catch(() => {});
  await page.waitForTimeout(settle);

  // Cookie / consent banners: click the first visible "accept"-style button, if any.
  for (const name of [/^accept all$/i, /^accept$/i, /^allow all$/i, /^got it$/i, /^i agree$/i, /^ok$/i]) {
    const button = page.getByRole("button", { name }).first();
    if (await button.isVisible().catch(() => false)) {
      await button.click().catch(() => {});
      await page.waitForTimeout(500);
      break;
    }
  }

  if (!viewportOnly) {
    // Walk down the page so every reveal-on-scroll section paints, then return to the top.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 600) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(250);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1500);
  }

  // Full-page shots include off-screen areas, which content-visibility: auto deliberately skips
  // painting: render everything for the capture (capture-only; the site itself is unchanged).
  if (!viewportOnly) {
    await page.addStyleTag({ content: "*{content-visibility:visible!important}" });
    await page.waitForTimeout(400);
  }
  await page.screenshot({ path: out, fullPage: !viewportOnly });
  const title = await page.title();
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log(`OK  ${url} → ${out}  (${viewportOnly ? "viewport" : `full page, ${h}px`})  "${title}"`);
} catch (error) {
  console.log(`FAIL ${url}: ${error.message.split("\n")[0]}`);
  process.exitCode = 1;
} finally {
  await browser.close();
}
