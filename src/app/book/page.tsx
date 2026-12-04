import type { Metadata } from "next";
import { ShieldCheck, CalendarCheck, KeyRound, Star } from "lucide-react";
import { AvailabilityCalendar } from "@/components/availability-calendar";
import { PriceInfo } from "@/components/price-info";
import { Faq } from "@/components/faq";
import { RATINGS, BOOKING, FACTS, SITE } from "@/data/property";
import { responsive } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Book Your Stay — Prices, Availability, Airbnb & Vrbo",
  description: "Check availability and sample prices for B5 Home Greenville, then book on Airbnb or Vrbo with your dates pre-filled. Check-in 4 PM, check-out 10 AM, sleeps 6.",
  alternates: { canonical: "/book" },
};

export default function Book() {
  return (
    <>
      <section id="top" className="bg-[var(--cream)] pb-16 pt-[calc(var(--header-h)+56px)] md:pb-24">
        <div className="wrap">
          <div className="max-w-3xl">
            <p className="eyebrow rise">Book your stay</p>
            <h1 className="display rise d1 mt-5 text-[clamp(2.6rem,6vw,5rem)] text-balance">
              Check availability <em>and prices.</em>
            </h1>
            <p className="lead rise d2 mt-6 max-w-2xl">
              Pick your dates below. You then see the exact total and pay securely on Airbnb or Vrbo, with your dates
              already filled in.
            </p>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
            <div className="rise d3">
              <AvailabilityCalendar />
              <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                {[
                  { r: RATINGS.airbnb, href: BOOKING.airbnbReviews, extra: "Superhost" },
                  { r: RATINGS.vrbo, href: BOOKING.vrboReviews, extra: "Premier Host" },
                ].map(({ r, href, extra }) => (
                  <a key={r.platform} href={href} target="_blank" rel="noopener" className="card flex items-center justify-between gap-3 px-5 py-4 no-underline hover:shadow-[var(--shadow-lift)]">
                    <span className="font-semibold">{r.platform}</span>
                    <span className="flex items-center gap-1.5 text-[var(--muted)]">
                      <Star className="h-4 w-4 fill-[var(--honey)] text-[var(--honey)]" aria-hidden />
                      <span className="font-semibold text-ink">{r.score}</span> / {r.outOf} · {r.count} reviews · {extra}
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <aside className="rise d4 space-y-5">
              <div className="card flex items-center gap-4 p-4">
                <img src="/images/house/800/01-b5home-greenville-screened-porch-lounge-dining.webp" alt="" className="h-20 w-24 shrink-0 rounded-xl object-cover" />
                <div>
                  <p className="font-semibold">B5 Home Greenville</p>
                  <p className="text-sm text-[var(--muted)]">3 bedrooms · 2 baths · sleeps 6 · screened porch</p>
                </div>
              </div>
              <PriceInfo />
              <div className="card p-5">
                <p className="font-semibold">Your hosts: Dirk & Laura</p>
                <p className="mt-1 text-sm text-[var(--muted)]">Superhost · 6 years hosting · Laura manages the home locally</p>
                <p className="mt-3 text-sm italic text-ink">“Everything was excellent! So cozy, in an excellent location. We will definitely stay again!”</p>
                <p className="mt-1 text-xs text-[var(--muted)]">Jeanne H. · Vrbo, Nov 2026</p>
              </div>
              <p className="px-1 text-sm text-[var(--muted)]">
                Questions or a longer stay? Email <a href={`mailto:${SITE.email}`} className="font-semibold text-ink">{SITE.email}</a>. We usually reply within a few hours.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap grid gap-8 sm:grid-cols-3">
          {[
            { icon: CalendarCheck, t: "Your dates carry over", s: "Pick check-in and check-out here; Airbnb or Vrbo opens with the same dates and shows the exact total." },
            { icon: ShieldCheck, t: "Secure payment", s: "You pay on Airbnb or Vrbo, protected by their guest guarantees and support." },
            { icon: KeyRound, t: "Easy arrival", s: `Self check-in from ${FACTS.checkIn} with a smart lock. Your code arrives before your stay.` },
          ].map((f) => (
            <div key={f.t} className="reveal">
              <f.icon className="h-7 w-7 text-[var(--brick)]" strokeWidth={1.6} aria-hidden />
              <h2 className="mt-4 text-lg font-semibold">{f.t}</h2>
              <p className="mt-2 text-[0.95rem] text-[var(--muted)]">{f.s}</p>
            </div>
          ))}
        </div>
      </section>


      <section id="faq" className="section scroll-mt-24 bg-[var(--cream)]">
        <div className="wrap-narrow">
          <p className="eyebrow reveal mx-auto flex w-fit">Good to know</p>
          <h2 className="h2 reveal mt-4 text-center">House rules & FAQ</h2>
          <ul className="reveal mt-10 grid gap-3 text-[0.97rem] sm:grid-cols-2">
            {[`Check-in from ${FACTS.checkIn}`, `Check-out by ${FACTS.checkOut}`, `Up to ${FACTS.guests} guests`, "Quiet hours 10 PM – 7 AM", "No pets", "No smoking, vaping or e-cigarettes", "No parties or events"].map((r) => (
              <li key={r} className="card px-5 py-3">{r}</li>
            ))}
            <li className="card px-5 py-3">Signed rental agreement, ID check and deposit or $50 waiver after booking (local rules)</li>
          </ul>
          <div className="reveal mt-12">
            <Faq />
          </div>
        </div>
      </section>
      <section className="relative isolate flex h-[48vh] min-h-[300px] items-center overflow-hidden">
        <img {...responsive("/images/house/1600/05-b5home-greenville-front-view-house-and-lawn.webp")} alt="The house from the front with its big lawn" className="absolute inset-0 -z-10 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(12,22,16,.8)_0%,rgba(12,22,16,.45)_55%,rgba(12,22,16,.2)_100%)]" />
        <div className="wrap">
          <p className="display text-4xl text-white md:text-6xl">See you in <em>Greenville.</em></p>
          <a href="#top" className="btn btn-primary mt-8">Back to the calendar</a>
        </div>
      </section>
    </>
  );
}
