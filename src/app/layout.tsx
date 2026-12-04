import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileBookBar } from "@/components/mobile-book-bar";
import { RevealObserver } from "@/components/reveal-observer";
import { ClickTracker } from "@/components/click-tracker";
import { SITE, BOOKING, RATINGS, COMBINED, FACTS, AMENITIES } from "@/data/property";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1f3a2c",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "B5 Home Greenville | 3-Bedroom Vacation Home with Screened Porch, Greenville SC",
    template: "%s | B5 Home Greenville",
  },
  description: `Quiet 3-bedroom vacation home in Greenville, SC with the screened porch guests rave about. ${COMBINED.reviews} reviews · ${RATINGS.airbnb.score}★ on Airbnb · ${RATINGS.vrbo.score}/10 on Vrbo. 2 min to Woodruff Road, 15 min to downtown.`,
  alternates: { canonical: "/" },
  openGraph: {
    title: "B5 Home Greenville — the porch guests write home about",
    description: `3 bedrooms, 2 baths, sleeps 6. ${COMBINED.reviews} guest reviews, ${COMBINED.perfectPct}% perfect scores. Book on Airbnb or Vrbo.`,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/house/og-porch-1200x630.jpg", width: 1200, height: 630, alt: "Screened porch of B5 Home Greenville" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

// Ratings stay visible on the page, but are NOT marked up: Google's review-snippet rules forbid
// ratings collected on other sites (Airbnb, Vrbo) in a business's own structured data.
const jsonLd = {
  "@context": "https://schema.org",
  // LodgingBusiness, not VacationRental: Google's VacationRental type requires exact coordinates
  // and is meant for listing partners with a feed; we do not publish the exact location.
  "@type": "LodgingBusiness",
  "@id": `${SITE.url}/#home`,
  name: SITE.name,
  url: SITE.url,
  description: "3-bedroom, 2-bath vacation home with a screened porch on a quiet cul-de-sac in Greenville, South Carolina.",
  image: [`${SITE.url}/images/house/1600/01-b5home-greenville-screened-porch-lounge-dining.webp`],
  address: { "@type": "PostalAddress", addressLocality: "Greenville", addressRegion: "SC", postalCode: "29607", addressCountry: "US" },
  containsPlace: {
    "@type": "Accommodation",
    numberOfBedrooms: FACTS.bedrooms,
    numberOfBathroomsTotal: FACTS.baths,
    occupancy: { "@type": "QuantitativeValue", maxValue: FACTS.guests },
  },
  checkinTime: "16:00",
  checkoutTime: "10:00",
  petsAllowed: false,
  amenityFeature: AMENITIES.flatMap((g) => g.items).map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  email: SITE.email,
  sameAs: [BOOKING.airbnb, BOOKING.vrbo],
};

// Tells Google which name to show for the site in search results.
const siteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: SITE.name,
  alternateName: ["B5 Home", "B5 Homes"],
  url: `${SITE.url}/`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${instrument.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <ClickTracker />
        <RevealObserver />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileBookBar />
      </body>
    </html>
  );
}
