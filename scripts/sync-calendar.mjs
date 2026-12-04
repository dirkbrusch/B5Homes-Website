#!/usr/bin/env node
/**
 * Calendar sync: Airbnb + Vrbo iCal  ->  public/data/availability.json
 *
 * Sources (any of them, both optional):
 *   - env AIRBNB_ICAL_URL / VRBO_ICAL_URL      (GitHub Actions secrets)
 *   - calendar-sources.json in the project root (local, git-ignored):
 *       { "Airbnb": "https://www.airbnb.com/calendar/ical/....ics?s=...",
 *         "Vrbo":   "https://www.vrbo.com/icalendar/....ics" }
 *
 * Where to find the links:
 *   Airbnb: Listing -> Availability -> "Connect calendars" -> "Export calendar"
 *   Vrbo:   Calendar -> "Import/Export" -> "Export calendar"
 *
 * The site never exposes the iCal URLs; only booked date ranges are written.
 * Run: npm run sync-calendar   (also runs automatically before `npm run build`)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public", "data", "availability.json");

function loadSources() {
  const s = {};
  if (process.env.AIRBNB_ICAL_URL) s.Airbnb = process.env.AIRBNB_ICAL_URL;
  if (process.env.VRBO_ICAL_URL) s.Vrbo = process.env.VRBO_ICAL_URL;
  const local = path.join(root, "calendar-sources.json");
  if (fs.existsSync(local)) {
    try {
      Object.assign(s, JSON.parse(fs.readFileSync(local, "utf8")));
    } catch (e) {
      console.warn("[calendar] calendar-sources.json is not valid JSON:", e.message);
    }
  }
  return Object.fromEntries(Object.entries(s).filter(([, v]) => typeof v === "string" && v.startsWith("http")));
}

const toIso = (v) => {
  const m = String(v).match(/(\d{4})(\d{2})(\d{2})/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
};

function parseIcs(text) {
  const unfolded = text.replace(/\r?\n[ \t]/g, "");
  const events = [];
  for (const block of unfolded.split("BEGIN:VEVENT").slice(1)) {
    const start = toIso((block.match(/\nDTSTART[^:]*:([^\r\n]+)/) || [])[1]);
    const end = toIso((block.match(/\nDTEND[^:]*:([^\r\n]+)/) || [])[1]);
    if (start && end && end > start) events.push({ start, end });
  }
  return events;
}

function merge(ranges) {
  const sorted = ranges.sort((a, b) => a.start.localeCompare(b.start));
  const res = [];
  for (const r of sorted) {
    const last = res[res.length - 1];
    if (last && r.start <= last.end) {
      if (r.end > last.end) last.end = r.end;
    } else res.push({ ...r });
  }
  return res;
}

async function fetchWithRetry(url, tries = 3) {
  for (let i = 1; i <= tries; i++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": "b5homes-calendar-sync/1.0" } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.text();
    } catch (e) {
      if (i === tries) throw e;
      await new Promise((res) => setTimeout(res, 1500 * i));
    }
  }
}

const sources = loadSources();
fs.mkdirSync(path.dirname(out), { recursive: true });

if (Object.keys(sources).length === 0) {
  if (!fs.existsSync(out)) {
    fs.writeFileSync(out, JSON.stringify({ updatedAt: null, sources: [], booked: [] }, null, 2));
  }
  console.log("[calendar] no iCal sources configured — keeping existing availability.json");
  process.exit(0);
}

const today = new Date().toISOString().slice(0, 10);
const all = [];
const ok = [];
for (const [name, url] of Object.entries(sources)) {
  try {
    const ev = parseIcs(await fetchWithRetry(url));
    all.push(...ev);
    ok.push(name);
    console.log(`[calendar] ${name}: ${ev.length} blocked ranges`);
  } catch (e) {
    console.warn(`[calendar] ${name} failed: ${e.message}`);
  }
}

if (ok.length === 0) {
  console.warn("[calendar] all sources failed — keeping previous availability.json");
  process.exit(0);
}

const booked = merge(all.filter((r) => r.end >= today));
const payload = { updatedAt: new Date().toISOString(), sources: ok, booked };
const tmp = out + ".tmp";
fs.writeFileSync(tmp, JSON.stringify(payload, null, 2));
fs.renameSync(tmp, out);
console.log(`[calendar] wrote ${booked.length} booked ranges from ${ok.join(" & ")}`);
