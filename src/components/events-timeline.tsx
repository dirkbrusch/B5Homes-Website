"use client";

import { useMemo, useState } from "react";
import Link from "@/components/link";
import { CalendarSearch, ExternalLink } from "lucide-react";
import { EVENTS_2027, MONTHS, type Event } from "@/data/area";

const CATS: { id: Event["category"] | "all"; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "festival", label: "Festivals & markets" },
  { id: "sports", label: "Sports" },
  { id: "stage", label: "Broadway & stage" },
  { id: "outdoor", label: "Outdoors" },
];

export function EventsTimeline() {
  const [cat, setCat] = useState<(typeof CATS)[number]["id"]>("all");
  const list = useMemo(() => (cat === "all" ? EVENTS_2027 : EVENTS_2027.filter((e) => e.category === cat)), [cat]);
  const byMonth = useMemo(() => {
    const m = new Map<number, Event[]>();
    list.forEach((e) => m.set(e.month, [...(m.get(e.month) || []), e]));
    return [...m.entries()].sort((a, b) => a[0] - b[0]);
  }, [list]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4" role="group" aria-label="Filter events">
          {CATS.map((c) => (
            <button key={c.id} type="button" className="chip min-h-[40px] shrink-0 px-4" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="flex gap-4 text-xs text-[var(--muted)]">
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[var(--brick)]" /> Date confirmed</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full border-2 border-[var(--moss)]" /> Every year, 2027 date not yet announced</span>
        </div>
      </div>

      {/* month strip */}
      <div className="mt-8 hidden grid-cols-12 gap-1 md:grid" aria-hidden>
        {MONTHS.map((m, k) => {
          const n = list.filter((e) => e.month === k + 1).length;
          return (
            <a key={m} href={n ? `#m-${k + 1}` : undefined} className="flex flex-col items-center gap-2 rounded-xl py-3 no-underline transition hover:bg-[var(--cream)]">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">{m}</span>
              <span className="flex h-8 items-end gap-0.5">
                {Array.from({ length: n }).map((_, i) => (
                  <span key={i} className="w-1.5 rounded-full bg-[var(--brick)]" style={{ height: 10 + i * 5 }} />
                ))}
              </span>
            </a>
          );
        })}
      </div>

      <ol className="relative mt-10 border-l border-[var(--line)] pl-6 md:pl-10">
        {byMonth.map(([month, evs]) => (
          <li key={month} id={`m-${month}`} className="mb-12 scroll-mt-32">
            <span className="absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full bg-[var(--forest)] ring-4 ring-[var(--paper)]" />
            <h3 className="display text-3xl">{new Date(2027, month - 1, 1).toLocaleDateString("en-US", { month: "long" })} 2027</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {evs.map((e) => (
                <div key={e.name} className="card flex flex-col p-5" style={{ animation: "rise .5s ease both" }}>
                  <span className={`inline-flex items-center gap-2 text-sm font-semibold ${e.status === "confirmed" ? "text-[var(--brick)]" : "text-[var(--moss)]"}`}>
                    <span className={`h-2.5 w-2.5 rounded-full ${e.status === "confirmed" ? "bg-[var(--brick)]" : "border-2 border-[var(--moss)]"}`} />
                    {e.when}
                  </span>
                  <h4 className="mt-2 text-lg font-semibold leading-snug">{e.name}</h4>
                  <p className="mt-1 flex-1 text-sm text-[var(--muted)]">{e.what}</p>
                  <p className="mt-3 text-xs font-medium text-[var(--forest)]">{e.where}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--line)] pt-3 text-sm font-semibold">
                    {e.stay && (
                      <Link href={`/book?in=${e.stay[0]}&out=${e.stay[1]}`} className="inline-flex items-center gap-1.5 text-[var(--brick)] no-underline hover:underline">
                        <CalendarSearch className="h-4 w-4" aria-hidden /> See if the house is free
                      </Link>
                    )}
                    <a href={e.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-[var(--muted)] no-underline hover:text-ink">
                      Event website <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
