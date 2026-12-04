// Usage: node scripts/screenshot.mjs [outDir] [url]
// Full-page pass at 1440, 768 and 375, plus section shots of the lower page.
// Checks: every in-page link (#…) scrolls to its target with Lenis and stops below the navbar,
// the mobile menu links, the contact form (validation + WhatsApp prefill), layout audit,
// reduced motion (Lenis off), and browser console errors.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.argv[2] ?? "shots";
const url = process.argv[3] ?? "http://localhost:3000";
mkdirSync(outDir, { recursive: true });

const NAV_OFFSET = 88; // html scroll-padding-top (5.5rem)
const browser = await chromium.launch();
const errors = [];
const failures = [];

function watch(page, tag) {
  page.on("console", (m) => m.type() === "error" && errors.push(`[${tag}] ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`[${tag}] ${e.message}`));
}

/** Jump (no smoothing) so the element's top sits at `ratio` of the viewport height. */
async function jumpTo(page, selector, ratio = 0) {
  await page.evaluate(
    ([sel, r]) => {
      const el = document.querySelector(sel);
      const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * r;
      if (window.lenis?.instance) window.lenis.instance.scrollTo(y, { immediate: true });
      window.scrollTo({ top: y, behavior: "instant" });
    },
    [selector, ratio],
  );
}

/** Where did the target of `hash` end up? ok = below the navbar, or the page is scrolled to the end. */
async function landing(page, hash) {
  return page.evaluate(
    ([h, offset]) => {
      const el = document.getElementById(h.slice(1));
      if (!el) return { ok: false, top: null, reason: "no target" };
      if (h === "#top") return { ok: Math.round(window.scrollY) === 0, top: Math.round(window.scrollY), hash: location.hash };
      const top = Math.round(el.getBoundingClientRect().top);
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
      return { ok: Math.abs(top - offset) <= 4 || (atEnd && top >= 0 && top <= offset + 4), top, atEnd, hash: location.hash };
    },
    [hash, NAV_OFFSET],
  );
}

for (const width of [1440, 768, 375]) {
  const mobile = width < 1024;
  const viewport = { width, height: width === 768 ? 1024 : mobile ? 812 : 900 };
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: width === 375 ? 2 : 1 });
  const page = await ctx.newPage();
  watch(page, width);

  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(2500);

  const audit = await page.evaluate(() => ({
    overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    h1s: document.querySelectorAll("h1").length,
    lenis: document.documentElement.classList.contains("lenis"),
    pageHeight: document.documentElement.scrollHeight,
    sections: [...document.querySelectorAll("main > section, body > footer")].map((s) => s.id || s.tagName.toLowerCase()),
    brokenHashes: [...new Set([...document.querySelectorAll("a[href^='#']")].map((a) => a.getAttribute("href")))].filter(
      (h) => h.length > 1 && !document.getElementById(h.slice(1)),
    ),
  }));
  console.log(`[${width}]`, JSON.stringify(audit));

  // Section shots of the new lower half.
  for (const [sel, name] of [
    ["#services", "services"],
    ["#services-engagement", "engagement"],
    ["#industries", "industries"],
    ["#faq", "faq"],
    ["#final-cta-title", "final-cta"],
    ["#contact", "contact"],
    ["body > footer", "footer"],
  ]) {
    await jumpTo(page, sel, name === "final-cta" ? 0.35 : name === "engagement" ? 0.12 : 0);
    await page.waitForTimeout(900);
    await page.screenshot({ path: join(outDir, `${width}-${name}.png`) });
  }
  await page.screenshot({ path: join(outDir, `${width}-full.png`), fullPage: true });

  // Every in-page link: click it where it is visible, let Lenis glide, check the landing.
  if (width === 1440) {
    const hashes = await page.evaluate(() => [
      ...new Set([...document.querySelectorAll("a[href^='#']:not([data-native-anchor])")].map((a) => a.getAttribute("href"))),
    ]);
    for (const hash of hashes) {
      // Start mid-page so every link has to travel (up or down).
      await jumpTo(page, hash === "#faq" ? "#how" : "#faq", 0);
      await page.waitForTimeout(200);
      const link = page.locator(`a[href="${hash}"]:visible`).first();
      if ((await link.count()) === 0) {
        console.log(`  ${hash.padEnd(22)} (no visible link at this width)`);
        continue;
      }
      await link.click();
      await page.waitForTimeout(3200);
      const r = await landing(page, hash);
      console.log(`  ${hash.padEnd(22)} top=${r.top} ${r.atEnd ? "(page end) " : ""}${r.ok ? "OK" : "FAIL"}`);
      if (!r.ok) failures.push(`[${width}] ${hash} → top ${r.top}`);
    }

    // Mega-menu product link.
    await jumpTo(page, "#top", 0);
    await page.getByRole("button", { name: "AI Products" }).hover();
    await page.waitForTimeout(500);
    await page.locator('a[href="#product-automation"]:visible').first().click();
    await page.waitForTimeout(3200);
    const m = await landing(page, "#product-automation");
    console.log(`  mega menu → #product-automation top=${m.top} ${m.ok ? "OK" : "FAIL"}`);
    if (!m.ok) failures.push(`[${width}] mega menu #product-automation → top ${m.top}`);

    // Contact form: empty submit shows errors + focuses the first field; valid submit opens WhatsApp.
    await jumpTo(page, "#contact", 0);
    await page.waitForTimeout(600);
    await page.getByRole("button", { name: /Send on WhatsApp|Send details/ }).click();
    await page.waitForTimeout(400);
    const invalid = await page.evaluate(() => ({
      invalid: document.querySelectorAll("#contact [aria-invalid=true]").length,
      focused: document.activeElement?.getAttribute("name"),
    }));
    await page.screenshot({ path: join(outDir, `${width}-contact-errors.png`) });
    await page.getByRole("textbox", { name: "Full name" }).fill("Test Person");
    await page.getByRole("textbox", { name: "Email" }).fill("test@example.com");
    await page.getByRole("textbox", { name: "Company" }).fill("Example Co");
    await page.getByRole("combobox", { name: "Project type" }).selectOption("AI voice agent");
    await page.getByRole("textbox", { name: "Project details" }).fill("Answer after-hours calls and book meetings.");
    // Record the URL handed to window.open (no real WhatsApp tab needed).
    await page.evaluate(() => {
      window.open = (u) => {
        window.__opened = String(u);
        return null;
      };
    });
    await page.getByRole("button", { name: /Send on WhatsApp|Send details/ }).click();
    const popupUrl = (await page.evaluate(() => window.__opened)) ?? "(window.open not called)";
    await page.waitForTimeout(300);
    const statusText = await page.locator("#contact [role=status]").innerText();
    console.log(`  form: ${invalid.invalid} invalid fields, focus on "${invalid.focused}"`);
    console.log(`  form: popup ${decodeURIComponent(popupUrl).replace(/\n/g, " | ").slice(0, 220)}`);
    console.log(`  form: status "${statusText}"`);
    await page.screenshot({ path: join(outDir, `${width}-contact-sent.png`) });
  }

  // Mobile menu links glide too.
  if (width === 375) {
    for (const name of ["Services", "Contact"]) {
      await jumpTo(page, "#top", 0);
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.waitForTimeout(500);
      await page.getByRole("dialog").getByRole("link", { name, exact: true }).click();
      await page.waitForTimeout(3500);
      const hash = name === "Services" ? "#services" : "#contact";
      const r = await landing(page, hash);
      console.log(`  mobile menu ${name.padEnd(9)} top=${r.top} ${r.ok ? "OK" : "FAIL"}`);
      if (!r.ok) failures.push(`[${width}] mobile menu ${name} → top ${r.top}`);
    }
  }
  await ctx.close();
}

// Reduced motion: Lenis off, anchors still jump to the right place.
const rctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const rpage = await rctx.newPage();
watch(rpage, "1440 reduced");
await rpage.goto(url, { waitUntil: "load" });
await rpage.waitForTimeout(2000);
await rpage.locator('nav a[href="#how"]:visible').first().click();
await rpage.waitForTimeout(600);
const rr = await landing(rpage, "#how");
console.log(`[1440 reduced] lenis ${await rpage.evaluate(() => document.documentElement.classList.contains("lenis"))}, #how top=${rr.top} ${rr.ok ? "OK" : "FAIL"}`);
await jumpTo(rpage, "#final-cta-title", 0.35);
await rpage.waitForTimeout(500);
await rpage.screenshot({ path: join(outDir, `1440-reduced-final-cta.png`) });
await rctx.close();

await browser.close();
console.log(failures.length ? `Link failures:\n${failures.join("\n")}` : "All anchor checks passed.");
console.log(errors.length ? `Console errors:\n${errors.join("\n")}` : "No console errors.");
