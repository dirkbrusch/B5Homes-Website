import type { Metadata } from "next";
import Link from "@/components/link";
import { ShoppingBag, ShoppingBasket, UtensilsCrossed, IceCreamCone, Ticket, ArrowRight } from "lucide-react";
import { CorridorMap } from "@/components/corridor-map";
import { PlaceCard } from "@/components/place-list";
import { SHOPPING, GROCERIES, RESTAURANTS, SWEETS, FUN, RATINGS_CHECKED } from "@/data/area";
import { REVIEWS } from "@/data/property";

export const metadata: Metadata = {
  title: "Woodruff Road Guide — Best Shops, Groceries & Restaurants Near Us",
  description: "The best-rated shopping centers, grocery stores, restaurants and family fun along Woodruff Road in Greenville, SC — all 2 to 10 minutes from B5 Home.",
  alternates: { canonical: "/neighborhood" },
};

const SECTIONS = [
  { id: "groceries", icon: ShoppingBasket, title: "Groceries", sub: "Eight places to stock up within ten minutes, from Costco to Trader Joe's.", list: GROCERIES, ranked: true },
  { id: "restaurants", icon: UtensilsCrossed, title: "Restaurants", sub: "Our pick of the best-rated places to eat along the corridor, sorted by Google rating.", list: RESTAURANTS, ranked: true },
  { id: "shopping", icon: ShoppingBag, title: "Shopping centers", sub: "From South Carolina's biggest mall to open-air lifestyle centers.", list: SHOPPING, ranked: false },
  { id: "fun", icon: Ticket, title: "Family fun & evenings out", sub: "Go-karts, trampolines, a cinema and Topgolf, with indoor options for rainy days.", list: FUN, ranked: false },
  { id: "sweets", icon: IceCreamCone, title: "Something sweet", sub: "Because you're on vacation.", list: SWEETS, ranked: false },
];

const guestQuotes = REVIEWS.filter((r) => ["Audrey", "Brenda C."].includes(r.name));
const GUEST_TIP = {
  text: "Lots of great places to eat and drink nearby, and a short uber ride downtown. HabiTap up the road has great food and beer!",
  who: "Vrbo guest · girls' trip for a 40th birthday",
};

export default function Neighborhood() {
  return (
    <>
      <section className="bg-forest-grain grain overflow-hidden pb-16 pt-[calc(var(--header-h)+64px)] md:pb-24">
        <div className="wrap">
          <p className="eyebrow on-dark rise">The neighborhood</p>
          <h1 className="display rise d1 mt-5 max-w-4xl text-[clamp(2.6rem,6.4vw,5.4rem)] text-balance">
            A quiet cul-de-sac, two minutes from <em className="text-[var(--honey)]">Woodruff Road.</em>
          </h1>
          <p className="rise d2 mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
            Woodruff Road is the area&apos;s main shopping and dining street. B5 Home sits on a calm cul-de-sac about two
            minutes south of it: close enough for a quick grocery run, far enough to hear the birds.
          </p>
          <nav aria-label="Jump to" className="rise d3 mt-8 flex flex-wrap gap-2">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white no-underline hover:bg-white/10">
                {s.title}
              </a>
            ))}
          </nav>
          <div className="rise d4 mt-14">
            <CorridorMap />
          </div>
        </div>
      </section>

      <section className="section-tight bg-[var(--cream)]">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {guestQuotes.map((r) => (
            <figure key={r.name} className="reveal card p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brick)]">Guests on the location</p>
              <blockquote className="display mt-3 text-xl leading-snug">“{r.text}”</blockquote>
              <figcaption className="mt-4 text-sm text-[var(--muted)]">
                <span className="font-semibold text-ink">{r.name}</span>{r.from ? ` · ${r.from}` : ""} · {r.platform}, {r.date}
              </figcaption>
            </figure>
          ))}
          <figure className="reveal card border-[var(--honey)] p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brick)]">A guest&apos;s tip</p>
            <blockquote className="display mt-3 text-xl leading-snug">“{GUEST_TIP.text}”</blockquote>
            <figcaption className="mt-4 text-sm text-[var(--muted)]">{GUEST_TIP.who}</figcaption>
          </figure>
        </div>
      </section>

      {SECTIONS.map((s, k) => (
        <section key={s.id} id={s.id} className={`section-tight ${k % 2 ? "bg-[var(--cream)]" : ""}`}>
          <div className="wrap">
            <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--forest)] text-white">
                  <s.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h2 className="h2 !text-[clamp(1.9rem,3.4vw,2.8rem)]">{s.title}</h2>
                  <p className="mt-2 text-[var(--muted)]">{s.sub}</p>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.list.map((p, i) => (
                <div key={p.name} className="reveal">
                  <PlaceCard p={p} rank={s.ranked ? i + 1 : undefined} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="section-tight">
        <div className="wrap-narrow text-center">
          <p className="text-sm text-[var(--muted)]">
            Ratings: Google, checked {RATINGS_CHECKED}. Drive times are estimates without traffic — Woodruff Road can be busy at
            rush hour and on weekends. Tap any card to open it in Google Maps.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/greenville" className="btn btn-outline">
              Explore downtown Greenville <ArrowRight className="h-4 w-4" />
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
