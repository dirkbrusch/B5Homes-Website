// Nach `next build` (statischer Export): Next 16 legt Segmentdaten als
//   out/book/__next.book/__PAGE__.txt
// ab, der Browser fragt bei der Navigation aber
//   out/book/__next.book.__PAGE__.txt
// an. Ohne diese Kopie antwortet GitHub Pages mit 404 und Next lädt die Seite komplett neu.
// Dieses Skript legt zu jeder Datei in einem Ordner `__next.*` die flache Kopie daneben.
// (Prüfbericht 21.11.2026)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
let copied = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) {
      for (const f of fs.readdirSync(full, { withFileTypes: true })) {
        if (!f.isFile()) continue;
        const target = path.join(dir, `${entry.name}.${f.name}`);
        if (!fs.existsSync(target)) {
          fs.copyFileSync(path.join(full, f.name), target);
          copied++;
        }
      }
    } else {
      walk(full);
    }
  }
}

if (!fs.existsSync(out)) {
  console.error("fix-export-segments: out/ fehlt – erst `next build` ausführen.");
  process.exit(1);
}
walk(out);
console.log(`fix-export-segments: ${copied} Segmentdateien flach kopiert.`);
