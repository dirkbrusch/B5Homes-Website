import { Star, Car } from "lucide-react";
import type { Place } from "@/data/area";

export function PlaceCard({ p, rank }: { p: Place; rank?: number }) {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name} ${p.address} Greenville SC`)}`;
  return (
    <a href={maps} target="_blank" rel="noopener" className="card group flex h-full flex-col p-5 no-underline transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          {rank !== undefined && <span className="display mt-0.5 text-2xl leading-none text-[var(--sand-ink)]">{String(rank).padStart(2, "0")}</span>}
          <div>
            <h3 className="text-[1.05rem] font-semibold leading-snug">{p.name}</h3>
            {p.tag && <span className="chip-soft mt-1.5">{p.tag}</span>}
          </div>
        </div>
        {p.rating ? (
          <span className="flex shrink-0 flex-col items-end">
            <span className="rating-pill">
              <Star className="h-3 w-3 fill-[var(--honey)] text-[var(--honey)]" aria-hidden /> {p.rating.toFixed(1)}
            </span>
            <span className="mt-1 text-[0.7rem] text-[var(--muted)] tabular">{p.reviews} Google reviews</span>
          </span>
        ) : null}
      </div>
      <p className="mt-3 flex-1 text-[0.93rem] leading-relaxed text-[var(--muted)]">{p.what}</p>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3 text-xs">
        <span className="text-[var(--muted)]">{p.address}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[var(--forest)]">
          <Car className="h-3.5 w-3.5" aria-hidden /> {p.drive}
        </span>
      </div>
    </a>
  );
}
