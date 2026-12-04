/**
 * Photo set — same order as Airbnb and Vrbo (Bildliste.md, 19 Nov 2026).
 * Files live in /public/images/house/{1600,800}/.
 */
export type Room = "porch" | "living" | "kitchen" | "bedrooms" | "baths" | "outside";

export type Photo = {
  file: string;
  caption: string;
  room: Room;
  w: number;
  h: number;
};

const P = (file: string, caption: string, room: Room, w: number, h: number): Photo => ({ file, caption, room, w, h });

export const PHOTOS: Photo[] = [
  P("01-b5home-greenville-screened-porch-lounge-dining", "The screened porch: lounge sofas and a dining table among the trees", "porch", 1707, 1280),
  P("02-b5home-greenville-living-room-sectional-sofa", "Living room with large sectional sofa and smart TV", "living", 2400, 1600),
  P("03-b5home-greenville-kitchen-stainless-appliances", "Fully equipped kitchen with stainless steel appliances", "kitchen", 2400, 1600),
  P("04-b5home-greenville-master-bedroom-king-bed", "Primary bedroom with king bed, dresser and armchair", "bedrooms", 2400, 1800),
  P("05-b5home-greenville-front-view-house-and-lawn", "Brick ranch home with a big front lawn", "outside", 2400, 1800),
  P("06-b5home-greenville-screened-porch-dining-table", "Dinner outside — without the bugs", "porch", 1707, 1280),
  P("07-b5home-greenville-living-room-fireplace-tv", "Living room with electric fireplace and big-screen TV", "living", 1707, 1280),
  P("08-b5home-greenville-living-room-overview-workspace", "Open living area with work desk and French doors to the porch", "living", 1707, 1280),
  P("09-b5home-greenville-dining-area", "Dining area for family meals and card games", "kitchen", 960, 1280),
  P("10-b5home-greenville-kitchen-island-porch-view", "Kitchen island with a view to the screened porch", "kitchen", 1024, 768),
  P("11-b5home-greenville-coffee-station", "Coffee station with Keurig machine", "kitchen", 1024, 912),
  P("12-b5home-greenville-master-bedroom-reading-corner", "Primary bedroom: reading corner by the window", "bedrooms", 1243, 700),
  P("13-b5home-greenville-bedroom-2-queen-bed", "Second bedroom with queen bed and large window", "bedrooms", 2400, 1800),
  P("14-b5home-greenville-bedroom-3-bed-and-mirror", "Third bedroom with queen bed and wall mirror", "bedrooms", 2400, 1800),
  P("15-b5home-greenville-bathroom-1-tub-shower", "Bathroom with tub and shower", "baths", 2400, 1800),
  P("16-b5home-greenville-bathroom-2-walk-in-shower", "Second bathroom with walk-in shower", "baths", 2400, 1800),
  P("17-b5home-greenville-workspace-desk-monitor", "Workspace in the living area: desk, monitor and office chair", "living", 2400, 1600),
  P("18-b5home-greenville-screened-porch-french-doors", "French doors open straight onto the porch", "porch", 1707, 1280),
  P("19-b5home-greenville-screened-porch-from-above", "The porch from above: lounge corner with rug", "porch", 1920, 1083),
  P("20-b5home-greenville-welcome-to-the-porch-sign", "Welcome to the porch", "porch", 2400, 1600),
  P("21-b5home-greenville-front-porch-entrance", "Covered front porch at the entrance", "outside", 2400, 1600),
  P("22-b5home-greenville-rear-view-screened-porch", "Rear view: screened porch and deck stairs to the garden", "outside", 1920, 1083),
  P("23-b5home-greenville-backyard-playground-swing", "Backyard playground with slide and swing", "outside", 2400, 1800),
  P("24-b5home-greenville-aerial-view-house", "From above: the house, the driveway and the trees", "outside", 1920, 1083),
];

export const ROOMS: { id: Room | "all"; label: string }[] = [
  { id: "all", label: "All photos" },
  { id: "porch", label: "Screened porch" },
  { id: "living", label: "Living & work" },
  { id: "kitchen", label: "Kitchen & dining" },
  { id: "bedrooms", label: "Bedrooms" },
  { id: "baths", label: "Bathrooms" },
  { id: "outside", label: "Outside" },
];

export const img = (p: Photo, size: 1600 | 800 = 1600) => `/images/house/${size}/${p.file}.webp`;

/** The 7 strongest images for the landing-page carousel. */
export const CAROUSEL = [17, 7, 2, 3, 12, 18, 4].map((i) => PHOTOS[i]);

/** Photos shown in the website gallery (the cropped porch sign stays on Airbnb/Vrbo only). */
export const GALLERY = PHOTOS.filter((p) => !p.file.includes("welcome-to-the-porch-sign"));
