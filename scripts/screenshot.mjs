// Usage: node scripts/screenshot.mjs [outDir] [url]
// One pass at 375px and 1440px: hero fold, products bento, voice demo (+ scenario switch), how-we-work
// beam (half / full), why cards, menu, anchor-scroll check and prefers-reduced-motion frames.
// Prints a layout audit + browser console errors.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.argv[2] ?? "shots";
const url = process.argv[3] ?? "http://localhost:3000";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const errors = [];

/** Jump so the element's top sits at `ratio` of the viewport height (0 = top edge). */
async function scrollToRatio(page, selector, ratio) {
  await page.evaluate(
    ([sel, r]) => {
      const el = document.querySelector(sel);
      const top = el.getBoundingClientRect().top + window.scrollY;
      const y = top - window.innerHeight * r;
      if (window.lenis?.instance) window.lenis.instance.scrollTo(y, { immediate: true });
      window.scrollTo({ top: y, behavior: "instant" });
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
  await page.waitForTimeout(3500);
  await page.screenshot({ path: join(outDir, `${width}-01-hero.png`) });

  const audit = await page.evaluate(() => {
    const h1 = document.querySelector("h1 [aria-hidden]");
    const fs = parseFloat(getComputedStyle(document.querySelector("h1")).fontSize);
    const orb = document.querySelector("#top ul")?.parentElement?.getBoundingClientRect();
    return {
      overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      h1s: document.querySelectorAll("h1").length,
      h1FontPx: fs,
      h1Lines: Math.round(h1.getBoundingClientRect().height / (fs * 1.1)),
      orbBottom: orb ? Math.round(orb.bottom) : null,
      viewportH: window.innerHeight,
      lenis: document.documentElement.classList.contains("lenis"),
      ids: ["products", "product-voice", "demo", "how", "why"].filter((id) => !document.getElementById(id)),
    };
  });
  console.log(`[${width}]`, JSON.stringify(audit));

  // Anchor link: "Hear it in action" should glide to #demo and stop below the navbar.
  await page.getByRole("link", { name: "Hear it in action" }).click();
  await page.waitForTimeout(2500);
  const demoTop = await page.evaluate(() => Math.round(document.getElementById("demo").getBoundingClientRect().top));
  console.log(`[${width}] #demo top after anchor click: ${demoTop}px, hash ${await page.evaluate(() => location.hash)}`);

  await scrollToRatio(page, "#products", 0);
  await page.waitForTimeout(2500);
  await page.screenshot({ path: join(outDir, `${width}-02-products.png`) });
  await scrollToRatio(page, "#product-chat", mobile ? 0.05 : 0.08);
  await page.waitForTimeout(3500);
  await page.screenshot({ path: join(outDir, `${width}-03-products-row2.png`) });
  if (mobile) {
    await scrollToRatio(page, "#product-automation", 0.05);
    await page.waitForTimeout(2000);
    await page.screenshot({ path: join(outDir, `${width}-03b-automation.png`) });
    await scrollToRatio(page, "#product-custom-ai", 0.05);
    await page.waitForTimeout(2000);
    await page.screenshot({ path: join(outDir, `${width}-03c-custom-ai.png`) });
  }

  await scrollToRatio(page, "#demo", 0);
  await page.waitForTimeout(6000);
  await page.screenshot({ path: join(outDir, `${width}-04-demo.png`) });
  await page.getByRole("radio", { name: "Payment reminder" }).click();
  await scrollToRatio(page, "#demo [role=radiogroup]", 0.1);
  await page.waitForTimeout(5000);
  await page.screenshot({ path: join(outDir, `${width}-05-demo-switched.png`) });

  await scrollToRatio(page, "#how", mobile ? 0.1 : 0.2);
  await page.waitForTimeout(800);
  await page.screenshot({ path: join(outDir, `${width}-06-how-partial.png`) });
  await scrollToRatio(page, "#how", mobile ? -0.6 : -0.25);
  await page.waitForTimeout(800);
  await page.screenshot({ path: join(outDir, `${width}-07-how-filled.png`) });

  await scrollToRatio(page, "#why", 0);
  await page.waitForTimeout(800);
  await page.screenshot({ path: join(outDir, `${width}-08-why.png`) });
  await page.screenshot({ path: join(outDir, `${width}-09-full.png`), fullPage: true });

  await scrollToRatio(page, "#top", 0);
  await page.waitForTimeout(400);
  if (mobile) await page.getByRole("button", { name: "Open menu" }).click();
  else await page.getByRole("button", { name: "AI Products" }).hover();
  await page.waitForTimeout(700);
  await page.screenshot({ path: join(outDir, `${width}-10-menu.png`) });
  await ctx.close();

  const rctx = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: "reduce" });
  const rpage = await rctx.newPage();
  rpage.on("console", (m) => m.type() === "error" && errors.push(`[${width} reduced] ${m.text()}`));
  rpage.on("pageerror", (e) => errors.push(`[${width} reduced] ${e.message}`));
  await rpage.goto(url, { waitUntil: "load" });
  await rpage.waitForTimeout(2500);
  console.log(`[${width} reduced] lenis active: ${await rpage.evaluate(() => document.documentElement.classList.contains("lenis"))}`);
  for (const [id, name] of [["#products", "11-reduced-products"], ["#demo", "12-reduced-demo"], ["#how", "13-reduced-how"]]) {
    await scrollToRatio(rpage, id, 0);
    await rpage.waitForTimeout(700);
    await rpage.screenshot({ path: join(outDir, `${width}-${name}.png`) });
  }
  await rctx.close();
}

await browser.close();
console.log(errors.length ? `Console errors:\n${errors.join("\n")}` : "No console errors.");
