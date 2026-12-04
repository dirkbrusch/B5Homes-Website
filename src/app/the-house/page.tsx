import type { Metadata } from "next";
import Link from "@/components/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Gallery } from "@/components/gallery";
import { VideoTour } from "@/components/video-tour";
import { PHOTOS, GALLERY, img } from "@/data/photos";
import { AMENITIES, FACTS, BOOKING } from "@/data/property";

export const metadata: Metadata = {
  title: "The House — Photos, Bedrooms & Amenities",
  description: "Tour B5 Home Greenville room by room: screened porch, living room, kitchen, three bedrooms, two baths and a wooded backyard. 24 photos and a video walk-through.",
  alternates: { canonical: "/the-house" },
};

const BEDROOMS = [
  { photo: PHOTOS[3], name: "Primary bedroom", bed: "King bed", note: "Dresser, armchair and a reading corner by the window" },
  { photo: PHOTOS[12], name: "Bedroom two", bed: "Queen bed", note: "Nightstands on both sides, large window" },
  { photo: PHOTOS[13], name: "Bedroom three", bed: "Queen bed", note: "Room for a third couple or two kids" },
];

export default function TheHouse() {
  return (
    <>
      <PageHero
        eyebrow="The house"
        title={
          <>
            Room by room, <em>porch first.</em>
          </>
        }
        lead={`${FACTS.bedrooms} bedrooms · ${FACTS.baths} baths · sleeps ${FACTS.guests} · single level · ${FACTS.lot}.`}
        image="/images/house/hero-porch-2025.webp"
        alt="The screened porch with lounge sofas, dining table and string lights"
      >
        <a href="#gallery" className="btn btn-light">
          View all {GALLERY.length} photos
        </a>
      </PageHero>

      {/* Overview */}
      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal">
            <p className="eyebrow">The space</p>
            <h2 className="h2 mt-4">
              Bright rooms inside, green on every side.
            </h2>
            <div className="prose-b5 lead mt-7">
              <p>
                You enter from a covered front porch into an open living area with a large sectional, smart TV and electric
                fireplace. The kitchen has stainless steel appliances, an island and everything you need to cook, from
                pans and spices to a Keurig coffee station.
              </p>
              <p>
                Then the French doors. They open onto the screened porch, the room guests mention more than any other: a
                lounge corner, a dining table, string lights and ceiling fans. Just beyond the screen: woods, a small
                garden waterfall and birdsong.
              </p>
              <p>
                Three separate bedrooms, two full baths, a desk with monitor for remote work and a washer and dryer make
                longer stays easy. Out back there is a playground with slide and swing; out front, a quiet cul-de-sac.
              </p>
            </div>
          </div>
          <div className="reveal">
            <VideoTour />
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 text-sm">
              {[
                ["Check-in", `from ${FACTS.checkIn}, self check-in`],
                ["Check-out", `by ${FACTS.checkOut}`],
                ["Beds", FACTS.beds],
                ["Internet", FACTS.wifi],
                ["Parking", FACTS.parking],
                ["Access", FACTS.level],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-[var(--line)] pt-3">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">{k}</dt>
                  <dd className="mt-1 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="pb-[clamp(72px,10vw,140px)]">
        <div className="wrap">
          <div className="reveal mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Photo tour</p>
              <h2 className="h2 mt-4">Every room, inside and out.</h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--muted)]">Tap any photo to view it full screen. Swipe or use the arrow keys to move through the house.</p>
          </div>
          <Gallery />
        </div>
      </section>

      {/* Bedrooms */}
      <section className="section bg-[var(--cream)]">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <p className="eyebrow">Where you&apos;ll sleep</p>
            <h2 className="h2 mt-4">
              Three bedrooms. <em>Nobody on the sofa.</em>
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {BEDROOMS.map((b) => (
              <article key={b.name} className="reveal card overflow-hidden">
                <img src={img(b.photo, 800)} alt={b.photo.caption} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="p-6">
                  <p className="chip-soft">{b.bed}</p>
                  <h3 className="h3 mt-3">{b.name}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{b.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="section">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <p className="eyebrow">Amenities</p>
            <h2 className="h2 mt-4">
              Everything&apos;s here, <em>down to the spices.</em>
            </h2>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {AMENITIES.map((g, gi) => (
              <div key={g.group} className={`reveal ${gi >= 2 ? "max-sm:hidden" : ""}`}>
                <h3 className="h3 border-b border-[var(--line)] pb-3">{g.group}</h3>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[0.97rem]">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--moss)]" aria-hidden />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <details className="mt-8 sm:hidden">
            <summary className="btn btn-outline w-full list-none [&::-webkit-details-marker]:hidden">Show all amenities</summary>
            <div className="mt-8 grid gap-y-10">
              {AMENITIES.slice(2).map((g) => (
                <div key={g.group}>
                  <h3 className="h3 border-b border-[var(--line)] pb-3">{g.group}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-3 text-[0.97rem]">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--moss)]" aria-hidden />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
          <div className="reveal mt-16 flex flex-wrap items-center gap-4 rounded-[20px] bg-[var(--forest)] p-8 text-white md:p-10">
            <p className="display mr-auto text-2xl md:text-3xl">Ready to see your dates?</p>
            <Link href="/book" className="btn btn-primary">
              Check availability <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={BOOKING.airbnb} target="_blank" rel="noopener" className="btn btn-light">Airbnb</a>
            <a href={BOOKING.vrbo} target="_blank" rel="noopener" className="btn btn-light">Vrbo</a>
          </div>
        </div>
      </section>
    </>
  );
}
