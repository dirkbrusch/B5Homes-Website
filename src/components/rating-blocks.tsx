import { RATINGS, MENTIONS, BOOKING } from "@/data/property";

type R = (typeof RATINGS)["airbnb"] | (typeof RATINGS)["vrbo"];

export function PlatformCard({ r, href, color }: { r: R; href: string; color: string }) {
  return (
    <div className="rounded-[20px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em]" style={{ color }}>
            {r.platform}
          </p>
          <p className="mt-2 flex items-baseline gap-2 whitespace-nowrap">
            <span className="display text-6xl text-white tabular">{r.platform === "Airbnb" ? r.score.toFixed(2) : r.score.toFixed(1)}</span>
            <span className="text-white/60">/ {r.outOf}</span>
          </p>
          <p className="mt-1 text-sm text-white/85">{r.count} {r.platform === "Vrbo" ? "verified " : ""}reviews</p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          {r.badges.map((b) => (
            <span key={b} className="rounded-full border border-white/30 px-3 py-1 text-[0.8rem] font-semibold text-white">
              {b}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-7 space-y-2" aria-label={`${r.platform} rating distribution`}>
        {r.distribution.map((d) => (
          <div key={d.label} className="flex items-center gap-3 text-sm">
            <span className="w-11 shrink-0 text-white/85 tabular">{d.label}</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
              <span className="block h-full rounded-full" style={{ width: `${Math.max(d.pct, 0.5)}%`, background: "var(--honey)" }} />
            </span>
            <span className="w-10 shrink-0 text-right text-white/80 tabular">{d.pct}%</span>
          </div>
        ))}
      </div>

      <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-6">
        {r.categories.map((c) => (
          <div key={c.label} className="flex items-center justify-between text-sm">
            <span className="text-white/85">{c.label}</span>
            <span className="font-semibold text-white tabular">{c.score.toFixed(1)}</span>
          </div>
        ))}
      </div>
      {r.platform === "Vrbo" && (
        <div className="mt-6 border-t border-white/10 pt-5 text-sm">
          <p className="font-semibold text-white">What guests liked (Vrbo summary)</p>
          <ul className="mt-2 space-y-1.5 text-white/80">
            <li>The screened porch for relaxing, reading and the views · <span className="tabular">31 reviews</span></li>
            <li>The quiet, peaceful neighborhood · <span className="tabular">14 reviews</span></li>
            <li>Central location near restaurants, shopping and parks · <span className="tabular">9 reviews</span></li>
          </ul>
        </div>
      )}
      <a href={href} target="_blank" rel="noopener" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--honey-light)] no-underline hover:underline">
        Read all {r.count} reviews on {r.platform} →
      </a>
    </div>
  );
}

export function MentionBars() {
  const max = MENTIONS[0].count;
  return (
    <div className="space-y-3">
      {MENTIONS.map((m, k) => (
        <div key={m.label} className="grid grid-cols-[120px_1fr_36px] items-center gap-3 text-sm">
          <span className="text-white/80">{m.label}</span>
          <span className="h-3 overflow-hidden rounded-full bg-white/10">
            <span
              className="reveal block h-full rounded-full"
              style={{ width: `${(m.count / max) * 100}%`, background: k < 3 ? "var(--honey)" : "rgba(255,255,255,.55)", transitionDelay: `${k * 60}ms` }}
            />
          </span>
          <span className="text-right font-semibold text-white tabular">{m.count}</span>
        </div>
      ))}
    </div>
  );
}

export const reviewLinks = { airbnb: BOOKING.airbnbReviews, vrbo: BOOKING.vrboReviews };
