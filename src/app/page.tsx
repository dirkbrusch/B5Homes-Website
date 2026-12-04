import Link from "@/components/link";
import { ArrowRight, BedDouble, Bath, Users, Wifi, KeyRound, Car, Coffee, Trees, MapPin, Clock, MessageCircle } from "lucide-react";
import { PhotoCarousel } from "@/components/photo-carousel";
import { QuoteRotator } from "@/components/quote-rotator";
import { ReviewWall } from "@/components/review-wall";
import { VideoTour } from "@/components/video-tour";
import { AvailabilityCalendar } from "@/components/availability-calendar";
import { PlatformCard } from "@/components/rating-blocks";
import { Faq } from "@/components/faq";
import { CAROUSEL, PHOTOS, GALLERY, img } from "@/data/photos";
import { RATINGS, COMBINED, REVIEWS, BOOKING, FACTS, HOST, SITE } from "@/data/property";
import { PriceInfo } from "@/components/price-info";
import { responsive } from "@/lib/utils";

const featured = REVIEWS.filter((r) => r.featured);

const SNIPPETS = [
  "“…that porch is a little slice of heaven!!”",
  "“…the feeling of being in a cabin in the woods.”",
  "“We spent all our time out there.”",
  "“We actually didn't want to leave!”",
  "“We heard owls calling each other…”",
  "“…it was worth every penny!”",
];

const QUICK = [
  { icon: BedDouble, label: "3 bedrooms", sub: FACTS.beds },
  { icon: Bath, label: "2 full baths", sub: "tub + walk-in shower" },
  { icon: Users, label: "Sleeps 6", sub: "single-level home" },
  { icon: Wifi, label: "Work-ready", sub: "100+ Mbps Wi-Fi · desk & monitor", href: "#work" },
  { icon: KeyRound, label: "Self check-in", sub: `from ${FACTS.checkIn}` },
  { icon: Car, label: "Free parking", sub: "driveway for 2 cars + street" },
];

const NEAR = [
  { place: "Woodruff Road", time: "2 min" },
  { place: "Groceries & restaurants (Trader Joe's, Costco, Publix and more)", time: "5–8 min" },
  { place: "Patewood Medical Campus & Pelham Road offices", time: "about 10 min" },
  { place: "GSP International Airport", time: "12–15 min" },
  { place: "Downtown Main Street & Falls Park", time: "15 min" },
  { place: "Paris Mountain State Park", time: "25 min" },
  { place: "Blue Ridge foothills (Caesars Head)", time: "50 min" },
];

export default function Home() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[var(--forest)] text-white">
        <img
          {...responsive("/images/house/hero-porch-2025.webp")}
          alt="The screened porch: lounge sofas, dining table, string lights and woods on every side"
          className="hero-zoom absolute inset-0 -z-10 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,26,20,.4)_0%,rgba(15,26,20,0)_30%,rgba(15,26,20,.25)_65%,rgba(15,26,20,.8)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(12,22,16,.72)_0%,rgba(12,22,16,.38)_45%,rgba(12,22,16,0)_70%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(12,22,16,0)_15%,rgba(12,22,16,.72)_45%,rgba(12,22,16,.9)_100%)] sm:hidden" />

        <div className="wrap grid w-full gap-10 pb-10 pt-28 md:pb-14 lg:grid-cols-[1.75fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow rise !text-white/90 [text-shadow:0_1px_2px_rgba(0,0,0,.5)]">Greenville, South Carolina</p>
            <h1 className="display rise d1 mt-5 text-[clamp(2.4rem,min(4.5vw,9vh),4.6rem)] leading-[1.04]">
              The porch <br />guests <em>write home</em>&nbsp;about.
            </h1>
            <p className="rise d2 mt-5 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
              A quiet three-bedroom home with a screened porch among the trees, fifteen minutes from downtown Greenville.
            </p>
            <div className="rise d3 mt-8 flex flex-wrap gap-3">
              <Link href="/book" className="btn btn-primary">
                Check availability <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#tour" className="btn btn-ghost-light">
                Watch the 72-second tour
              </a>
            </div>
            <p className="rise d3 mt-5 max-w-xl text-[0.95rem] text-white [text-shadow:0_1px_3px_rgba(0,0,0,.8)] max-sm:hidden">
              <span className="mr-2 inline-block rounded-full bg-white/95 px-3 py-1 font-semibold text-ink [text-shadow:none]">About $187–$214 a night</span>
              for 2–3 nights, all fees included · two weeks about $123 a night · you book and pay on Airbnb or Vrbo.{" "}
              <a href="#work" className="font-semibold underline decoration-[var(--honey)] underline-offset-4">Here for work?</a>
            </p>
            <p className="rise d3 mt-4 text-sm text-white [text-shadow:0_1px_3px_rgba(0,0,0,.8)] sm:hidden">About $187–$214 a night for 2–3 nights, all fees included · two weeks about $123 a night · book on Airbnb or Vrbo · <a href="#work" className="font-semibold underline decoration-[var(--honey)] underline-offset-4">Here for work?</a></p>
            <div className="rise d4 mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
              <a href={BOOKING.airbnbReviews} target="_blank" rel="noopener" className="flex items-center gap-3 no-underline">
                <span className="display text-3xl">{RATINGS.airbnb.score}</span>
                <span className="leading-tight text-white/80">
                  <span className="stars on-dark" role="img" aria-label="5 out of 5 stars">★★★★★</span>
                  <br />
                  Airbnb · {RATINGS.airbnb.count} reviews · Superhost
                </span>
              </a>
              <span className="hidden h-10 w-px bg-white/25 sm:block" />
              <a href={BOOKING.vrboReviews} target="_blank" rel="noopener" className="flex items-center gap-3 no-underline">
                <span className="display text-3xl">{RATINGS.vrbo.score}</span>
                <span className="leading-tight text-white/80">
                  <span className="font-semibold text-white">out of 10 · Top 10% in the area</span>
                  <br />
                  Vrbo · {RATINGS.vrbo.count} verified reviews
                </span>
              </a>
            </div>
          </div>

          <div className="rise d5 hidden justify-self-end lg:block">
            <div className="w-[380px] rounded-[20px] bg-[rgba(251,248,241,.96)] p-6 text-ink shadow-[var(--shadow-lift)]">
              <QuoteRotator reviews={featured} />
            </div>
          </div>
        </div>
      </section>

      {/* ── SNIPPET MARQUEE ─────────────────────────────── */}
      <div className="marquee overflow-hidden border-b border-[var(--line)] bg-[var(--cream)] py-5" aria-label="What guests say">
        <div className="marquee-track">
          {[...SNIPPETS, ...SNIPPETS].map((s, k) => (
            <span key={k} className="display flex items-center whitespace-nowrap px-8 text-xl italic text-[var(--forest)] md:text-2xl" aria-hidden={k >= SNIPPETS.length}>
              {s}
              <span className="ml-16 text-[var(--honey)]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── QUICK FACTS ─────────────────────────────────── */}
      <section className="section-tight">
        <div className="wrap">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
            {QUICK.map((q) => (
              <li key={q.label} className="reveal">
                <q.icon className="h-6 w-6 text-[var(--brick)]" aria-hidden strokeWidth={1.6} />
                <p className="mt-3 font-semibold">{"href" in q && q.href ? <a href={q.href} className="underline decoration-[var(--honey)] decoration-2 underline-offset-4">{q.label}</a> : q.label}</p>
                <p className="text-sm text-[var(--muted)]">{q.sub}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CAROUSEL ─────────────────────────────────────── */}
      <section className="pb-[clamp(72px,10vw,140px)]" id="photos">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="reveal max-w-2xl">
              <p className="eyebrow">Take a look around</p>
              <h2 className="h2 mt-4">
                Start on the porch. <em>Then step inside.</em>
              </h2>
            </div>
            <Link href="/the-house" className="link-arrow reveal">
              See all {GALLERY.length} photos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="reveal">
            <PhotoCarousel photos={CAROUSEL} />
          </div>
        </div>
      </section>

      {/* ── STORY ────────────────────────────────────────── */}
      <section className="section bg-[var(--cream)]">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal relative order-2 lg:order-1">
            <div className="grid grid-cols-5 gap-4">
              <img src={img(PHOTOS[1], 800)} alt="Living room with large sectional sofa" className="col-span-5 aspect-[4/3] w-full rounded-[18px] object-cover shadow-[var(--shadow-soft)] sm:col-span-3 sm:aspect-[4/5]" loading="lazy" />
              <div className="hidden flex-col gap-4 sm:col-span-2 sm:flex">
                <img src={img(PHOTOS[17], 800)} alt="French doors open from the living room onto the screened porch" className="aspect-[3/4] w-full rounded-[18px] object-cover shadow-[var(--shadow-soft)]" loading="lazy" />
                <img src={img(PHOTOS[20], 800)} alt="Covered front porch at the entrance" className="w-full flex-1 rounded-[18px] object-cover shadow-[var(--shadow-soft)]" loading="lazy" />
              </div>
            </div>
          </div>
          <div className="reveal order-1 lg:order-2">
            <p className="eyebrow">Why guests love it</p>
            <h2 className="h2 mt-4">
              Mornings here start <em>on the porch.</em>
            </h2>
            <div className="prose-b5 lead mt-7">
              <p>
                Take a warm cup from the coffee station out to the screened porch: the trickle of the little garden
                waterfall, birdsong, and trees on every side. Guests have spotted deer and chipmunks, and heard owls calling at
                night.
              </p>
              <p>
                Inside, the home is bright and on one level: a big sectional for movie nights, a kitchen stocked for real
                cooking, three separate bedrooms and two full baths. The French doors open straight onto the porch,
                which quickly becomes everyone&apos;s living room.
              </p>
              <p>
                And when you want the city, it is close. Grocery stores and restaurants are five to eight minutes away,
                downtown Greenville and Falls Park about fifteen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── VIDEO ────────────────────────────────────────── */}
      <section id="tour" className="bg-[var(--cream)] pb-[clamp(72px,10vw,140px)]">
        <div className="wrap">
          <div className="reveal mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">Video tour</p>
            <h2 className="h2 mt-4">
              From the front door <em>to the porch.</em>
            </h2>
          </div>
          <div className="reveal mx-auto max-w-5xl">
            <VideoTour />
          </div>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────── */}
      <section id="reviews" className="section bg-forest-grain grain overflow-hidden">
        <div className="wrap">
          <div className="max-w-3xl">
            <div className="reveal">
              <p className="eyebrow on-dark">Guest reviews</p>
              <h2 className="h2 mt-4 text-white">
                {COMBINED.reviews} reviews. <em className="text-[var(--honey)]">{COMBINED.perfectPct}% perfect scores.</em>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
                Since 2020, on two platforms. &ldquo;Perfect&rdquo; means 5 of 5 stars on Airbnb or 10 of 10 on Vrbo; figures as shown
                on both sites, November 2026.
              </p>
            </div>
          </div>

          {/* featured quote */}
          <figure className="reveal mx-auto mt-20 max-w-4xl text-center">
            <span className="quote-mark block" aria-hidden>“</span>
            <blockquote className="display mt-2 text-[clamp(1.7rem,3.4vw,2.9rem)] leading-[1.18] text-white">
              This home was the most immaculate lodging I have seen. Nicely appointed, everything was provided, and the
              screened porch was a delight!
            </blockquote>
            <figcaption className="mt-6 text-white/80">
              <span className="font-semibold text-white">Linda T.</span> · 7 nights · Vrbo, October 2026
            </figcaption>
          </figure>

          <div className="mt-20 grid gap-6 lg:grid-cols-2">
            <div className="reveal [&>div]:h-full">
              <PlatformCard r={RATINGS.airbnb} href={BOOKING.airbnbReviews} color="#ffc2c4" />
            </div>
            <div className="reveal [&>div]:h-full">
              <PlatformCard r={RATINGS.vrbo} href={BOOKING.vrboReviews} color="#c3d4ff" />
            </div>
          </div>

        </div>
      </section>

      <section className="section bg-[var(--paper)]">
        <div className="wrap">
          <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">In their own words</p>
              <h2 className="h2 mt-4">
                What guests wrote after they left.
              </h2>
              <p className="lead mt-4">Newest first. Filter by what matters to you. Quotes are verbatim; some are shortened.</p>
            </div>
            <div className="flex gap-3">
              <a href={BOOKING.airbnbReviews} target="_blank" rel="noopener" className="link-arrow">All Airbnb reviews</a>
              <a href={BOOKING.vrboReviews} target="_blank" rel="noopener" className="link-arrow">All Vrbo reviews</a>
            </div>
          </div>
          <ReviewWall />
        </div>
      </section>


      {/* ── LOCATION ─────────────────────────────────────── */}
      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div className="reveal">
            <p className="eyebrow">Location</p>
            <h2 className="h2 mt-4">
              Owls out back. <em>Trader Joe&apos;s five minutes away.</em>
            </h2>
            <p className="lead mt-6">
              The home sits at the end of a peaceful street in east Greenville and backs onto trees. Woodruff Road, the
              area&apos;s main shopping and dining street, is around the corner.
            </p>
            <ul className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {NEAR.map((n) => (
                <li key={n.place} className="flex items-center justify-between gap-4 py-3.5">
                  <span className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-[var(--brick)]" aria-hidden />
                    {n.place}
                  </span>
                  <span className="shrink-0 font-semibold tabular">{n.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-[var(--muted)]">Approximate drive times without traffic; allow extra time on Woodruff Road at rush hour.</p>
          </div>
          <div className="grid grid-cols-2 content-start gap-3 sm:gap-5">
            {[
              { href: "/neighborhood", t: "The neighborhood", s: "Groceries, shops & restaurants on Woodruff Road", src: img(PHOTOS[4], 800) },
              { href: "/greenville", t: "Greenville & events", s: "Falls Park, Main Street & what's on in 2027", src: "/images/area/liberty-bridge-dxr-800.webp" },
              { href: "/things-to-do", t: "Things to do", s: "Waterfalls, mountain trails & day trips", src: "/images/area/caesars-head-800.webp" },
              { href: "/the-house", t: "The house", s: `All ${GALLERY.length} photos, room by room`, src: img(PHOTOS[1], 800) },
            ].map((c) => (
              <Link key={c.href} href={c.href} className="reveal group relative block aspect-[3/4] overflow-hidden rounded-[20px] text-white no-underline shadow-[var(--shadow-soft)] sm:aspect-[4/5]">
                <img src={c.src} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                  <span className="display block text-xl sm:text-2xl">{c.t}</span>
                  <span className="mt-1 hidden text-sm text-white/85 sm:block">{c.s}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--honey)]">
                    Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            ))}
            <div id="work" className="col-span-2 scroll-mt-28 rounded-[18px] border border-[var(--line)] bg-white p-6">
              <p className="font-semibold">Staying for work?</p>
              <ul className="mt-3 space-y-2 text-[0.95rem] text-[var(--muted)]">
                <li>· 100+ Mbps Wi-Fi; desk, monitor and office chair in the living area</li>
                <li>· Patewood Medical Campus and Pelham Road offices about 10 minutes away</li>
                <li>· Two weeks in January 2027: $1,719 on Vrbo, all fees and the weekly discount included</li>
                <li>· Washer, dryer and a full kitchen; receipts and invoices from Airbnb or Vrbo</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── AVAILABILITY ─────────────────────────────────── */}
      <section id="availability" className="section bg-[var(--cream)]">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div className="reveal order-2 lg:order-1">
            <p className="eyebrow max-lg:hidden">Availability</p>
            <h2 className="h2 mt-4 max-lg:hidden">
              Which nights are you thinking?
            </h2>
            <p className="lead mt-6 max-lg:hidden">
              Choose check-in and check-out here, and we hand you to Airbnb or Vrbo with your dates already filled in. Same
              home, same hosts. Use the platform you trust.
            </p>
            <div className="mt-10 max-lg:mt-0">
              <PriceInfo />
            </div>
          </div>
          <div className="reveal order-1 lg:order-2">
            <div className="mb-6 lg:hidden">
              <p className="eyebrow">Availability</p>
              <h2 className="h2 mt-4">Which nights are you thinking?</h2>
            </div>
            <AvailabilityCalendar />
            <div className="card mt-6 p-6">
              <div className="flex items-center gap-4">
                <span className="display grid h-14 w-14 shrink-0 place-items-center whitespace-nowrap rounded-full bg-[var(--forest)] text-base text-white" aria-hidden>
                  D<span className="text-[var(--honey)]">&</span>L
                </span>
                <div>
                  <p className="font-semibold">Your hosts: {HOST.name} & {HOST.coHost}</p>
                  <p className="text-sm text-[var(--muted)]">Superhost · {HOST.years} years hosting · {HOST.coHost} manages the home locally</p>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm">
                <li className="flex items-center gap-3"><Clock className="h-4 w-4 text-[var(--brick)]" aria-hidden /> On Airbnb: responds {HOST.responseTime}, 100% response rate</li>
                <li className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-[var(--brick)]" aria-hidden /> Communication rated 5.0 / 5</li>
                <li className="flex items-center gap-3"><Coffee className="h-4 w-4 text-[var(--brick)]" aria-hidden /> Local guidebook with our favorite spots</li>
                <li className="flex items-center gap-3"><Trees className="h-4 w-4 text-[var(--brick)]" aria-hidden /> Quiet hours 10 PM – 8 AM</li>
              </ul>
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Longer stay at B5 Home")}`} className="link-arrow mt-5 text-sm">
                Staying a month or more? Email us; we set it up on Airbnb or Vrbo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className="section">
        <div className="wrap-narrow">
          <div className="reveal text-center">
            <p className="eyebrow">Good to know</p>
            <h2 className="h2 mt-4">Before you book</h2>
          </div>
          <div className="reveal mt-12">
            <Faq pick={[1, 3, 2]} />
            <p className="mt-6 text-center">
              <Link href="/book#faq" className="link-arrow">
                More answers <ArrowRight className="h-4 w-4" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden py-28 text-white md:py-40">
        <img {...responsive(img(PHOTOS[21], 1600))} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 -z-10 bg-[rgba(15,26,20,.62)]" />
        <div className="wrap-narrow text-center">
          <h2 className="display reveal text-[clamp(2.4rem,5.5vw,4.6rem)] text-balance">
            Want this porch <em>for a weekend?</em>
          </h2>
          <div className="reveal mx-auto mt-10 grid max-w-md grid-cols-2 gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center">
            <Link href="/book" className="btn btn-primary col-span-2">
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
