/**
 * Area guide data. Researched 20 Nov 2026.
 * - Google ratings: read from Google Search business panels on 20 Nov 2026.
 * - Drive times: estimates without traffic (OSRM routing / map distance).
 * - Events: "confirmed" = 2027 date published by the organizer;
 *           "expected" = recurring event, 2027 dates not yet announced.
 */

export const RATINGS_CHECKED = "November 2026";

export type Place = {
  name: string;
  what: string;
  address: string;
  rating?: number;
  reviews?: string;
  drive: string;
  tag?: string;
  url?: string;
};

export const SHOPPING: Place[] = [
  { name: "Haywood Mall", what: "South Carolina's largest indoor mall — about 125 stores incl. Apple, Macy's, Belk and Dillard's.", address: "700 Haywood Rd", rating: 4.4, reviews: "12,510", drive: "10 min", tag: "Biggest" },
  { name: "The Shops at Greenridge", what: "Open-air lifestyle center: Best Buy, Barnes & Noble, HomeGoods, J.Crew Factory and more.", address: "1125 Woodruff Rd", rating: 4.4, reviews: "4,861", drive: "6 min" },
  { name: "Magnolia Park", what: "The corridor's largest open-air center — Costco, Regal cinema, Dave & Buster's, Nordstrom Rack and restaurants.", address: "1025 Woodruff Rd", rating: 4.4, reviews: "3,953", drive: "6 min" },
];

export const GROCERIES: Place[] = [
  { name: "Trader Joe's", what: "Snacks, flowers, wine and easy dinners.", address: "59 Woodruff Industrial Ln", rating: 4.6, reviews: "3,705", drive: "5 min", tag: "Top rated" },
  { name: "Costco", what: "Bulk shopping and gas for longer stays.", address: "1021 Woodruff Rd", rating: 4.5, reviews: "6,099", drive: "6 min" },
  { name: "Publix", what: "The South's favorite supermarket, with a deli for subs.", address: "1750 Woodruff Rd", rating: 4.5, reviews: "1,804", drive: "6 min" },
  { name: "ALDI", what: "Quick, budget-friendly grocery run.", address: "1725 Woodruff Rd", rating: 4.5, reviews: "1,291", drive: "6 min" },
  { name: "Sprouts Farmers Market", what: "Fresh produce, bulk bins and natural foods.", address: "2200 Woodruff Rd, Simpsonville", rating: 4.5, reviews: "869", drive: "8 min" },
  { name: "The Fresh Market", what: "Gourmet groceries, bakery and prepared meals.", address: "1601 Woodruff Rd", rating: 4.5, reviews: "762", drive: "6 min" },
  { name: "Whole Foods Market", what: "Organic groceries, hot bar and coffee.", address: "1140 Woodruff Rd", rating: 4.4, reviews: "2,111", drive: "6 min" },
  { name: "Target (with CVS)", what: "Everyday essentials plus a pharmacy.", address: "1112 Woodruff Rd", rating: 4.1, reviews: "1,345", drive: "6 min" },
];

export const RESTAURANTS: Place[] = [
  { name: "Metro Diner", what: "All-day breakfast and Southern comfort food.", address: "1178 Woodruff Rd", rating: 4.9, reviews: "602", drive: "6 min", tag: "New · Breakfast" },
  { name: "Giovanni's Italian Restaurant", what: "Family-run, red-sauce Italian. Dinner Tue–Sat, no reservations.", address: "1178 Woodruff Rd, Ste 4", rating: 4.7, reviews: "620", drive: "6 min", tag: "Italian" },
  { name: "Bonefish Grill", what: "Wood-grilled fish and seafood, popular for date night.", address: "1515 Woodruff Rd", rating: 4.5, reviews: "2,570", drive: "6 min", tag: "Seafood" },
  { name: "JINYA Ramen Bar", what: "Rich ramen bowls and small plates; new in Magnolia Park.", address: "1025 Woodruff Rd", rating: 4.5, reviews: "219", drive: "6 min", tag: "Japanese" },
  { name: "Firebirds Wood Fired Grill", what: "Wood-fired steaks and salmon in an upscale-casual dining room.", address: "1025 Woodruff Rd", rating: 4.4, reviews: "3,452", drive: "6 min", tag: "Steak" },
  { name: "Chuy's", what: "Lively Tex-Mex with big portions and margaritas.", address: "1034 Woodruff Rd", rating: 4.4, reviews: "2,815", drive: "6 min", tag: "Tex-Mex" },
  { name: "Lieu's Chinese Bistro", what: "Long-running local favorite with a big Cantonese and dim sum menu.", address: "1149 Woodruff Rd", rating: 4.4, reviews: "1,833", drive: "6 min", tag: "Chinese" },
  { name: "Otto Izakaya", what: "Japanese small plates and sushi, open late.", address: "15 Market Point Dr", rating: 4.3, reviews: "1,284", drive: "6 min", tag: "Izakaya" },
  { name: "City Barbeque", what: "Hickory-smoked brisket, pulled pork and classic sides.", address: "1204 Woodruff Rd", rating: 4.3, reviews: "1,106", drive: "6 min", tag: "BBQ" },
];

export const SWEETS: Place[] = [
  { name: "Kilwins", what: "Fudge, chocolate and ice cream.", address: "1143 Woodruff Rd", rating: 4.7, reviews: "311", drive: "6 min" },
  { name: "Wildflower Cupcake & Dessert Bar", what: "Cupcakes, cakes and treats.", address: "1757 Woodruff Rd", rating: 4.6, reviews: "364", drive: "6 min" },
];

export const FUN: Place[] = [
  { name: "Frankie's Fun Park", what: "Go-karts, three mini-golf courses, batting cages, laser tag and arcade — the closest fun to the house.", address: "45 Park Woodruff Dr", rating: 4.4, reviews: "4,997", drive: "4 min", tag: "Closest" },
  { name: "Big Air Trampoline Park", what: "Wall-to-wall trampolines and 55+ attractions for kids and teens.", address: "36 Park Woodruff Dr", rating: 4.7, reviews: "5,416", drive: "4 min" },
  { name: "Dave & Buster's", what: "Arcade, sports bar and restaurant in Magnolia Park.", address: "1025 Woodruff Rd", rating: 4.3, reviews: "4,088", drive: "6 min" },
  { name: "Regal Hollywood & RPX", what: "20-screen cinema with the premium RPX format.", address: "1029 Woodruff Rd", rating: 4.2, reviews: "3,813", drive: "6 min" },
  { name: "Topgolf Greenville", what: "Three-level driving range with bays, food and drinks.", address: "201 Clifton Ct", rating: 4.5, reviews: "1,769", drive: "10 min" },
];

/** Schematic corridor map, west → east (positions 0–100). */
export const CORRIDOR = [
  { x: 3, label: "I-385", kind: "road" as const, above: false },
  { x: 10, label: "Haywood Mall", kind: "shop" as const, above: true },
  { x: 26, label: "Magnolia Park · Costco", kind: "shop" as const, above: false },
  { x: 35, label: "Greenridge · Whole Foods · Target", kind: "shop" as const, above: true },
  { x: 47, label: "Trader Joe's", kind: "food" as const, above: false },
  { x: 57, label: "Walmart · Bonefish", kind: "shop" as const, above: true },
  { x: 67, label: "Fresh Market · ALDI · Publix", kind: "food" as const, above: false },
  { x: 82, label: "Sprouts", kind: "food" as const, above: true },
  { x: 95, label: "Five Forks", kind: "road" as const, above: false },
];

export type Event = {
  when: string;
  month: number; // 1–12, for grouping
  name: string;
  where: string;
  what: string;
  status: "confirmed" | "expected";
  url: string;
  category: "festival" | "sports" | "stage" | "outdoor";
  /** Suggested stay (check-in, check-out) for the "Check these dates" link. */
  stay?: [string, string];
};

export const EVENTS_2027: Event[] = [
  { month: 1, when: "Season underway through Apr 11", name: "Greenville Swamp Rabbits hockey", where: "Bon Secours Wellness Arena", what: "Pro minor-league hockey (ECHL), 36 home games in the 2026–27 season.", status: "confirmed", url: "https://www.swamprabbits.com", category: "sports" },
  { month: 1, when: "Jan 9–10", name: "Collegiate Quad — NCAA women's gymnastics", stay: ["2027-01-08", "2027-01-11"], where: "Bon Secours Wellness Arena", what: "Top college gymnastics programs including Oklahoma, LSU, Florida, UCLA and Clemson, on ESPN/ABC.", status: "confirmed", url: "https://www.bonsecoursarena.com", category: "sports" },
  { month: 3, when: "Mar 19–21", name: "Bassmaster Classic", stay: ["2027-03-18", "2027-03-22"], where: "Lake Hartwell · Convention Center · Arena", what: "The world championship of bass fishing, with a huge free expo in Greenville.", status: "confirmed", url: "https://www.bassmaster.com/expo/", category: "sports" },
  { month: 3, when: "Thursdays, late Mar – Aug", name: "Downtown Alive", where: "NOMA Square, Main Street", what: "Free weekly live-music street party after work.", status: "expected", url: "https://www.greenvillearts.com/downtown-alive/", category: "festival" },
  { month: 4, when: "Apr 10", name: "Southern Roots: A BBQ Reunion", stay: ["2027-04-09", "2027-04-11"], where: "Trailblazer Park, Travelers Rest", what: "35+ pitmasters, drinks and live music.", status: "confirmed", url: "https://www.visitgreenvillesc.com/events/signature-events/southern-roots-bbq/", category: "festival" },
  { month: 4, when: "Apr 15–18", name: "euphoria Spring Fest", stay: ["2027-04-15", "2027-04-19"], where: "Greenville, Travelers Rest & Easley", what: "Spring edition of Greenville's food, wine and music festival.", status: "confirmed", url: "https://www.euphoriagreenville.com", category: "festival" },
  { month: 4, when: "Apr 21 – May 9", name: "Wicked", where: "Peace Center", what: "Three-week touring run of the Broadway hit.", status: "confirmed", url: "https://www.peacecenter.org", category: "stage" },
  { month: 4, when: "Apr – Sep, game nights", name: "Greenville Drive baseball", where: "Fluor Field", what: "Red Sox minor-league baseball in a ballpark with its own Green Monster.", status: "expected", url: "https://www.milb.com/greenville", category: "sports" },
  { month: 5, when: "Saturdays, May – Oct", name: "TD Saturday Market", where: "Main Street", what: "Farmers, bakers and makers fill Main Street every Saturday morning.", status: "expected", url: "https://www.saturdaymarketlive.com", category: "festival" },
  { month: 5, when: "May 7–9", name: "Artisphere", stay: ["2027-05-07", "2027-05-10"], where: "Downtown Main Street", what: "One of the Southeast's top juried art festivals — free admission.", status: "confirmed", url: "https://www.artisphere.org", category: "festival" },
  { month: 5, when: "May 13–16", name: "BMW Charity Pro-Am", stay: ["2027-05-13", "2027-05-17"], where: "Thornblade Club & CC of Spartanburg", what: "Korn Ferry Tour golf with a celebrity pro-am field.", status: "confirmed", url: "https://www.pgatour.com/korn-ferry-tour", category: "sports" },
  { month: 5, when: "May 18–23", name: "Operation Mincemeat", where: "Peace Center", what: "Touring Broadway musical.", status: "confirmed", url: "https://www.peacecenter.org", category: "stage" },
  { month: 5, when: "May 28–29", name: "Gallabrae — Greenville Scottish Games", stay: ["2027-05-27", "2027-05-30"], where: "Main Street parade · Furman University", what: "Highland games, pipe bands and clans on Memorial Day weekend.", status: "confirmed", url: "https://www.gallabrae.com", category: "festival" },
  { month: 6, when: "Jun 23–27", name: "Disney's Beauty and the Beast", where: "Peace Center", what: "Touring Broadway production.", status: "confirmed", url: "https://www.peacecenter.org", category: "stage" },
  { month: 6, when: "June", name: "Greenville Jazz Fest", where: "Main Street", what: "Free jazz on downtown stages.", status: "expected", url: "https://www.visitgreenvillesc.com/events/signature-events/greenville-jazz-fest/", category: "festival" },
  { month: 7, when: "Jul 4", name: "Independence Day fireworks", where: "Downtown & Unity Park", what: "The city's Fourth of July celebration.", status: "expected", url: "https://www.greenvillesc.gov", category: "festival" },
  { month: 7, when: "Jul 6–11", name: "Heathers the Musical", where: "Peace Center", what: "Touring Broadway production.", status: "confirmed", url: "https://www.peacecenter.org", category: "stage" },
  { month: 8, when: "Aug 24–29", name: "Buena Vista Social Club", where: "Peace Center", what: "Touring Broadway production.", status: "confirmed", url: "https://www.peacecenter.org", category: "stage" },
  { month: 8, when: "Aug 28", name: "Clemson football home opener", stay: ["2027-08-27", "2027-08-29"], where: "Memorial Stadium, Clemson", what: "Clemson vs. Georgia State opens the 2027 home season.", status: "confirmed", url: "https://clemsontigers.com", category: "sports" },
  { month: 9, when: "Sep 11", name: "Clemson vs. Wofford", stay: ["2027-09-10", "2027-09-12"], where: "Memorial Stadium, Clemson", what: "Home game in “Death Valley.”", status: "confirmed", url: "https://clemsontigers.com", category: "sports" },
  { month: 9, when: "Mid-September", name: "Indie Craft Parade", where: "Greenville", what: "Juried festival of handmade goods from Southern makers.", status: "expected", url: "https://www.indiecraftparade.com", category: "festival" },
  { month: 9, when: "Sep 16–19", name: "euphoria", stay: ["2027-09-16", "2027-09-20"], where: "Venues across Greenville", what: "Greenville's flagship food, wine and music festival.", status: "confirmed", url: "https://www.euphoriagreenville.com", category: "festival" },
  { month: 10, when: "Second weekend of October", name: "Fall for Greenville", where: "Main Street", what: "Free food and music festival with 50+ restaurants and six stages.", status: "expected", url: "https://www.fallforgreenville.net", category: "festival" },
  { month: 10, when: "Oct 16", name: "Gran Fondo Hincapie", stay: ["2027-10-15", "2027-10-17"], where: "Greenville into the Blue Ridge foothills", what: "Mass cycling event led by George Hincapie.", status: "confirmed", url: "https://www.hincapie.com/granfondo/", category: "outdoor" },
  { month: 10, when: "Fall", name: "Clemson vs. Notre Dame", where: "Memorial Stadium, Clemson", what: "A marquee home game; check the final date with Clemson.", status: "expected", url: "https://clemsontigers.com", category: "sports" },
  { month: 11, when: "Mid-Nov – mid-Jan", name: "Ice on Main", where: "Village Green, downtown", what: "Outdoor holiday ice rink in the middle of downtown.", status: "expected", url: "https://www.greenvillesc.gov", category: "outdoor" },
];

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const GREENVILLE_FACTS = [
  { big: "Top 10", small: "U.S. cities — Travel + Leisure World's Best Awards 2026", source: "https://www.furman.edu/news/furmans-hometown-grabs-no-10-spot-on-travel-and-leisures-worlds-best-awards/" },
  { big: "30+ mi", small: "of paved greenway on the Swamp Rabbit Trail", source: "https://greenvillerec.com/swamprabbit/" },
  { big: "28 ft", small: "Reedy River Falls, right in the middle of downtown", source: "https://en.wikipedia.org/wiki/Falls_Park_on_the_Reedy" },
  { big: "1 ★", small: "Michelin-starred restaurant downtown (Scoundrel, 2025)", source: "https://gvltoday.6amcity.com/food/michelin-american-south-guide-greenville-sc" },
];

export type Activity = {
  name: string;
  drive: string;
  what: string;
  url: string;
  image?: string;
  group: "city" | "family" | "mountains" | "daytrip";
};

export const ACTIVITIES: Activity[] = [
  { group: "city", name: "Falls Park & Liberty Bridge", drive: "15 min", what: "Walk the curved suspension bridge over the 28-ft Reedy River Falls, then stroll Main Street for lunch.", url: "https://www.visitgreenvillesc.com", image: "liberty-bridge-dxr" },
  { group: "city", name: "Swamp Rabbit Trail", drive: "10–15 min", what: "30+ miles of paved greenway. Rent bikes downtown and ride to Travelers Rest for coffee.", url: "https://greenvillerec.com/swamprabbit/", image: "swamp-rabbit-trail-gvl" },
  { group: "city", name: "Unity Park", drive: "15 min", what: "60-acre riverside park (opened 2022) with splash pad, playgrounds and wetlands.", url: "https://www.greenvillesc.gov", image: "unity-park" },
  { group: "city", name: "Fluor Field", drive: "15 min", what: "Catch a Greenville Drive game in a ballpark modeled on Fenway — Green Monster included.", url: "https://www.milb.com/greenville", image: "fluor-field" },
  { group: "family", name: "Roper Mountain Science Center", drive: "5–10 min", what: "Planetarium shows, a living-history farm and nature trails — very close to the house.", url: "https://www.ropermountain.org" },
  { group: "family", name: "Greenville Zoo", drive: "15 min", what: "A small, walkable zoo next to Cleveland Park's playground.", url: "https://www.greenvillezoo.com" },
  { group: "family", name: "Conestee Nature Preserve", drive: "15 min", what: "640 acres of wetlands, boardwalks and about 13 miles of trails for birding.", url: "https://www.conesteepreserve.org" },
  { group: "family", name: "BMW Zentrum & Performance Center", drive: "20 min", what: "Free BMW museum; plant tours and driving experiences by reservation.", url: "https://www.bmwgroup-werke.com/spartanburg/en/plant-tours-zentrum-museum.html" },
  { group: "family", name: "Hollywild Animal Preserve", drive: "35–40 min", what: "Around 400 animals on 80 acres, with a drive-through deer park in summer.", url: "https://www.hollywild.org" },
  { group: "mountains", name: "Paris Mountain State Park", drive: "25 min", what: "17 miles of hiking and biking trails, four lakes and summer swimming.", url: "https://southcarolinaparks.com/paris-mountain", image: "paris-mountain" },
  { group: "mountains", name: "Caesars Head & Raven Cliff Falls", drive: "50 min", what: "Overlook at 3,208 ft and a 420-ft waterfall; hawk migration in the fall.", url: "https://southcarolinaparks.com/caesars-head", image: "caesars-head" },
  { group: "mountains", name: "Table Rock State Park", drive: "50 min", what: "The region's signature summit hike, plus lake swimming at the base.", url: "https://southcarolinaparks.com/table-rock" },
  { group: "mountains", name: "Jones Gap State Park", drive: "45 min", what: "Rugged trails along the Middle Saluda River to Rainbow Falls.", url: "https://southcarolinaparks.com/jones-gap" },
  { group: "daytrip", name: "Lake Jocassee", drive: "1 hr 15 min", what: "Crystal-clear mountain lake with waterfalls you can only reach by boat or kayak.", url: "https://southcarolinaparks.com/devils-fork", image: "lake-jocassee" },
  { group: "daytrip", name: "Asheville, NC", drive: "1 hr 10 min", what: "Arts district, breweries and a famous food scene in the mountains.", url: "https://www.exploreasheville.com", image: "asheville" },
  { group: "daytrip", name: "Biltmore Estate", drive: "1 hr 10 min", what: "America's largest privately owned home, with gardens, a winery and Christmas at Biltmore.", url: "https://www.biltmore.com", image: "biltmore" },
  { group: "daytrip", name: "Blue Ridge Parkway", drive: "1 hr 15 min", what: "One of America's great scenic drives. Check road status first; some sections are still being repaired.", url: "https://www.nps.gov/blri/", image: "blue-ridge-parkway" },
  { group: "daytrip", name: "Clemson", drive: "45–50 min", what: "Game day in “Death Valley,” the botanical garden and Lake Hartwell.", url: "https://www.clemsontigers.com" },
];

export const ACTIVITY_GROUPS = [
  { id: "city", title: "In the city", sub: "15 minutes away" },
  { id: "family", title: "With kids", sub: "For kids (and grown-ups)" },
  { id: "mountains", title: "Into the mountains", sub: "Blue Ridge foothills" },
  { id: "daytrip", title: "Day trips", sub: "Worth the drive" },
] as const;

/* YouTube videos about Greenville. Views and dates checked on YouTube on November 20, 2026.
   Nothing loads from YouTube until a visitor clicks play (see components/youtube-card.tsx). */
export type Video = { id: string; title: string; channel: string; length: string; facts: string; why: string; poster: string };

export const VIDEOS: Video[] = [
  {
    id: "jzVPU9GuO6o",
    title: "This is Greenville, SC",
    channel: "VisitGreenvilleSC (official)",
    length: "0:30",
    facts: "Greenville's official tourism film, 2024",
    why: "Thirty seconds, the quickest way to get the feel of the city.",
    poster: "greenville-skyline",
  },
  {
    id: "5DjdhyplbCk",
    title: "Top 17 Things to Visit in Greenville, SC",
    channel: "Build The Dream",
    length: "25:55",
    facts: "June 2025 · 108,000+ views",
    why: "A traveler's tour of 17 of the city's top sights, on foot and by drone.",
    poster: "reedy-river-falls",
  },
  {
    id: "SO4EvCrzrsk",
    title: "Greenville & Upstate South Carolina Travel Guide",
    channel: "TampaAerialMedia",
    length: "33:10",
    facts: "December 2023 · 187,000+ views · 4K",
    why: "The wider region: Falls Park, Travelers Rest, Paris Mountain, Caesars Head and Clemson.",
    poster: "caesars-head",
  },
];
