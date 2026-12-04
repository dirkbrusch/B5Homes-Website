"use client";

import { useMemo, useState } from "react";
import { REVIEWS, REVIEW_FILTERS, type ReviewTag } from "@/data/property";

function PlatformDot({ platform }: { platform: "Airbnb" | "Vrbo" }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: platform === "Airbnb" ? "var(--color-airbnb)" : "var(--color-vrbo)" }}>
      <span className="h-2 w-2 rounded-full" style={{ background: "currentColor" }} />
      {platform}
    </span>
  );
}

export function ReviewWall() {
  const [tag, setTag] = useState<ReviewTag | "all">("all");
  const [expanded, setExpanded] = useState(false);
  const list = useMemo(() => {
    // Linda T. is the featured quote above the wall, so she is not repeated here.
    const pool = REVIEWS.filter((r) => r.name !== "Linda T.");
    const base = tag === "all" ? pool : pool.filter((r) => r.tags.includes(tag));
    // newest first
    return [...base].sort((a, b) => Date.parse("1 " + b.date) - Date.parse("1 " + a.date));
  }, [tag]);
  const shown = expanded ? list : list.slice(0, 6);

  return (
    <div>
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2" role="group" aria-label="Filter reviews">
        {REVIEW_FILTERS.map((f) => (
          <button key={f.id} type="button" className="chip min-h-[40px] shrink-0 px-4" aria-pressed={tag === f.id} onClick={() => { setTag(f.id); setExpanded(false); }}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((r, k) => (
          <figure key={r.name + r.date} className={`card p-6 ${!expanded && k >= 3 ? "max-sm:hidden" : ""}`} style={{ animation: "rise .5s ease both" }}>
            <div className="flex items-center justify-between">
              <span className="stars text-sm" role="img" aria-label={r.platform === "Vrbo" ? "10 out of 10" : "5 out of 5 stars"}>★★★★★</span>
              <PlatformDot platform={r.platform} />
            </div>
            <blockquote className="mt-4 text-[1.02rem] leading-relaxed text-ink">“{r.text}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3 border-t border-[var(--line)] pt-4">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--cream)] font-semibold text-[var(--forest)]">{r.name.charAt(0).toUpperCase()}</span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold">{r.name}{r.from ? <span className="font-normal text-[var(--muted)]"> · {r.from}</span> : null}</span>
                <span className="block text-[0.8rem] text-[var(--muted)]">{r.date}{r.stay ? ` · ${r.stay}` : ""}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {list.length > 6 && !expanded && (
        <div className="mt-8 text-center">
          <button type="button" className="btn btn-outline" onClick={() => setExpanded(true)}>
            Show more reviews
          </button>
        </div>
      )}
    </div>
  );
}
