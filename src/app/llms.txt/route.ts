import { SITE, BOOKING, FACTS, RATINGS, COMBINED, AMENITIES, FAQ, HOST, PRICE_TEASER, PRICES_CHECKED, CANCELLATION, HOUSE_RULES } from "@/data/property";
import { NAV } from "@/data/nav";

// Wird beim Build aus src/data/property.ts erzeugt (eine Quelle der Wahrheit) –
// ersetzt die alte public/llms.txt vom März 2026, die der neuen Seite widersprach.
export const dynamic = "force-static";

export function GET() {
  const pages = [{ href: "/", label: "Home" }, ...NAV.filter((n) => !n.href.includes("#")), { href: "/book", label: "Book your stay" }, { href: "/contact", label: "Contact" }];
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${FACTS.bedrooms}-bedroom, ${FACTS.baths}-bath vacation home with a screened porch on a quiet cul-de-sac in ${SITE.city}. ${FACTS.toWoodruff} to Woodruff Road, ${FACTS.toDowntown} to downtown Greenville. Booked through Airbnb and Vrbo.`,
    "",
    "## Property",
    "",
    `- Bedrooms: ${FACTS.bedrooms} (${FACTS.beds})`,
    `- Bathrooms: ${FACTS.baths}`,
    `- Sleeps: ${FACTS.guests}`,
    `- Lot: ${FACTS.lot}`,
    `- Layout: ${FACTS.level}`,
    `- Internet: ${FACTS.wifi}`,
    `- Parking: ${FACTS.parking}`,
    `- Check-in: ${FACTS.checkIn} · Check-out: ${FACTS.checkOut}`,
    `- Location: Greenville, SC 29607`,
    `- Distances: Woodruff Road ${FACTS.toWoodruff}, downtown Greenville ${FACTS.toDowntown}, GSP airport ${FACTS.toAirport}`,
    "",
    "## House rules",
    "",
    `- Up to ${FACTS.guests} guests`,
    ...HOUSE_RULES.map((r) => `- ${r}`),
    "",
    `## Ratings (as shown on the platforms, ${SITE.ratingsCheckedOn})`,
    "",
    `- Airbnb: ${RATINGS.airbnb.score} / ${RATINGS.airbnb.outOf} from ${RATINGS.airbnb.count} reviews · ${RATINGS.airbnb.badges.join(" · ")}`,
    `- Vrbo: ${RATINGS.vrbo.score} / ${RATINGS.vrbo.outOf} from ${RATINGS.vrbo.count} verified reviews`,
    `- Combined: ${COMBINED.reviews} reviews, ${COMBINED.perfectPct}% perfect scores`,
    "",
    "## Prices",
    "",
    `- ${PRICE_TEASER} (checked ${PRICES_CHECKED})`,
    `- ${CANCELLATION}`,
    "",
    "## Amenities",
    "",
    ...AMENITIES.map((g) => `- ${g.group}: ${g.items.join("; ")}`),
    "",
    "## Booking",
    "",
    `- Airbnb: ${BOOKING.airbnb}`,
    `- Vrbo: ${BOOKING.vrbo}`,
    `- Hosts: ${HOST.name} and ${HOST.coHost}, responding ${HOST.responseTime}`,
    `- Email: ${SITE.email}`,
    "",
    "## Pages",
    "",
    ...pages.map((p) => `- [${p.label}](${SITE.url}${p.href === "/" ? "/" : p.href})`),
    "",
    "## Frequently asked questions",
    "",
    ...FAQ.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
