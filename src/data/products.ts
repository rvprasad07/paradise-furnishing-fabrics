export type CategoryFilter =
  | "All"
  | "Curtains"
  | "Blinds"
  | "Upholstery & Sofas"
  | "Wallpapers"
  | "Carpets"
  | "Bed Linens";

export interface FabricSwatch {
  name: string;
  hex: string;
}

export interface ProductItem {
  id: string;
  title: string;
  category: Exclude<CategoryFilter, "All">;
  spec: string;
  tag: string;
  image: string;
  isClientPhoto: boolean;
  swatches: FabricSwatch[];
}

export interface FlowingCollectionItem {
  id: string;
  title: string;
  subtitle: string;
  category: CategoryFilter;
  image: string;
}

export interface OrderPayload {
  customerName: string;
  preferredBranch: "Governorpet (Flagship)" | "Patamata (Open Sundays)" | "Book Onsite Home Visit";
  notes: string;
  items: {
    id: string;
    title: string;
    category: string;
    swatch: string;
  }[];
  timestamp: string;
}

export const WHATSAPP_NUMBER = "919290131087";
export const WHATSAPP_DIRECT_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_CATALOG_URL = `https://wa.me/c/${WHATSAPP_NUMBER}`;
export const INSTAGRAM_URL = "https://www.instagram.com/paradise_furnishing_fabrics/";
export const GOOGLE_PROFILE_URL = "https://share.google/svJgXrd6wQxMqZUWQ";

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=85";

export const SHOP_THE_LOOK_IMAGE =
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85";

export const FLOWING_COLLECTIONS: FlowingCollectionItem[] = [
  {
    id: "col-curtains",
    title: "Custom Curtains",
    subtitle: "Blackout · Sheer · Eyelet",
    category: "Curtains",
    image: "/products/curtain-1.jpg",
  },
  {
    id: "col-blinds",
    title: "Window Blinds",
    subtitle: "Roman · Roller · Vertical · Bamboo",
    category: "Blinds",
    image: "/products/blind-1.jpg",
  },
  {
    id: "col-upholstery",
    title: "Upholstery & Sofa Fabrics",
    subtitle: "Velvet · Linen · Covers",
    category: "Upholstery & Sofas",
    image: "/products/upholstery-1.jpg",
  },
  {
    id: "col-wallpapers",
    title: "Designer Wallpapers",
    subtitle: "Textured · Architectural",
    category: "Wallpapers",
    image: "/products/wallpaper-1.jpg",
  },
  {
    id: "col-carpets",
    title: "Carpets & Floor Rugs",
    subtitle: "Handwoven · Runners",
    category: "Carpets",
    image: "/products/carpet-1.jpg",
  },
  {
    id: "col-linens",
    title: "Bed Linens & Cushions",
    subtitle: "Welspun · Spaces",
    category: "Bed Linens",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
  },
];

const SWATCH_SETS = {
  linen: [
    { name: "Ivory Linen", hex: "#EAE4DA" },
    { name: "Warm Bronze", hex: "#8C7A6B" },
    { name: "Deep Slate", hex: "#3A3E42" },
  ],
  velvet: [
    { name: "Champagne Taupe", hex: "#C8BBA8" },
    { name: "Forest Olive", hex: "#3D4F3C" },
    { name: "Charcoal", hex: "#232323" },
  ],
  earth: [
    { name: "Alabaster", hex: "#F0ECE4" },
    { name: "Sandstone", hex: "#B9A58F" },
    { name: "Espresso", hex: "#4A3B32" },
  ],
};

// Real client photos (/products/*.jpg) are placed FIRST in every category
// followed by curated Unsplash editorial photography for a 50/50 real-first balance.
export const PRODUCTS: ProductItem[] = [
  // ================= CURTAINS (6 Real + 2 Editorial) =================
  {
    id: "curtain-1",
    title: "Atelier Blackout & Sheer Layer",
    category: "Curtains",
    spec: "Triple-weave blackout · Living & Master Suites",
    tag: "Custom-Stitched",
    image: "/products/curtain-1.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "curtain-2",
    title: "Governorpet Heritage Drape",
    category: "Curtains",
    spec: "Pinch-pleat linen blend · Full-height drop",
    tag: "Custom-Stitched",
    image: "/products/curtain-2.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "curtain-3",
    title: "Signature Eyelet Linen Curtain",
    category: "Curtains",
    spec: "Brushed brass rings · Breathable day weave",
    tag: "Custom-Stitched",
    image: "/products/curtain-3.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "curtain-4",
    title: "Royal Jacquard Formal Drapery",
    category: "Curtains",
    spec: "Woven damask texture · Thermal acoustic backing",
    tag: "Custom-Stitched",
    image: "/products/curtain-4.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.velvet,
  },
  {
    id: "curtain-5",
    title: "Soft-Fold Voile & Sheer Pair",
    category: "Curtains",
    spec: "Diffused daylight filter · Ripple-fold track",
    tag: "Custom-Stitched",
    image: "/products/curtain-5.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "curtain-6",
    title: "Monsoon Velvet Thermal Drape",
    category: "Curtains",
    spec: "Heavyweight 380 GSM · 98% light block",
    tag: "Custom-Stitched",
    image: "/products/curtain-6.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.velvet,
  },
  {
    id: "curtain-ed-1",
    title: "Sunlit Belgian Linen Drapery",
    category: "Curtains",
    spec: "Floor-skimming architectural drape · Custom header",
    tag: "Custom-Stitched",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
    isClientPhoto: false,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "curtain-ed-2",
    title: "Double-Track Sheer & Linen Suite",
    category: "Curtains",
    spec: "Motorized or manual track · Villa living spaces",
    tag: "Custom-Stitched",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
    isClientPhoto: false,
    swatches: SWATCH_SETS.earth,
  },

  // ================= BLINDS (7 Real + 2 Editorial) =================
  {
    id: "blind-1",
    title: "Architectural Roman Fold Blind",
    category: "Blinds",
    spec: "Tailored fabric folds · Cordless lift option",
    tag: "Custom-Stitched",
    image: "/products/blind-1.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "blind-2",
    title: "Sun-Filter Roller Shade",
    category: "Blinds",
    spec: "UV-shielded weave · Study & Balcony doors",
    tag: "Custom-Fitted",
    image: "/products/blind-2.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "blind-3",
    title: "Day & Night Zebra Blind",
    category: "Blinds",
    spec: "Dual-layer sheer & privacy stripes",
    tag: "Custom-Fitted",
    image: "/products/blind-3.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "blind-4",
    title: "Natural Woven Bamboo Chick",
    category: "Blinds",
    spec: "Hand-loomed reed · Verandahs & Sit-outs",
    tag: "Custom-Fitted",
    image: "/products/blind-4.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "blind-5",
    title: "Precision Vertical Louver Blind",
    category: "Blinds",
    spec: "180° light control · Offices & Tall glazing",
    tag: "Custom-Fitted",
    image: "/products/blind-5.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "blind-6",
    title: "Blackout Cassette Roller Blind",
    category: "Blinds",
    spec: "Zero side-gap channels · Media & Bedrooms",
    tag: "Custom-Fitted",
    image: "/products/blind-6.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.velvet,
  },
  {
    id: "blind-7",
    title: "Soft-Linen Pleated Roman Blind",
    category: "Blinds",
    spec: "Contrast border trim · Custom window width",
    tag: "Custom-Stitched",
    image: "/products/blind-7.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "blind-ed-1",
    title: "Minimalist Timber & Linen Shade",
    category: "Blinds",
    spec: "Warm architectural slats · Dining & Study",
    tag: "Custom-Fitted",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    isClientPhoto: false,
    swatches: SWATCH_SETS.earth,
  },

  // ================= UPHOLSTERY & SOFAS (10 Real + 2 Editorial) =================
  {
    id: "upholstery-1",
    title: "Bouclé & Chenille Sofa Weave",
    category: "Upholstery & Sofas",
    spec: "45,000 Martindale rubs · Pet & family friendly",
    tag: "Custom-Stitched",
    image: "/products/upholstery-1.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "upholstery-2",
    title: "Matte Velvet Lounge Upholstery",
    category: "Upholstery & Sofas",
    spec: "Stain-resistant finish · Rich tactile pile",
    tag: "Custom-Stitched",
    image: "/products/upholstery-2.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.velvet,
  },
  {
    id: "sofa-1",
    title: "Tailored Sectional Sofa Cover",
    category: "Upholstery & Sofas",
    spec: "Precision piping & zip fit · Washable linen",
    tag: "Custom-Stitched",
    image: "/products/sofa-1.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "sofa-2",
    title: "Classic Chesterfield Re-Upholstery",
    category: "Upholstery & Sofas",
    spec: "Deep button tufting · Suede & velvet grades",
    tag: "Custom-Stitched",
    image: "/products/sofa-2.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.velvet,
  },
  {
    id: "upholstery-3",
    title: "Herringbone Cotton-Linen Blend",
    category: "Upholstery & Sofas",
    spec: "Breathable coastal weave · Accent chairs",
    tag: "Custom-Stitched",
    image: "/products/upholstery-3.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "sofa-3",
    title: "Bespoke Diwan & Cushion Set",
    category: "Upholstery & Sofas",
    spec: "Coordinated bolsters · Hand-finished seams",
    tag: "Custom-Stitched",
    image: "/products/sofa-3.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "upholstery-4",
    title: "Textured Jacquard Seating Fabric",
    category: "Upholstery & Sofas",
    spec: "High-durability weave · Formal drawing rooms",
    tag: "Custom-Stitched",
    image: "/products/upholstery-4.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.velvet,
  },
  {
    id: "sofa-4",
    title: "Relaxed Slipcover Lounge Fit",
    category: "Upholstery & Sofas",
    spec: "Removable tailored covers · Easy maintenance",
    tag: "Custom-Stitched",
    image: "/products/sofa-4.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "upholstery-5",
    title: "Performance Suede Micro-Weave",
    category: "Upholstery & Sofas",
    spec: "Water-repellent coating · Recliner & theatre",
    tag: "Custom-Stitched",
    image: "/products/upholstery-5.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "sofa-5",
    title: "Contemporary Sofa & Throw Ensemble",
    category: "Upholstery & Sofas",
    spec: "Custom cushions + matching arm covers",
    tag: "Custom-Stitched",
    image: "/products/sofa-5.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "upholstery-ed-1",
    title: "Architectural Linen Lounge Chair",
    category: "Upholstery & Sofas",
    spec: "Natural oatmeal slub weave · Studio & Living",
    tag: "Custom-Stitched",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80",
    isClientPhoto: false,
    swatches: SWATCH_SETS.linen,
  },

  // ================= WALLPAPERS (6 Real + 2 Editorial) =================
  {
    id: "wallpaper-1",
    title: "Venetian Plaster Textured Wall",
    category: "Wallpapers",
    spec: "Washable vinyl-backed · Feature living walls",
    tag: "Designer Roll",
    image: "/products/wallpaper-1.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "wallpaper-2",
    title: "Botanical Relief Accent Mural",
    category: "Wallpapers",
    spec: "Subtle metallic embossing · Dining & Foyer",
    tag: "Designer Roll",
    image: "/products/wallpaper-2.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.velvet,
  },
  {
    id: "wallpaper-3",
    title: "Raw Silk Grasscloth Texture",
    category: "Wallpapers",
    spec: "Warm horizontal weave · Master headboard",
    tag: "Designer Roll",
    image: "/products/wallpaper-3.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "wallpaper-4",
    title: "Architectural Fluted Geo Motif",
    category: "Wallpapers",
    spec: "Moisture-resistant · Corridors & Studies",
    tag: "Designer Roll",
    image: "/products/wallpaper-4.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "wallpaper-5",
    title: "Heritage Damask Matte Foil",
    category: "Wallpapers",
    spec: "Low-sheen bronze ink · Formal drawing rooms",
    tag: "Designer Roll",
    image: "/products/wallpaper-5.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.velvet,
  },
  {
    id: "wallpaper-6",
    title: "Warm Travertine Stone Finish",
    category: "Wallpapers",
    spec: "Seamless drop-match · TV & Lounge panels",
    tag: "Designer Roll",
    image: "/products/wallpaper-6.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "wallpaper-ed-1",
    title: "Minimalist Limewash Wallcovering",
    category: "Wallpapers",
    spec: "Soft tonal depth · Contemporary bedrooms",
    tag: "Designer Roll",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
    isClientPhoto: false,
    swatches: SWATCH_SETS.linen,
  },

  // ================= CARPETS (4 Real + 2 Editorial) =================
  {
    id: "carpet-1",
    title: "Hand-Tufted Wool Area Rug",
    category: "Carpets",
    spec: "Plush 14mm pile · Living & Centerpiece",
    tag: "Showroom Piece",
    image: "/products/carpet-1.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "carpet-2",
    title: "Geometric Woven Corridor Runner",
    category: "Carpets",
    spec: "Anti-skid cotton backing · Custom lengths",
    tag: "Showroom Piece",
    image: "/products/carpet-2.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "carpet-3",
    title: "Silk-Blend Medallion Carpet",
    category: "Carpets",
    spec: "Lustrous low-pile · Formal seating",
    tag: "Showroom Piece",
    image: "/products/carpet-3.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.velvet,
  },
  {
    id: "carpet-4",
    title: "Artisan Flatweave Dhurrie Rug",
    category: "Carpets",
    spec: "Reversible cotton-wool · Bedrooms & Sit-outs",
    tag: "Showroom Piece",
    image: "/products/carpet-4.jpg",
    isClientPhoto: true,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "carpet-ed-1",
    title: "Sculptural Bouclé Loop Rug",
    category: "Carpets",
    spec: "Organic undyed wool · Quiet luxury grounding",
    tag: "Showroom Piece",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
    isClientPhoto: false,
    swatches: SWATCH_SETS.linen,
  },

  // ================= BED LINENS (Welspun / Spaces / Bombay Dyeing Editorial) =================
  {
    id: "linen-1",
    title: "Welspun 400TC Sateen Bed Set",
    category: "Bed Linens",
    spec: "100% Egyptian-grade cotton · King & Queen",
    tag: "Authorized Welspun",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
    isClientPhoto: false,
    swatches: SWATCH_SETS.linen,
  },
  {
    id: "linen-2",
    title: "Spaces Breathable Percale Suite",
    category: "Bed Linens",
    spec: "Crisp matte finish · Coordinated pillow shams",
    tag: "Authorized Spaces",
    image:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80",
    isClientPhoto: false,
    swatches: SWATCH_SETS.earth,
  },
  {
    id: "linen-3",
    title: "Bombay Dyeing Heritage Comforter",
    category: "Bed Linens",
    spec: "All-season microfiber fill · Reversible weave",
    tag: "Bombay Dyeing",
    image:
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80",
    isClientPhoto: false,
    swatches: SWATCH_SETS.velvet,
  },
  {
    id: "linen-4",
    title: "Custom Embroidered Cushion Trio",
    category: "Bed Linens",
    spec: "Concealed zippers · Feather-touch inserts",
    tag: "Custom-Stitched",
    image:
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80",
    isClientPhoto: false,
    swatches: SWATCH_SETS.linen,
  },
];

export const SHOP_THE_LOOK_ITEMS: ProductItem[] = [
  PRODUCTS.find((p) => p.id === "curtain-1")!,
  PRODUCTS.find((p) => p.id === "upholstery-1")!,
  PRODUCTS.find((p) => p.id === "carpet-1")!,
];

export interface ShowroomInfo {
  id: "governorpet" | "patamata";
  name: string;
  badge: string;
  address: string;
  landmark: string;
  hours: string;
  sundayNote: string;
  accessibilityNote?: string;
  phoneDisplay: string;
  phoneHref: string;
  directionsUrl: string;
}

export const SHOWROOMS: ShowroomInfo[] = [
  {
    id: "governorpet",
    name: "Governorpet (Flagship)",
    badge: "Established 1993",
    address: "Hotel Paradise Premises, Congress Office Road, Governorpet, Vijayawada, Andhra Pradesh",
    landmark: "Congress Office Road · Hotel Paradise Premises",
    hours: "Mon – Sat: 10:30 AM – 8:30 PM",
    sundayNote: "Closed on Sundays",
    accessibilityNote:
      "Main entrance is up a short flight of marble steps — enjoy our complimentary Onsite Home Measurement service for effortless convenience.",
    phoneDisplay: "+91 92901 31087",
    phoneHref: "tel:+919290131087",
    directionsUrl: GOOGLE_PROFILE_URL,
  },
  {
    id: "patamata",
    name: "Patamata Branch",
    badge: "Open Sundays: 11 AM – 6 PM",
    address:
      "Pantakaluva Road, Opposite MedPlus Pharmacy / RTC Colony 3rd Road, Patamata, Vijayawada, Andhra Pradesh",
    landmark: "Opposite MedPlus Pharmacy · RTC Colony 3rd Road",
    hours: "Mon – Sat: 10:30 AM – 8:30 PM",
    sundayNote: "Open Sundays: 11:00 AM – 6:00 PM",
    phoneDisplay: "+91 92901 31087",
    phoneHref: "tel:+919290131087",
    directionsUrl: GOOGLE_PROFILE_URL,
  },
];

export const VERIFIED_REVIEWS = [
  {
    id: "rev-1",
    author: "Srinivas Rao K.",
    location: "Benz Circle, Vijayawada",
    rating: 5,
    quote:
      "Unmatched fabric variety in Vijayawada. Their team visited our new home for measurements and delivered custom-stitched blackout curtains the very same evening.",
  },
  {
    id: "rev-2",
    author: "Lakshmi Prasanna M.",
    location: "Patamata, Vijayawada",
    rating: 5,
    quote:
      "We furnished our entire 3BHK—Roman blinds, sofa upholstery, and Welspun bed linens—from the Patamata branch. Honest guidance and fair, transparent pricing.",
  },
  {
    id: "rev-3",
    author: "Arjun Varma",
    location: "Governorpet, Vijayawada",
    rating: 5,
    quote:
      "Our family has trusted Paradise Furnishing Fabrics since the 1990s. The stitching finish on their pleated drapes and custom sofa covers is simply top-class.",
  },
];
