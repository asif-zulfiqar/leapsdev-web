// Usage: node scripts/screenshot.mjs [outDir] [url]
// One pass at 375px and 1440px: hero fold, showcase frame (tilted → straight), works-with beams,
// open menu, and prefers-reduced-motion frames. Prints layout audit + browser console errors.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.argv[2] ?? "shots";
const url = process.argv[3] ?? "http://localhost:3000";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const errors = [];

/** Scroll so the element's top sits at `ratio` of the viewport height (0 = top edge). */
async function scrollToRatio(page, selector, ratio) {
  await page.evaluate(
    ([sel, r]) => {
      const el = document.querySelector(sel);
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - window.innerHeight * r, behavior: "instant" });
    },
    [selector, ratio],
  );
}

for (const width of [375, 1440]) {
  const mobile = width < 1024;
  const viewport = { width, height: mobile ? 812 : 900 };
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: mobile ? 2 : 1 });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && errors.push(`[${width}] ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`[${width}] ${e.message}`));

  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(3500); // hydrate, spotlight fade-in, a word rotation
  await page.screenshot({ path: join(outDir, `${width}-1-hero.png`) });

  const audit = await page.evaluate(() => {
    const font = (sel) => {
      const el = document.querySelector(sel);
      return el ? getComputedStyle(el).fontFamily.split(",")[0] : "n/a";
    };
    return {
      overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      h1s: document.querySelectorAll("h1").length,
      h1Name: document.querySelector("h1")?.textContent?.trim().slice(0, 90),
      h1Font: font("h1"),
      mono: font(".font-mono"),
      pageHeight: document.documentElement.scrollHeight,
    };
  });
  console.log(`[${width}]`, JSON.stringify(audit));

  // Showcase: entering (tilted), then centred (straight) after the call has played a while.
  await scrollToRatio(page, "#live-call figure", 0.75);
  await page.waitForTimeout(600);
  await page.screenshot({ path: join(outDir, `${width}-2-showcase-tilted.png`) });
  await scrollToRatio(page, "#live-call figure", mobile ? 0.12 : 0.08);
  await page.waitForTimeout(7000);
  await page.screenshot({ path: join(outDir, `${width}-3-showcase-straight.png`) });

  await scrollToRatio(page, "#integrations", 0);
  await page.waitForTimeout(2500);
  await page.screenshot({ path: join(outDir, `${width}-4-works-with.png`) });
  await page.screenshot({ path: join(outDir, `${width}-5-full.png`), fullPage: true });

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(400);
  if (mobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
  } else {
    await page.getByRole("button", { name: "AI Products" }).hover();
  }
  await page.waitForTimeout(700);
  await page.screenshot({ path: join(outDir, `${width}-6-menu.png`) });
  await ctx.close();

  const rctx = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: "reduce" });
  const rpage = await rctx.newPage();
  await rpage.goto(url, { waitUntil: "load" });
  await rpage.waitForTimeout(3000);
  await rpage.screenshot({ path: join(outDir, `${width}-7-reduced-hero.png`) });
  await scrollToRatio(rpage, "#live-call figure", 0.6);
  await rpage.waitForTimeout(800);
  await rpage.screenshot({ path: join(outDir, `${width}-8-reduced-showcase.png`) });
  await rctx.close();
}

await browser.close();
console.log(errors.length ? `Console errors:\n${errors.join("\n")}` : "No console errors.");
