import type { MetadataRoute } from "next";
import { SITE } from "@/data/property";

// Wird beim Build erzeugt (statischer Export) – ersetzt die alte public/sitemap.xml vom März 2026.
export const dynamic = "force-static";

const PAGES: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1.0, freq: "weekly" },
  { path: "/book", priority: 0.9, freq: "weekly" },
  { path: "/the-house", priority: 0.9, freq: "monthly" },
  { path: "/neighborhood", priority: 0.7, freq: "monthly" },
  { path: "/greenville", priority: 0.7, freq: "monthly" },
  { path: "/things-to-do", priority: 0.7, freq: "monthly" },
  { path: "/contact", priority: 0.5, freq: "yearly" },
];

// Date of the last real content change. Do NOT use the build time: the site rebuilds every
// 6 hours for the calendar, and a lastmod that always changes teaches Google to ignore it.
const CONTENT_UPDATED = "2026-12-04";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: `${SITE.url}${p.path === "/" ? "/" : p.path}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: p.freq,
    priority: p.priority,
  }));
}
