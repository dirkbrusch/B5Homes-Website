// Slice tall screenshots into readable JPG segments. Usage: node scripts/slice-snapshots.mjs <dir>
import sharp from "sharp";
import fs from "node:fs";
const dir = process.argv[2];
const outDir = dir + "/slices"; fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".png"))) {
  const img = sharp(`${dir}/${f}`); const { width, height } = await img.metadata();
  const mobile = f.startsWith("mobile"); const seg = mobile ? 2400 : 1800; let i = 0;
  for (let top = 0; top < height; top += seg, i++) {
    const h = Math.min(seg, height - top);
    await sharp(`${dir}/${f}`).extract({ left: 0, top, width, height: h }).resize({ width: mobile ? 390 : 1000 }).jpeg({ quality: 72 }).toFile(`${outDir}/${f.replace(".png", "")}-${String(i).padStart(2, "0")}.jpg`);
  }
}
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith("-firstscreen.jpg"))) fs.copyFileSync(`${dir}/${f}`, `${outDir}/${f}`);
console.log(fs.readdirSync(outDir).length, "slices");
