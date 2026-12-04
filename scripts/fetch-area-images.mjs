#!/usr/bin/env node
/**
 * Downloads freely licensed area photos (Wikimedia Commons), converts them to
 * WebP (1600 px + 800 px) and records attribution in src/data/credits.json.
 *
 * Usage: node --use-system-ca scripts/fetch-area-images.mjs scripts/area-images.json
 *   area-images.json: [{ "slug", "url", "title", "author", "license", "source" }]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const list = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const outDir = path.join(root, "public", "images", "area");
const creditsFile = path.join(root, "src", "data", "credits.json");
fs.mkdirSync(outDir, { recursive: true });
const credits = fs.existsSync(creditsFile) ? JSON.parse(fs.readFileSync(creditsFile, "utf8")) : {};

for (const it of list) {
  const target = path.join(outDir, `${it.slug}.webp`);
  if (fs.existsSync(target) && !process.env.FORCE) {
    console.log("skip (exists)", it.slug);
    credits[it.slug] = { title: it.title, author: it.author, license: it.license, source: it.source };
    continue;
  }
  try {
    let buf;
    for (let i = 1; i <= 3; i++) {
      // Wikimedia rate-limits full-size originals; request a 1920 px rendition instead.
      const m = it.url.match(/upload\.wikimedia\.org\/wikipedia\/commons\/[0-9a-f]\/[0-9a-f]{2}\/(.+)$/);
      const url = m ? `https://commons.wikimedia.org/wiki/Special:FilePath/${m[1]}?width=1920` : it.url;
      const r = await fetch(url, { redirect: "follow", headers: { "User-Agent": "B5HomesSiteBuilder/1.0 (https://b5homes.com)" } });
      if (r.ok) {
        buf = Buffer.from(await r.arrayBuffer());
        break;
      }
      console.warn(`  ${it.slug}: HTTP ${r.status} (try ${i})`);
      await new Promise((res) => setTimeout(res, 2000 * i));
    }
    if (!buf) throw new Error("download failed");
    const img = sharp(buf).rotate();
    const meta = await img.metadata();
    await img.clone().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(target);
    await img.clone().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(outDir, `${it.slug}-800.webp`));
    credits[it.slug] = { title: it.title, author: it.author, license: it.license, source: it.source };
    console.log("ok", it.slug, `${meta.width}x${meta.height}`);
  } catch (e) {
    console.warn("FAILED", it.slug, e.message);
  }
  await new Promise((res) => setTimeout(res, 600));
}
fs.writeFileSync(creditsFile, JSON.stringify(credits, null, 2));
