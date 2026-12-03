// Usage: node scripts/screenshot.mjs [outDir] [url]
// Captures 375px and 1440px: above the fold, full page, call outcome, open menu,
// and a prefers-reduced-motion frame. Prints browser console errors.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.argv[2] ?? "shots";
const url = process.argv[3] ?? "http://localhost:3000";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const errors = [];

for (const width of [375, 1440]) {
  const mobile = width < 1024;
  const viewport = { width, height: mobile ? 812 : 900 };
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: mobile ? 2 : 1 });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && errors.push(`[${width}] ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`[${width}] ${e.message}`));

  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: join(outDir, `${width}-fold.png`) });
  await page.screenshot({ path: join(outDir, `${width}-full.png`), fullPage: true });

  // Layout sanity: horizontal overflow + the fonts actually used.
  const audit = await page.evaluate(() => {
    const font = (sel) => {
      const el = document.querySelector(sel);
      return el ? getComputedStyle(el).fontFamily.split(",")[0] : "n/a";
    };
    return {
      overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      h1: font("h1"),
      body: font("main p"),
      mono: font(".font-mono"),
      fontsLoaded: [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family),
    };
  });
  console.log(`[${width}]`, JSON.stringify(audit));

  // The player pauses off-screen (by design), so bring the call into view first.
  await page.locator("figure").first().scrollIntoViewIfNeeded();
  // Mid-call frame of the mockup alone (someone should be talking).
  await page.waitForTimeout(2500);
  await page.locator("figure").first().screenshot({ path: join(outDir, `${width}-speaking.png`) });
  // Wait for the call to finish and the outcome toast to show.
  const t0 = Date.now();
  await page.waitForFunction(
    () => document.querySelector("figure header")?.textContent?.includes("Call ended"),
    null,
    { timeout: 90_000, polling: 200 },
  );
  await page.waitForTimeout(800); // toast entrance
  await page.screenshot({ path: join(outDir, `${width}-outcome.png`) });
  console.log(`[${width}] outcome after ${((Date.now() - t0) / 1000).toFixed(1)}s`);

  if (mobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
  } else {
    await page.getByRole("button", { name: "AI Products" }).hover();
  }
  await page.waitForTimeout(600);
  await page.screenshot({ path: join(outDir, `${width}-menu.png`) });
  await ctx.close();

  const rctx = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: "reduce" });
  const rpage = await rctx.newPage();
  await rpage.goto(url, { waitUntil: "load" });
  await rpage.waitForTimeout(3000); // let the dev build hydrate
  await rpage.screenshot({ path: join(outDir, `${width}-reduced.png`) });
  await rctx.close();
}

await browser.close();
console.log(errors.length ? `Console errors:\n${errors.join("\n")}` : "No console errors.");
