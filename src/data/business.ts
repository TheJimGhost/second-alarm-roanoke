import type { ImageMetadata } from "astro";

import heroBarImg from "../assets/shop/hero-bar.jpg";
import pubFoodImg from "../assets/shop/pub-food.jpg";
import coldDrinksImg from "../assets/shop/cold-drinks.jpg";
import poolTablesImg from "../assets/shop/pool-tables.jpg";
import karaokeNightImg from "../assets/shop/karaoke-night.jpg";
import patioHangoutImg from "../assets/shop/patio-hangout.jpg";

export const BUSINESS = {
  name: "Second Alarm",
  shortName: "Second Alarm",
  tagline: "Sports Bar & Neighborhood Hangout",
  street: "4608 Williamson Rd",
  city: "Roanoke",
  state: "VA",
  zip: "24012",
  fullAddress: "4608 Williamson Rd, Roanoke, VA 24012",
  phoneDisplay: "(540) 366-2391",
  phoneHref: "tel:+15403662391",
  phoneE164: "+15403662391",
  lat: 37.3139045,
  lng: -79.9530446,
  rating: "4.4",
  priceRange: "$",
  hoursSummary: "Open Daily · 12:00 PM – 12:00 AM",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Second+Alarm+4608+Williamson+Rd+Roanoke+VA+24012",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=4608+Williamson+Rd,+Roanoke,+VA+24012",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-79.9585%2C37.3105%2C-79.9475%2C37.3175&layer=mapnik&marker=37.3139045%2C-79.9530446",
  siteUrl: "https://secondalarmroanoke.com",
} as const;

export const SHOP_IMAGES = {
  heroBar: heroBarImg,
  pubFood: pubFoodImg,
  coldDrinks: coldDrinksImg,
  poolTables: poolTablesImg,
  karaokeNight: karaokeNightImg,
  patioHangout: patioHangoutImg,
} as const;

export interface HoursRow {
  dayIndex: number; // 0 = Sun ... 6 = Sat
  label: string;
  hours: string;
}

export const HOURS_ROWS: HoursRow[] = [
  { dayIndex: 1, label: "Monday", hours: "12:00 PM – 12:00 AM" },
  { dayIndex: 2, label: "Tuesday", hours: "12:00 PM – 12:00 AM" },
  { dayIndex: 3, label: "Wednesday", hours: "12:00 PM – 12:00 AM" },
  { dayIndex: 4, label: "Thursday", hours: "12:00 PM – 12:00 AM" },
  { dayIndex: 5, label: "Friday", hours: "12:00 PM – 12:00 AM" },
  { dayIndex: 6, label: "Saturday", hours: "12:00 PM – 12:00 AM" },
  { dayIndex: 0, label: "Sunday", hours: "12:00 PM – 12:00 AM" },
];

export interface PillarItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: ImageMetadata;
  alt: string;
}

export const HOSPITALITY_PILLARS: PillarItem[] = [
  {
    id: "hospitality",
    eyebrow: "Williamson Rd Staple",
    title: "Neighborhood Hospitality",
    description:
      "Clean, welcoming, and completely unpretentious. Pull up a stool and expect friendly bartenders and regulars who treat newcomers like family.",
    image: heroBarImg,
    alt: "Warm firehouse-inspired neighborhood pub bar interior with brass lighting and gleaming taps",
  },
  {
    id: "kitchen",
    eyebrow: "Hot From the Kitchen",
    title: "Honest Pub Comfort Food",
    description:
      "From crispy wings and golden toasted grilled cheese to homestyle mashed potatoes regulars rave about, our kitchen keeps it hearty and affordable.",
    image: pubFoodImg,
    alt: "Crispy buffalo wings, toasted grilled cheese sandwich, and creamy mashed potatoes on a pub table",
  },
  {
    id: "pool",
    eyebrow: "Chalk Up a Match",
    title: "Pool Tables & Big Games",
    description:
      "Catch the game on our bar TVs or rack up a friendly game of eight-ball under warm billiard lights—great company without the downtown hassle.",
    image: poolTablesImg,
    alt: "Classic billiard pool table illuminated by a warm brass pub lamp with racked balls and cues",
  },
  {
    id: "karaoke",
    eyebrow: "Live Local Energy",
    title: "Karaoke Nights & Patio",
    description:
      "Step up to the mic on karaoke nights or step outside for fresh Blue Ridge air on our patio seating. Every night feels like a neighborhood gathering.",
    image: karaokeNightImg,
    alt: "Neighborhood pub karaoke microphone bathed in warm brass spotlight and crimson glow",
  },
];

export type MenuCategory = "food" | "drinks" | "nightlife";

export interface MenuItem {
  id: string;
  category: MenuCategory;
  tag: string;
  name: string;
  subtitle: string;
  description: string;
  note: string;
  optionValue: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "crispy-wings",
    category: "food",
    tag: "House Favorite",
    name: "Crispy Pub Wings",
    subtitle: "Served hot with celery & house dip",
    description:
      "Golden, crisp, and sauced to order—one of the top reasons Williamson Road regulars swing by for lunch, dinner, or kickoff.",
    note: "Pair with a cold draft",
    optionValue: "Wings & Game-Day Table",
  },
  {
    id: "grilled-cheese",
    category: "food",
    tag: "Comfort Classic",
    name: "Golden Pub Grilled Cheese",
    subtitle: "Toasted buttery bread & melted cheese",
    description:
      "Simple pub comfort done right—griddled crisp on the outside with rich melted cheese inside, made fresh from the kitchen.",
    note: "Served hot all day",
    optionValue: "Lunch / Pub Kitchen Visit",
  },
  {
    id: "mashed-potatoes",
    category: "food",
    tag: "Roanoke Legend",
    name: "Homestyle Mashed Potatoes",
    subtitle: "Rich, creamy & praised across town",
    description:
      "A surprise local standout that Roanoke regulars consistently call some of the best comfort-food mashed potatoes in the valley.",
    note: "Ask for today's kitchen specials",
    optionValue: "Dinner & Comfort Food",
  },
  {
    id: "bar-bites",
    category: "food",
    tag: "Shareable",
    name: "Classic Bar Fare & Daily Specials",
    subtitle: "No-frills favorites for the whole table",
    description:
      "Hearty pub sandwiches, crispy shareables, and rotating kitchen specials priced fairly for everyday neighborhood hangouts.",
    note: "Call (540) 366-2391 for tonight's specials",
    optionValue: "Group Food & Drinks",
  },
  {
    id: "cold-drafts",
    category: "drinks",
    tag: "Ice Cold",
    name: "Draft & Bottled Beers",
    subtitle: "Frosty pours at neighborhood prices",
    description:
      "Domestic classics, crisp lagers, and cold bottles kept right at the freezing edge—without inflated downtown price tags.",
    note: "Daily local value",
    optionValue: "Cold Drinks at the Bar",
  },
  {
    id: "cocktails",
    category: "drinks",
    tag: "Full Bar",
    name: "Honest Cocktails & Well Pours",
    subtitle: "Poured right by welcoming bartenders",
    description:
      "Classic mixed drinks, bourbon on the rocks, and refreshing bar favorites served fast with genuine Roanoke hospitality.",
    note: "Cash-friendly bar",
    optionValue: "Cocktails & Evening Hangout",
  },
  {
    id: "pool-play",
    category: "nightlife",
    tag: "Game On",
    name: "Pool Tables & Watch Parties",
    subtitle: "Friendly competition every day of the week",
    description:
      "Well-kept pool tables and plenty of screen sightlines make Second Alarm an easy favorite for afternoon matches and evening games.",
    note: "Bring cash for tables",
    optionValue: "Pool Night With Friends",
  },
  {
    id: "karaoke-events",
    category: "nightlife",
    tag: "Local Favorite",
    name: "Karaoke Nights & Patio Hangouts",
    subtitle: "Sing your heart out or relax outside",
    description:
      "Cheer on neighbors during lively karaoke nights or unwind with friends on the outdoor seating area when the Roanoke weather is right.",
    note: "Call for this week's karaoke times",
    optionValue: "Karaoke Night Table",
  },
];

export interface AmenityItem {
  title: string;
  detail: string;
}

export const AMENITIES: AmenityItem[] = [
  { title: "Pool Tables", detail: "Chalk up for casual matches & local regulars" },
  { title: "Karaoke Nights", detail: "Upbeat, supportive crowd & classic tracks" },
  { title: "Outdoor Seating", detail: "Fresh-air patio tables when the weather shines" },
  { title: "Live Sports on TV", detail: "Catch the big game from any seat at the bar" },
  { title: "Cash-Friendly Value", detail: "Honest local prices — bringing cash is handy" },
  { title: "Easy Williamson Rd Parking", detail: "Convenient pull-in lot right at 4608 Williamson Rd" },
];

export type GalleryCategory = "bar" | "food" | "games";

export interface GalleryPhoto {
  id: string;
  category: GalleryCategory;
  label: string;
  caption: string;
  alt: string;
  image: ImageMetadata;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-hero-bar",
    category: "bar",
    label: "The Main Bar",
    caption: "Warm brass lighting, crimson brick accents, and a spotless neighborhood bar ready from noon to midnight.",
    alt: "Warm neighborhood firehouse sports bar interior with brass pendant lights and wooden bar counter",
    image: heroBarImg,
  },
  {
    id: "gal-pub-food",
    category: "food",
    label: "Wings & Comfort Fare",
    caption: "Crispy wings, golden toasted grilled cheese, and famous homestyle mashed potatoes fresh from the kitchen.",
    alt: "Basket of crispy wings, golden grilled cheese sandwich, and creamy mashed potatoes on a pub table",
    image: pubFoodImg,
  },
  {
    id: "gal-cold-drinks",
    category: "food",
    label: "Cold Drafts & Cocktails",
    caption: "Frosty pints and honest pours served at everyday neighborhood prices on Williamson Road.",
    alt: "Two frosty pint glasses of beer and a rocks cocktail on a dark polished mahogany bar",
    image: coldDrinksImg,
  },
  {
    id: "gal-pool-tables",
    category: "games",
    label: "Pool Tables",
    caption: "Rack up a friendly game under vintage brass billiard lights any afternoon or evening.",
    alt: "Well-maintained pool table with racked balls and wooden cues under a warm pub lamp",
    image: poolTablesImg,
  },
  {
    id: "gal-karaoke",
    category: "games",
    label: "Karaoke Nights",
    caption: "Grab the mic and sing with a welcoming Roanoke crowd that cheers for every song.",
    alt: "Vintage chrome karaoke microphone lit by warm brass and crimson pub stage lighting",
    image: karaokeNightImg,
  },
  {
    id: "gal-patio",
    category: "bar",
    label: "Patio Hangout",
    caption: "Relaxed outdoor seating under warm evening string lights right off Williamson Road.",
    alt: "Inviting neighborhood pub outdoor patio seating under warm Edison string lights at twilight",
    image: patioHangoutImg,
  },
];

export interface CommunityHighlight {
  badge: string;
  title: string;
  quote: string;
  meta: string;
}

export const COMMUNITY_HIGHLIGHTS: CommunityHighlight[] = [
  {
    badge: "Hospitality",
    title: "“Treats Everyone Like Family”",
    quote:
      "Roanoke patrons consistently spotlight the owners and bartenders—calling out warm, attentive service that makes first-time visitors feel like lifelong regulars.",
    meta: "Top theme across local Roanoke reviews",
  },
  {
    badge: "Pub Kitchen",
    title: "“Wings, Grilled Cheese & Mashed Potatoes”",
    quote:
      "Guests rave about hearty, unpretentious comfort food—especially crisp wings, melty grilled cheese sandwiches, and homestyle mashed potatoes that punch well above bar-food expectations.",
    meta: "Verified patron menu favorites",
  },
  {
    badge: "Atmosphere",
    title: "“Clean, Well-Lit & Laid-Back”",
    quote:
      "Described by locals as a spotless, welcoming neighborhood hangout with fair drink prices, pool tables, outdoor seating, and fun karaoke nights.",
    meta: "4.4★ neighborhood reputation on Williamson Rd",
  },
];
