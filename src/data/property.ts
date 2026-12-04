/**
 * Single source of truth for all property facts, ratings and guest reviews.
 *
 * Ratings and reviews were read directly from the public listing pages on
 * 20 Nov 2026:
 *   Airbnb  https://www.airbnb.com/rooms/46135454   (4.87 / 105 reviews)
 *   Vrbo    https://www.vrbo.com/2120967            (9.8 / 121 verified reviews)
 * Quotes are verbatim (shortened only with "…"). Update this file when the
 * numbers change — every page reads from here.
 */

export const SITE = {
  name: "B5 Home Greenville",
  shortName: "B5 Home",
  url: "https://b5homes.com",
  email: "booking@b5homes.com",
  tagline: "The porch guests write home about",
  city: "Greenville, South Carolina",
  ratingsCheckedOn: "November 2026",
};

export const BOOKING = {
  airbnb: "https://www.airbnb.com/rooms/46135454",
  vrbo: "https://www.vrbo.com/2120967",
  airbnbReviews: "https://www.airbnb.com/rooms/46135454/reviews",
  vrboReviews: "https://www.vrbo.com/2120967?pwaDialog=product-reviews",
};

/** Deep links with pre-filled dates (YYYY-MM-DD). */
export function airbnbLink(checkIn?: string, checkOut?: string, adults = 2) {
  if (!checkIn || !checkOut) return BOOKING.airbnb;
  return `${BOOKING.airbnb}?check_in=${checkIn}&check_out=${checkOut}&adults=${adults}`;
}
export function vrboLink(checkIn?: string, checkOut?: string, adults = 2) {
  if (!checkIn || !checkOut) return BOOKING.vrbo;
  return `${BOOKING.vrbo}?startDate=${checkIn}&endDate=${checkOut}&adults=${adults}`;
}

export const FACTS = {
  bedrooms: 3,
  beds: "1 king · 2 queen",
  baths: 2,
  guests: 6,
  lot: "0.8-acre lot backing onto woods",
  checkIn: "4:00 PM",
  checkOut: "10:00 AM",
  wifi: "100+ Mbps Wi-Fi",
  parking: "Free driveway parking for 2 cars, plus street parking",
  level: "Single level, just two steps at the entrance",
  toDowntown: "15 min",
  toWoodruff: "2 min",
  toAirport: "12–15 min",
};

/** Real price quotes from the Vrbo listing (all platform fees included), checked 20 Nov 2026. */
export const PRICE_SAMPLES = [
  { label: "Spring weekend", dates: "Apr 9–11, 2027", nights: 2, guests: 4, total: 428 },
  { label: "Winter getaway", dates: "Feb 11–14, 2027", nights: 3, guests: 2, total: 560 },
  { label: "Two-week stay", dates: "Jan 11–25, 2027", nights: 14, guests: 1, total: 1719, note: "weekly discount applied" },
];
export const PRICES_CHECKED = "November 20, 2026";
export const CANCELLATION = "On Vrbo: free cancellation until 30 days before check-in. Airbnb shows its policy for your dates before you pay.";
export const DEPOSIT = "After booking, local rules require a signed rental agreement, ID verification and a security deposit: a one-time $50 damage waiver, or a refundable $1,000 card hold instead (not included in the totals above).";
/** Short price line for the hero, derived from PRICE_SAMPLES. */
export const PRICE_TEASER = "Sample Vrbo prices for 2027, all fees included: about $187–$214 a night for 2–3 nights; longer stays cost less (two weeks: about $123 a night).";

export const RATINGS = {
  airbnb: {
    platform: "Airbnb",
    score: 4.87,
    outOf: 5,
    count: 105,
    badges: ["Superhost", "6 years hosting", "Responds within an hour"],
    distribution: [
      { label: "5★", pct: 90 },
      { label: "4★", pct: 8 },
      { label: "3★", pct: 1 },
      { label: "2★", pct: 0 },
      { label: "1★", pct: 1 },
    ],
    categories: [
      { label: "Check-in", score: 5.0 },
      { label: "Communication", score: 5.0 },
      { label: "Accuracy", score: 4.9 },
      { label: "Location", score: 4.9 },
      { label: "Value", score: 4.9 },
      { label: "Cleanliness", score: 4.8 },
    ],
  },
  vrbo: {
    platform: "Vrbo",
    score: 9.8,
    outOf: 10,
    count: 121,
    badges: ["Loved by Guests", "Top 10% in the area", "Premier Host"],
    distribution: [
      // 103 / 15 / 3 of 121 reviews, rounded so the shares add up to 100 %
      { label: "10/10", pct: 85 },
      { label: "8/10", pct: 12 },
      { label: "6/10", pct: 3 },
    ],
    categories: [
      { label: "Check-in", score: 9.8 },
      { label: "Communication", score: 9.8 },
      { label: "Cleanliness", score: 9.6 },
      { label: "Location", score: 9.6 },
    ],
  },
};

/** Combined figures (derived — see comment for the math). */
export const COMBINED = {
  // 105 + 121
  reviews: 226,
  // (4.87/5 * 105 + 9.8/10 * 121) / 226 * 5 = 4.89
  average: "4.9",
  // 90 % of 105 (≈ 94) five-star + 103 of 121 ten-out-of-ten = 197 / 226
  perfectPct: 87,
};

/** What Airbnb guests mention most (Airbnb "Guests mention" counts). */
export const MENTIONS = [
  { label: "Cleanliness", count: 45 },
  { label: "Location", count: 44 },
  { label: "Hospitality", count: 31 },
  { label: "Comfort", count: 25 },
  { label: "Outdoor spaces", count: 22 },
  { label: "Nearby", count: 19 },
  { label: "Family", count: 17 },
  { label: "Quiet", count: 16 },
  { label: "Kitchen", count: 12 },
];

export type ReviewTag = "porch" | "family" | "work" | "location" | "clean" | "returning";

export type Review = {
  name: string;
  from?: string;
  date: string;
  platform: "Airbnb" | "Vrbo";
  stay?: string;
  text: string;
  tags: ReviewTag[];
  featured?: boolean;
};

export const REVIEWS: Review[] = [
  {
    name: "Linda T.",
    date: "Oct 2026",
    platform: "Vrbo",
    stay: "7 nights, with partner",
    text: "This home was the most immaculate lodging I have seen. Nicely appointed, everything was provided, and the screened porch was a delight!",
    tags: ["clean", "porch"],
    featured: false, // used as the big quote in the reviews section
  },
  {
    name: "Lisa C.",
    date: "Mar 2024",
    platform: "Vrbo",
    stay: "7 nights",
    text: "I must say your lovely porch made us rethink our original plans. … We heard owls calling each other from the backyard woods and that really made our evening.",
    tags: ["porch"],
  },
  {
    name: "Andrew",
    from: "Centennial, Colorado",
    date: "May 2022",
    platform: "Airbnb",
    text: "We have stayed at many AirBnB's over the years and this is one of the best. Super clean and exceptionally well equipped, especially the kitchen. The best feature is the screened in porch. We spent all our time out there.",
    tags: ["clean", "porch"],
  },
  {
    name: "Jeanne H.",
    date: "Nov 2026",
    platform: "Vrbo",
    stay: "4 nights, with partner",
    text: "Everything was excellent! So cozy, in an excellent location. We will definitely stay again! Everything that could be needed was provided. We actually didn't want to leave!",
    tags: ["location", "returning"],
    featured: true,
  },
  {
    name: "Natalie",
    from: "Saint Michael, Minnesota",
    date: "Mar 2025",
    platform: "Airbnb",
    text: "We would sit and have our coffee and listen to the waterfall and just take in the beautiful views. The dining room table had the most comfortable chairs and perfect place to have our family meals together and play cards too!",
    tags: ["porch", "family"],
  },
  {
    name: "Amari",
    from: "Columbia, South Carolina",
    date: "Jun 2026",
    platform: "Airbnb",
    stay: "Group trip",
    text: "My family and I really enjoyed this home! We felt very cozy and right at home as soon as we walked in the door. This home is so beautiful and the peace and quietness was definitely my favorite part!",
    tags: ["family"],
    featured: true,
  },
  {
    name: "Carla M.",
    date: "Aug 2022",
    platform: "Vrbo",
    text: "We spent a lot of time on the back porch. It was so peaceful with lots of trees and gave you the feeling of being in a cabin in the woods.",
    tags: ["porch"],
  },
  {
    name: "Audrey",
    from: "Scottsdale, Arizona",
    date: "Dec 2025",
    platform: "Airbnb",
    stay: "Stayed two weeks",
    text: "The neighborhood is very safe and peaceful, the location is close to everything you need, and the porch in the back is beautiful! Definitely a great place to stay for long or short term, very cozy!",
    tags: ["location", "porch"],
    featured: true,
  },
  {
    name: "Brad B.",
    date: "May 2025",
    platform: "Vrbo",
    stay: "Group trip",
    text: "Lovely and relaxing stay, thanks in a large part to the wonderful house and host! Role model for all Vrbo hosts.",
    tags: ["returning"],
  },
  {
    name: "Chris",
    date: "Nov 2022",
    platform: "Airbnb",
    stay: "Work trip",
    text: "We used it instead of a hotel while working at Patewood hospital. I loved the patio, my first coworker loved the quality of the wifi, and my second coworker loved that he was able to watch the world series games. I cant think of a single thing wrong with the place.",
    tags: ["work"],
  },
  {
    name: "Kathy",
    from: "St. Petersburg, Florida",
    date: "Dec 2021",
    platform: "Airbnb",
    stay: "Two families",
    text: "The back porch was our morning and evening hang out place - just gorgeous. The house was clean, spacious and accommodated our two families perfect. … Five stars all the way around!",
    tags: ["family", "porch"],
  },
  {
    name: "Quintina",
    from: "Knoxville, Tennessee",
    date: "Dec 2023",
    platform: "Airbnb",
    stay: "Business, about a week",
    text: "The workstation and wifi in home were just right for our needs as well. The home was spacious and well appointed for cooking at home.",
    tags: ["work"],
  },
  {
    name: "Brenda C.",
    date: "Oct 2026",
    platform: "Vrbo",
    stay: "4 nights, group",
    text: "Enjoyed our stay, especially the screened in porch. The neighborhood is very quiet and centrally located to shopping, restaurants and near the airport. Highly recommend staying here!",
    tags: ["location", "porch"],
    featured: true,
  },
  {
    name: "Jared",
    from: "Wellington, Florida",
    date: "Nov 2023",
    platform: "Airbnb",
    stay: "With kids",
    text: "We've stayed at this home twice now, we'll be back a third time!",
    tags: ["returning", "family"],
  },
  {
    name: "Liliana",
    from: "Harrisburg, North Carolina",
    date: "Nov 2022",
    platform: "Airbnb",
    text: "Close to a major shopping center (literally down the street), with a lot of stores and restaurants on Woodruff Road. Whole Foods and Walmart are about 5 minutes away.",
    tags: ["location"],
  },
  {
    name: "Lisa B.",
    date: "Apr 2024",
    platform: "Vrbo",
    text: "We enjoyed listening to the singing birds while sipping our coffee in the mornings out on the porch. The owners thoughtfully put mirrors in each bedroom above outlets, which was nice as we had 3 women getting ready at the same time.",
    tags: ["porch", "clean"],
  },
  {
    name: "Rebekah",
    from: "Greenville, South Carolina",
    date: "Nov 2020",
    platform: "Airbnb",
    stay: "Group trip",
    text: "We especially loved that it backs up to woods and feels secluded, even though it's in a neighborhood. … The home was spotless - in fact it is one of the cleanest Airbnb's we've stayed in.",
    tags: ["clean", "location"],
  },
  {
    name: "Natalie",
    from: "Mars Hill, North Carolina",
    date: "Jan 2023",
    platform: "Airbnb",
    stay: "Family of 5",
    text: "Our family of 5 had a great visit here. The home was spacious for us and they even provided a pack and play and booster seat for our toddler.",
    tags: ["family"],
  },
  {
    name: "Tina",
    date: "Jul 2021",
    platform: "Airbnb",
    stay: "Group trip",
    text: "We enjoyed the screened in porch in the morning! It was a very relaxing place to enjoy a cup of coffee. Keep a look out for the deer and chipmunks!! We saw deer two mornings in a row.",
    tags: ["porch"],
  },
  {
    name: "Scott H.",
    date: "Jan 2025",
    platform: "Vrbo",
    stay: "9 nights, solo",
    text: "Great place to stay! Many good restaurants nearby. Convenient to interstate. Home is beautifully decorated. Owner is very responsive!",
    tags: ["work", "location"],
  },
  {
    name: "Shannon",
    from: "Summerville, South Carolina",
    date: "Nov 2020",
    platform: "Airbnb",
    stay: "Soccer tournament, with kids",
    text: "A short (approx. 2 min) drive to Woodruff Road which has a large variety of shopping and restaurants. We were in town for a soccer tournament at the MESA complex … and it took about 10 min. to get to the fields.",
    tags: ["location", "family"],
  },
];

export const REVIEW_FILTERS: { id: ReviewTag | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "porch", label: "The porch" },
  { id: "family", label: "Families" },
  { id: "work", label: "Work trips" },
  { id: "location", label: "Location" },
  { id: "clean", label: "Cleanliness" },
  { id: "returning", label: "Coming back" },
];

/** House rules as listed on the Airbnb listing (checked 4 Dec 2026). */
export const HOUSE_RULES = ["Quiet hours 10 PM – 7 AM", "No pets", "No smoking, vaping or e-cigarettes", "No parties or events"];

export const AMENITIES = [
  { group: "Living", items: ["Screened porch with lounge sofas & dining table", "String lights & ceiling fans on the porch", "Large sectional sofa & smart TV with Netflix, Hulu and Disney+ access", "Electric fireplace", "Indoor dining table"] },
  { group: "Kitchen", items: ["Stainless steel appliances", "Kitchen island", "Keurig coffee station", "Full cookware, dishware & spices", "Dishwasher"] },
  { group: "Sleep & bath", items: ["Primary bedroom with king bed", "Two bedrooms with queen beds", "Two full bathrooms (tub/shower + walk-in shower)", "Fresh linens & towels"] },
  { group: "Work & stay", items: ["Desk with monitor & office chair (living area)", "100+ Mbps Wi-Fi", "Washer & dryer", "Central heat & A/C", "Self check-in with smart lock"] },
  { group: "Outside", items: ["Private wooded backyard", "Garden waterfall & small creek", "Playground with slide & swing", "Quiet cul-de-sac", "Free driveway parking for 2 cars, plus street parking"] },
  { group: "Families & safety", items: ["Pack ’n Play on request", "High chair & booster seat on request", "Children’s books & toys on request", "Smoke alarm & carbon monoxide alarm", "Single-level home on a quiet street"] },
];

export const FAQ = [
  {
    q: "What does a stay cost?",
    a: "Rates change with the season and local events. Sample quotes for 2027 dates on Vrbo, all platform fees included: $428 for a spring weekend (2 nights), $560 for 3 nights in February, $1,719 for two weeks in January with the weekly discount. You always see the exact total on Airbnb or Vrbo before you pay.",
  },
  {
    q: "What is the cancellation policy?",
    a: "On Vrbo, cancellation is free until 30 days before check-in. Airbnb shows its policy for your dates before you pay.",
  },
  {
    q: "Where do I book?",
    a: "On Airbnb or Vrbo. Both show the same home, live availability and our full review history. Pick dates on this site and we hand you over with your dates already filled in.",
  },
  {
    q: "Is there a deposit or rental agreement?",
    a: "Yes. Local short-term rental rules require a signed rental agreement, ID verification and either a security deposit or a damage waiver. After booking you get a link to a secure guest portal (Happy Guest; no app or account needed). There you sign, verify your ID and choose either a $50 damage waiver or a refundable $1,000 card hold that is released after your stay.",
  },
  {
    q: "How far is downtown Greenville?",
    a: "About 15 minutes by car to Main Street and Falls Park. Woodruff Road, the area's main shopping and dining street, is about 2 minutes away, and most grocery stores and restaurants along it take 5 to 8 minutes. The GSP airport is roughly 12 to 15 minutes.",
  },
  {
    q: "How many people can stay?",
    a: "Up to 6 guests in three separate bedrooms: one king bed and two queen beds, plus two full bathrooms.",
  },
  {
    q: "What are check-in and check-out times?",
    a: "Check-in from 4:00 PM with a smart lock; your personal code arrives before your stay. Check-out is by 10:00 AM.",
  },
  {
    q: "Can I get a receipt for my company?",
    a: "Yes. Airbnb and Vrbo issue the receipt or invoice for your booking, which you can download from your trip details.",
  },
  {
    q: "Is it good for remote work or longer stays?",
    a: "Yes. There is a desk with monitor and office chair in the living area, 100+ Mbps Wi-Fi, a washer and dryer and a fully equipped kitchen. Weekly stays get a discount on Vrbo, and several guests have stayed one to two weeks. Planning a month or more? Email us and we will help you set up the booking on Airbnb or Vrbo.",
  },
  {
    q: "Is the home family-friendly?",
    a: "Very. It is a single-level home on a quiet cul-de-sac with a backyard playground, smoke and carbon monoxide alarms, and a small garden creek out back (please keep an eye on little ones there). A Pack ’n Play, high chair, booster seat, children’s books and toys are available on request.",
  },
];

export const HOST = {
  name: "Dirk",
  coHost: "Laura",
  years: 6,
  responseTime: "within an hour",
};
