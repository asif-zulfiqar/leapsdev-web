// Find and download Unsplash photos (Unsplash License only).
//
//   node scripts/fetch-images.mjs api-search "<query>"
//     Searches through the official Unsplash API (needs UNSPLASH_ACCESS_KEY in .env.local or the environment)
//     and prints each result: photographer, description, photo page URL, image URL.
//     (unsplash.com blocks automated browsers; we only use the official API, never scraping.)
//
//   node scripts/fetch-images.mjs download <images.unsplash.com URL> <out-base> [widths=800,1600]
//     Saves WebP renditions from the Unsplash CDN: <out-base>-<w>.webp for each width.
//
// Every photo used on the site is listed with its Unsplash page and photographer in docs/IMAGES.md.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const [mode, ...args] = process.argv.slice(2);

if (mode === "api-search") {
  const [query] = args;
  const key = process.env.UNSPLASH_ACCESS_KEY ?? readEnvLocal("UNSPLASH_ACCESS_KEY");
  if (!key) {
    console.error("Set UNSPLASH_ACCESS_KEY (free developer key: https://unsplash.com/developers).");
    process.exit(1);
  }
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=20&content_filter=high&orientation=landscape`;
  const res = await fetch(url, { headers: { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" } });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  const data = await res.json();
  data.results.forEach((p, i) =>
    console.log(`${i}\t${p.user.name}\t${(p.alt_description ?? "").slice(0, 80)}\t${p.links.html}\t${p.urls.raw}`),
  );
} else if (mode === "download") {
  const [src, outBase, widths = "800,1600"] = args;
  const base = src.split("?")[0];
  mkdirSync(dirname(outBase), { recursive: true });
  for (const w of widths.split(",").map(Number)) {
    const url = `${base}?w=${w}&q=72&fm=webp&fit=max`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync(`${outBase}-${w}.webp`, buf);
    console.log(`${outBase}-${w}.webp  ${(buf.length / 1024).toFixed(0)} KB`);
  }
} else {
  console.error('Usage: fetch-images.mjs api-search "<query>" | download <url> <out-base> [widths]');
  process.exit(1);
}

/** Reads one variable from .env.local (no dependency on dotenv). */
function readEnvLocal(name) {
  if (!existsSync(".env.local")) return undefined;
  const line = readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .find((l) => l.startsWith(`${name}=`));
  return line?.slice(name.length + 1).trim() || undefined;
}
