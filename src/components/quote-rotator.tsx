"use client";

import { useEffect, useState } from "react";
import type { Review } from "@/data/property";

export function QuoteRotator({ reviews, interval = 7000 }: { reviews: Review[]; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setI((v) => (v + 1) % reviews.length), interval);
    return () => window.clearInterval(t);
  }, [reviews.length, interval]);
  const r = reviews[i];
  return (
    <figure key={i} style={{ animation: "rise .7s cubic-bezier(.2,.7,.2,1) both" }} aria-live="polite">
      <div className="flex items-center justify-between">
        <span className="stars text-sm" role="img" aria-label="5 out of 5 stars">★★★★★</span>
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{r.platform}</span>
      </div>
      <blockquote className="display mt-3 text-[1.18rem] leading-snug text-ink">“{r.text.length > 190 ? r.text.slice(0, r.text.lastIndexOf(". ", 190) + 1) : r.text}”</blockquote>
      <figcaption className="mt-3 text-sm text-[var(--muted)]">
        <span className="font-semibold text-ink">{r.name}</span>
        {r.from ? ` · ${r.from}` : ""} · {r.date}
      </figcaption>
    </figure>
  );
}
