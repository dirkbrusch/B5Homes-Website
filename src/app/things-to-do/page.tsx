import type { Metadata } from "next";
import Link from "@/components/link";
import { ArrowRight, Car, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ACTIVITIES, ACTIVITY_GROUPS } from "@/data/area";
import credits from "@/data/credits.json";

export const metadata: Metadata = {
  title: "Things to Do Around Greenville — Parks, Waterfalls & Day Trips",
  description: "From Falls Park and the Swamp Rabbit Trail to Caesars Head, Lake Jocassee, Asheville and Biltmore — the best things to do near B5 Home Greenville, with drive times.",
  alternates: { canonical: "/things-to-do" },
};

const c = credits as Record<string, { author: string; license: string }>;
const credit = (k?: string) => (k && c[k] ? `Photo: ${c[k].author} · ${c[k].license}` : undefined);

export default function ThingsToDo() {
  return (
    <>
      <PageHero
        eyebrow="Things to do"
        title={
          <>
            City in the morning, <em>mountains by lunch.</em>
          </>
        }
        lead="Greenville sits where the Blue Ridge foothills begin. Waterfalls, summit hikes and clear mountain lakes are an easy day out from the porch."
        image="/images/area/caesars-head.webp"
        alt="View from the overlook at Caesars Head State Park over the Blue Ridge foothills"
        credit={credit("caesars-head")}
      >
        <nav aria-label="Jump to" className="flex flex-wrap gap-2">
          {ACTIVITY_GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full border border-white/40 bg-white/10 px-4 py-2 text-sm font-semibold text-white no-underline backdrop-blur hover:bg-white/20">
              {g.title}
            </a>
          ))}
        </nav>
      </PageHero>

      {ACTIVITY_GROUPS.map((g, gi) => {
        const items = ACTIVITIES.filter((a) => a.group === g.id);
        const withImg = items.filter((a) => a.image);
        const without = items.filter((a) => !a.image);
        return (
          <section key={g.id} id={g.id} className={`section-tight ${gi % 2 ? "bg-[var(--cream)]" : ""}`}>
            <div className="wrap">
              <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">{g.sub}</p>
                  <h2 className="h2 mt-3">{g.title}</h2>
                </div>
              </div>
              {withImg.length > 0 && (
                <div className={`grid gap-6 ${withImg.length >= 3 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2"}`}>
                  {withImg.map((a) => (
                    <a key={a.name} href={a.url} target="_blank" rel="noopener" className="reveal group block no-underline">
                      <div className="relative aspect-[4/5] overflow-hidden rounded-[18px]">
                        <img src={`/images/area/${a.image}-800.webp`} alt={a.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[var(--forest)]">
                          <Car className="h-3.5 w-3.5" aria-hidden /> {a.drive}
                        </span>
                        <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                          <span className="display block text-2xl leading-tight">{a.name}</span>
                        </span>
                        <span className="absolute right-3 top-3.5 max-w-[45%] text-right text-[0.58rem] leading-tight text-white/85 [text-shadow:0_1px_2px_rgba(0,0,0,.7)]">{credit(a.image)}</span>
                      </div>
                      <p className="mt-3 text-[0.95rem] text-[var(--muted)]">{a.what}</p>
                    </a>
                  ))}
                </div>
              )}
              {without.length > 0 && (
                <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${withImg.length ? "mt-8" : ""}`}>
                  {without.map((a) => (
                    <a key={a.name} href={a.url} target="_blank" rel="noopener" className="reveal card group flex flex-col p-6 no-underline transition hover:-translate-y-0.5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-semibold leading-snug">{a.name}</h3>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--cream)] px-2.5 py-1 text-xs font-bold text-[var(--forest)]">
                          <Car className="h-3.5 w-3.5" aria-hidden /> {a.drive}
                        </span>
                      </div>
                      <p className="mt-2 flex-1 text-[0.95rem] text-[var(--muted)]">{a.what}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--brick)]">
                        Website <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      <section className="section-tight">
        <div className="wrap-narrow text-center">
          <p className="text-sm text-[var(--muted)]">Drive times from B5 Home are estimates without traffic.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/greenville#events" className="btn btn-outline">
              Events in 2027 <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/book" className="btn btn-primary">
              Check availability
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
