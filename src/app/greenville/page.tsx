import type { Metadata } from "next";
import Link from "@/components/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { EventsTimeline } from "@/components/events-timeline";
import { GREENVILLE_FACTS, VIDEOS } from "@/data/area";
import { YouTubeCard } from "@/components/youtube-card";
import credits from "@/data/credits.json";
import { responsive } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Greenville, SC & Events 2027 — Festivals, Sports, Broadway",
  description: "Why Greenville, South Carolina is one of America's favorite small cities — plus the 2027 events calendar: Artisphere, euphoria, Bassmaster Classic, Clemson football, Broadway at the Peace Center and more.",
  alternates: { canonical: "/greenville" },
};

const c = credits as Record<string, { author: string; license: string }>;
const credit = (k: string) => (c[k] ? `Photo: ${c[k].author} · ${c[k].license}` : undefined);

const HIGHLIGHTS = [
  { img: "liberty-bridge-dxr", t: "Falls Park on the Reedy", s: "A waterfall in the middle of downtown, crossed by the curved Liberty Bridge — Greenville's postcard view." },
  { img: "main-street-bridge", t: "Main Street", s: "Tree-lined and walkable; named a Great Street by the American Planning Association (2009)." },
  { img: "swamp-rabbit-trail-gvl", t: "Swamp Rabbit Trail", s: "A 30+ mile paved greenway linking downtown with Furman, Travelers Rest and the river parks." },
  { img: "unity-park", t: "Unity Park", s: "A riverside park opened in 2022: playgrounds, splash pad, wetlands and wide lawns." },
  { img: "fluor-field", t: "Fluor Field", s: "Minor-league baseball in a ballpark modeled on Boston's Fenway, Green Monster included." },
  { img: "greenville-skyline", t: "A growing small city", s: "About 74,000 residents in a metro area of nearly a million." },
];

export default function Greenville() {
  return (
    <>
      <PageHero
        eyebrow="Greenville, South Carolina"
        title={
          <>
            A city with a <em>waterfall downtown.</em>
          </>
        }
        lead="Travel + Leisure readers ranked Greenville No. 10 among U.S. cities in 2026. It is walkable, green and fifteen minutes from the house."
        image="/images/area/reedy-river-falls.webp"
        alt="Reedy River Falls in Falls Park, downtown Greenville"
        credit={credit("reedy-river-falls")}
      >
        <a href="#events" className="btn btn-light">
          See the 2027 events
        </a>
      </PageHero>

      <section className="section-tight border-b border-[var(--line)]">
        <div className="wrap grid grid-cols-2 gap-8 lg:grid-cols-4">
          {GREENVILLE_FACTS.map((f) => (
            <div key={f.big} className="reveal">
              <p className="display text-5xl text-[var(--forest)] md:text-6xl">{f.big}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">{f.small}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="reveal grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow">Why Greenville</p>
              <h2 className="h2 mt-4">
                Park once. <em>Walk to the falls, dinner and a ballgame.</em>
              </h2>
            </div>
            <p className="lead">
              Greenville has a
              Michelin-starred restaurant downtown, a waterfall in its city-center park and a greenway you can ride for thirty
              miles. The Blue Ridge Mountains start less than an hour north.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HIGHLIGHTS.map((h) => (
              <article key={h.t} className="reveal group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[18px]">
                  <img src={`/images/area/${h.img}-800.webp`} alt={h.t} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute bottom-2 right-3 text-[0.62rem] text-white/80 [text-shadow:0_1px_2px_rgba(0,0,0,.6)]">{credit(h.img)}</span>
                </div>
                <h3 className="h3 mt-4">{h.t}</h3>
                <p className="mt-2 text-[0.96rem] text-[var(--muted)]">{h.s}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="videos" className="section border-t border-[var(--line)]">
        <div className="wrap">
          <div className="reveal grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow">Watch before you go</p>
              <h2 className="h2 mt-4">
                See it first. <em>Thirty seconds, or half an hour.</em>
              </h2>
            </div>
            <p className="lead">
              Three Greenville videos from YouTube: the official tourism film, a traveler&apos;s tour of the city, and a 4K guide to
              the region and its mountains. We didn&apos;t make these videos, and no one pays us to show them.
            </p>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
            {VIDEOS.map((v) => (
              <YouTubeCard key={v.id} v={v} credit={credit(v.poster) ?? ""} />
            ))}
          </div>
          <p className="mt-8 text-xs text-[var(--muted)]">Nothing loads from YouTube until you press play. View counts as shown on YouTube on November 20, 2026.</p>
        </div>
      </section>

      <section className="section-tight bg-[var(--cream)]">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div className="reveal">
            <p className="eyebrow">Dinner downtown</p>
            <h2 className="h2 mt-4">Where the Michelin inspectors ate.</h2>
            <p className="lead mt-4">The first Michelin Guide for the American South (November 2025) gave Greenville a star and several recommendations. Book ahead on weekends.</p>
          </div>
          <ul className="reveal grid gap-3 sm:grid-cols-2">
            {[
              { n: "Scoundrel", w: "French, one Michelin star" },
              { n: "Soby's", w: "Southern classics, Michelin recommended" },
              { n: "The Anchorage", w: "Seasonal small plates, Michelin recommended" },
              { n: "Jianna", w: "Italian and pasta, Michelin recommended" },
              { n: "Topsoil (Travelers Rest)", w: "Farm-to-table, Michelin recommended" },
            ].map((r) => (
              <li key={r.n} className="card px-5 py-4">
                <p className="font-semibold">{r.n}</p>
                <p className="text-sm text-[var(--muted)]">{r.w}</p>
              </li>
            ))}
            <li className="px-5 py-4 text-sm text-[var(--muted)]">
              Source:{" "}
              <a href="https://gvltoday.6amcity.com/food/michelin-american-south-guide-greenville-sc" target="_blank" rel="noopener" className="underline">GVLtoday on the Michelin Guide</a>
            </li>
          </ul>
        </div>
      </section>

      <section id="events" className="section bg-[var(--paper)]">
        <div className="wrap">
          <div className="reveal mb-14 grid gap-6 rounded-[20px] bg-[var(--forest)] p-6 text-white md:grid-cols-[auto_1fr] md:items-center md:p-8">
            <p className="eyebrow on-dark">Right now · winter 2026–27</p>
            <p className="text-white/90">
              <strong className="text-white">Ice on Main</strong>, the outdoor rink on downtown&apos;s Village Green, is open through mid-January,
              and the <strong className="text-white">Greenville Swamp Rabbits</strong> play pro hockey at Bon Secours Wellness Arena
              through April 11.
            </p>
          </div>
          <div className="reveal mb-10 max-w-3xl">
            <p className="eyebrow">Events calendar</p>
            <h2 className="h2 mt-4">
              Greenville in 2027: <em>plan your trip around it.</em>
            </h2>
            <p className="lead mt-5">
              Most of the events below already have confirmed 2027 dates; the others happen every year and are marked as such. Big weekends
              — Artisphere, euphoria, Clemson home games, the Bassmaster Classic — book up early.
            </p>
          </div>
          <EventsTimeline />
          <p className="mt-4 text-xs text-[var(--muted)]">
            Compiled November 2026 from organizers&apos; announcements. Dates can change — always check the event website before you
            travel.
          </p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-24 text-white md:py-32">
        <img {...responsive("/images/area/liberty-bridge-hughes.webp")} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 -z-10 bg-[rgba(15,26,20,.66)]" />
        <div className="wrap-narrow text-center">
          <h2 className="display reveal text-[clamp(2.2rem,5vw,4rem)] text-balance">
            Ready for a weekend <em>in Greenville?</em>
          </h2>
          <p className="reveal mx-auto mt-5 max-w-xl text-white/80">Downtown is a 15-minute drive or a short Uber ride, and you come home to quiet.</p>
          <div className="reveal mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/book" className="btn btn-primary">
              Check availability <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/things-to-do" className="btn btn-ghost-light">
              More things to do
            </Link>
          </div>
          <p className="mt-8 text-[0.65rem] text-white/55">{credit("liberty-bridge-hughes")}</p>
        </div>
      </section>
    </>
  );
}
