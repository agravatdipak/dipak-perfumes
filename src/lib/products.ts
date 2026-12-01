// Mock catalogue. Swap for a real DB/API later — the UI only imports the
// helpers below, so the data source can change without touching components.

export type Family =
  | "Woody" | "Oud" | "Floral" | "Fresh" | "Citrus"
  | "Amber" | "Musk" | "Oriental" | "Spicy";

export type Occasion = "Daily" | "Office" | "Evening" | "Special" | "Date Night";
export type Season = "Spring" | "Summer" | "Autumn" | "Winter" | "All Seasons";

export type Size = { ml: number; price: number; mrp?: number; stock: number };

export type Review = {
  name: string;
  rating: number;
  text: string;
  verified: boolean;
  date: string;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  family: Family;
  secondaryFamilies: Family[];
  accent: string; // hex used for the bottle art + accents
  sizes: Size[];
  notes: { top: string[]; heart: string[]; base: string[] };
  character: string;
  intensity: number;   // 1-5
  longevity: number;   // hours (approx)
  projection: number;  // 1-5
  occasions: Occasion[];
  seasons: Season[];
  suitableFor: "Men" | "Women" | "Unisex";
  ingredients?: string;
  bestseller?: boolean;
  newArrival?: boolean;
  rating: number;
  reviews: Review[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "noir-oud",
    name: "Noir Oud",
    tagline: "Smoke, resin and quiet power.",
    description:
      "A nocturnal composition built around a single rare oud accord, wrapped in incense and aged cedar. Noir Oud opens dark and resinous, then softens into warm, skin-close smoke that lingers long after midnight.",
    family: "Oud",
    secondaryFamilies: ["Woody", "Amber"],
    accent: "#684b3c",
    sizes: [
      { ml: 30, price: 2400, mrp: 2900, stock: 12 },
      { ml: 50, price: 3900, mrp: 4600, stock: 8 },
      { ml: 100, price: 6400, mrp: 7400, stock: 4 },
    ],
    notes: {
      top: ["Saffron", "Black Pepper", "Bergamot"],
      heart: ["Oud", "Rose", "Incense"],
      base: ["Aged Cedar", "Amber", "Leather"],
    },
    character: "Dark · Resinous · Magnetic",
    intensity: 5, longevity: 10, projection: 4,
    occasions: ["Evening", "Special", "Date Night"],
    seasons: ["Autumn", "Winter"],
    suitableFor: "Unisex",
    ingredients: "Alcohol Denat., Parfum (Fragrance), Aqua, oud & cedarwood accord.",
    bestseller: true,
    rating: 4.8,
    reviews: [
      { name: "Aarav M.", rating: 5, text: "Opens sharp then settles into the most addictive smoky warmth. Lasts all day.", verified: true, date: "2026-10-02" },
      { name: "Priya S.", rating: 4, text: "Gorgeous and serious. A little goes a long way — one spray is plenty.", verified: true, date: "2026-09-18" },
    ],
  },
  {
    slug: "ivory-bloom",
    name: "Ivory Bloom",
    tagline: "A white bouquet caught in morning light.",
    description:
      "Luminous jasmine and tuberose over a soft musk drydown. Ivory Bloom is airy yet long-lasting — a modern floral with none of the heaviness.",
    family: "Floral",
    secondaryFamilies: ["Musk", "Fresh"],
    accent: "#b79a70",
    sizes: [
      { ml: 30, price: 2200, mrp: 2600, stock: 20 },
      { ml: 50, price: 3600, stock: 14 },
      { ml: 100, price: 5900, mrp: 6800, stock: 6 },
    ],
    notes: {
      top: ["Pear", "Freesia", "Mandarin"],
      heart: ["Jasmine", "Tuberose", "Peony"],
      base: ["White Musk", "Sandalwood", "Vanilla"],
    },
    character: "Bright · Feminine · Luminous",
    intensity: 3, longevity: 7, projection: 3,
    occasions: ["Daily", "Office", "Special"],
    seasons: ["Spring", "Summer"],
    suitableFor: "Women",
    bestseller: true,
    rating: 4.7,
    reviews: [
      { name: "Neha R.", rating: 5, text: "My everyday signature now. Clean, floral, never cloying.", verified: true, date: "2026-10-20" },
    ],
  },
  {
    slug: "cedre-91",
    name: "Cèdre 91",
    tagline: "Dry cedar and a cool mineral breeze.",
    description:
      "An architectural woody scent — bone-dry cedar sharpened with vetiver and a whisper of iris. Understated, confident, endlessly wearable.",
    family: "Woody",
    secondaryFamilies: ["Fresh"],
    accent: "#8a8277",
    sizes: [
      { ml: 50, price: 3400, stock: 16 },
      { ml: 100, price: 5600, mrp: 6200, stock: 9 },
    ],
    notes: {
      top: ["Grapefruit", "Pink Pepper"],
      heart: ["Cedar", "Iris", "Geranium"],
      base: ["Vetiver", "Dry Amber", "Moss"],
    },
    character: "Dry · Refined · Minimal",
    intensity: 3, longevity: 8, projection: 3,
    occasions: ["Office", "Daily", "Evening"],
    seasons: ["Autumn", "Spring"],
    suitableFor: "Unisex",
    newArrival: true,
    rating: 4.6,
    reviews: [],
  },
  {
    slug: "citral-lumen",
    name: "Citral Lumen",
    tagline: "Sunlight, bottled.",
    description:
      "A sparkling citrus built for heat — Sicilian lemon and bergamot lifted by neroli, grounded by clean musk so it never fades to nothing.",
    family: "Citrus",
    secondaryFamilies: ["Fresh", "Musk"],
    accent: "#c9a84c",
    sizes: [
      { ml: 30, price: 1900, mrp: 2300, stock: 25 },
      { ml: 50, price: 3100, stock: 18 },
      { ml: 100, price: 5200, stock: 11 },
    ],
    notes: {
      top: ["Sicilian Lemon", "Bergamot", "Mint"],
      heart: ["Neroli", "Orange Blossom", "Ginger"],
      base: ["White Musk", "Cedar", "Ambrette"],
    },
    character: "Zesty · Bright · Effortless",
    intensity: 2, longevity: 6, projection: 3,
    occasions: ["Daily", "Office"],
    seasons: ["Summer", "Spring"],
    suitableFor: "Unisex",
    rating: 4.5,
    reviews: [
      { name: "Kabir T.", rating: 5, text: "Perfect summer office scent. Fresh without being generic.", verified: true, date: "2026-08-11" },
    ],
  },
  {
    slug: "amber-reverie",
    name: "Amber Rêverie",
    tagline: "Golden, warm, unmistakably sensual.",
    description:
      "A plush amber enriched with benzoin, labdanum and vanilla. Amber Rêverie is a cold-weather embrace — sweet, resinous and deeply comforting.",
    family: "Amber",
    secondaryFamilies: ["Oriental", "Spicy"],
    accent: "#a9772f",
    sizes: [
      { ml: 50, price: 4100, mrp: 4800, stock: 7 },
      { ml: 100, price: 6900, mrp: 7900, stock: 3 },
    ],
    notes: {
      top: ["Cardamom", "Pink Pepper", "Plum"],
      heart: ["Amber", "Labdanum", "Cinnamon"],
      base: ["Benzoin", "Vanilla", "Tonka Bean"],
    },
    character: "Warm · Sweet · Enveloping",
    intensity: 4, longevity: 9, projection: 4,
    occasions: ["Evening", "Date Night", "Special"],
    seasons: ["Winter", "Autumn"],
    suitableFor: "Unisex",
    bestseller: true,
    rating: 4.9,
    reviews: [
      { name: "Ananya D.", rating: 5, text: "Compliment magnet. Warm and cosy, exactly what I wanted for winter.", verified: true, date: "2026-11-05" },
      { name: "Rohan V.", rating: 5, text: "Rich without being sickly. Projection is excellent.", verified: false, date: "2026-11-12" },
    ],
  },
  {
    slug: "marine-vetiver",
    name: "Marine Vetiver",
    tagline: "Salt air over green roots.",
    description:
      "A fresh aquatic with a serious woody backbone. Sea notes and bergamot up top, smoky vetiver and driftwood below — crisp but never thin.",
    family: "Fresh",
    secondaryFamilies: ["Woody", "Citrus"],
    accent: "#4f7a78",
    sizes: [
      { ml: 50, price: 3300, stock: 15 },
      { ml: 100, price: 5500, mrp: 6100, stock: 8 },
    ],
    notes: {
      top: ["Sea Notes", "Bergamot", "Green Apple"],
      heart: ["Lavender", "Sage", "Rosemary"],
      base: ["Vetiver", "Driftwood", "Ambergris"],
    },
    character: "Aquatic · Green · Crisp",
    intensity: 3, longevity: 7, projection: 3,
    occasions: ["Daily", "Office", "Evening"],
    seasons: ["Summer", "Spring"],
    suitableFor: "Men",
    newArrival: true,
    rating: 4.4,
    reviews: [],
  },
  {
    slug: "rose-noir",
    name: "Rose Noir",
    tagline: "A dark rose with thorns.",
    description:
      "Turkish rose deepened with patchouli and a drop of oud. Romantic but never sweet — a rose for the evening.",
    family: "Floral",
    secondaryFamilies: ["Oud", "Oriental"],
    accent: "#7d3b4c",
    sizes: [
      { ml: 30, price: 2600, stock: 10 },
      { ml: 50, price: 4200, mrp: 4800, stock: 6 },
    ],
    notes: {
      top: ["Raspberry", "Pink Pepper", "Bergamot"],
      heart: ["Turkish Rose", "Peony", "Clove"],
      base: ["Patchouli", "Oud", "Amber"],
    },
    character: "Romantic · Deep · Velvety",
    intensity: 4, longevity: 8, projection: 4,
    occasions: ["Date Night", "Evening", "Special"],
    seasons: ["Autumn", "Winter"],
    suitableFor: "Women",
    rating: 4.7,
    reviews: [
      { name: "Sara K.", rating: 5, text: "Sophisticated and moody. Not your usual rose at all.", verified: true, date: "2026-09-30" },
    ],
  },
  {
    slug: "spice-route",
    name: "Spice Route",
    tagline: "Cardamom, leather and warm roads.",
    description:
      "An oriental-spicy journey — cardamom and saffron over smoky leather and tonka. Bold, textured and full of character.",
    family: "Spicy",
    secondaryFamilies: ["Oriental", "Woody"],
    accent: "#8a4b2f",
    sizes: [
      { ml: 50, price: 3800, stock: 9 },
      { ml: 100, price: 6200, mrp: 7000, stock: 5 },
    ],
    notes: {
      top: ["Cardamom", "Saffron", "Nutmeg"],
      heart: ["Cinnamon", "Leather", "Tobacco"],
      base: ["Tonka Bean", "Sandalwood", "Amber"],
    },
    character: "Spicy · Smoky · Bold",
    intensity: 4, longevity: 9, projection: 4,
    occasions: ["Evening", "Special", "Date Night"],
    seasons: ["Winter", "Autumn"],
    suitableFor: "Men",
    rating: 4.6,
    reviews: [],
  },
];

/* ---------- query helpers (used by shop filters, quiz, related, etc.) ---------- */

export const FAMILIES: Family[] = [
  "Woody", "Oud", "Floral", "Fresh", "Citrus", "Amber", "Musk", "Oriental", "Spicy",
];
export const OCCASIONS: Occasion[] = ["Daily", "Office", "Evening", "Special", "Date Night"];
export const SEASONS: Season[] = ["Spring", "Summer", "Autumn", "Winter", "All Seasons"];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const fromPrice = (p: Product) => Math.min(...p.sizes.map((s) => s.price));
export const hasDiscount = (p: Product) => p.sizes.some((s) => s.mrp && s.mrp > s.price);
export const maxDiscountPct = (p: Product) =>
  Math.max(0, ...p.sizes.map((s) => (s.mrp ? Math.round((1 - s.price / s.mrp) * 100) : 0)));
export const inFamily = (p: Product, f: Family) =>
  p.family === f || p.secondaryFamilies.includes(f);

export const related = (p: Product, n = 4) =>
  PRODUCTS.filter((x) => x.slug !== p.slug)
    .map((x) => ({
      x,
      score: (x.family === p.family ? 2 : 0) +
        x.secondaryFamilies.filter((f) => inFamily(p, f)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((r) => r.x);

export const inr = (n: number) =>
  "₹" + n.toLocaleString("en-IN");
