/**
 * Single source of truth for all Cafe Corner homepage content.
 * Update hours, links, menu highlights and prices here — nowhere else.
 */

export type MenuCategory = "Coffee" | "Shakes" | "Eats" | "Sweets";

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  image: string;
  /** Section id on /menu to deep-link to from this highlight card. */
  menuAnchor: string;
  /** Real price in rupees from `src/content/menu.ts` (shown as a poster price pill). */
  price: number;
  /** Show the price as "from ₹…" when the dish has several options. */
  priceFrom?: boolean;
  /** Short note shown on the card, e.g. "House favourite" */
  note?: string;
};

export const site = {
  name: "Cafe Corner",
  tagline: "Far Beyond Expectations",
  founded: "10 May 2024",
  city: "Tiruchirappalli, Tamil Nadu",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://cafecornertrichycom.vercel.app",
  description:
    "Cafe Corner is a spacious, premium-feel cafe in Trichy serving filter coffee, cold coffee, thick milkshakes, sandwiches, momos, wraps and desserts — with a decorated party space for birthdays, get-togethers and private events.",
  intro:
    "Golden light, strong filter coffee and a corner that feels like yours. A spacious, premium-feel café in the heart of Trichy — serving students, friends and families since May 2024.",
  address: {
    line1: "114, North Andar Street",
    line2: "Trichy – 620012",
    line3: "Tamil Nadu, India",
    full: "114, North Andar Street, Trichy – 620012, Tamil Nadu",
  },
  hours: {
    openMin: 11 * 60 + 30, // 11:30 AM IST
    closeMin: 21 * 60 + 30, // 9:30 PM IST
    openLabel: "11:30 AM",
    closeLabel: "9:30 PM",
    label: "Open Daily · 11:30 AM – 9:30 PM",
  },
  phone: {
    display: "82484 89210",
    tel: "+918248489210",
    whatsapp: "918248489210",
  },
  links: {
    /** On-site menu page (built from src/content/menu.ts). */
    menu: "/menu",
    /** Original Applova digital menu, kept for reference when updating prices in menu.ts. */
    menuSource: "https://digitalmenu.applova.io/webstore/BIZ_1557a2cse5b/menu?session=1780127736448",
    googleReviews:
      // Stable "write a review" link for the verified Google Maps listing
      // (Cafe Corner, 114 N Andar St — place id 0x3baaf500526ef349:0xa467bc9321086af0).
      "https://search.google.com/local/writereview?placeid=0x3baaf500526ef349:0xa467bc9321086af0",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Cafe Corner, 114 North Andar Street, Tiruchirappalli, Tamil Nadu 620012"),
    mapEmbed:
      "https://www.google.com/maps?q=" +
      encodeURIComponent("114, North Andar Street, Tiruchirappalli, Tamil Nadu 620012") +
      "&z=16&output=embed",
    credit: { name: "Syra Solutions", url: "https://syrasolutions.in/" },
  },
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#party", label: "Party Space" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
] as const;

export const story = {
  eyebrow: "Our Story",
  heading: "A corner for every kind of day.",
  paragraphs: [
    "Founded on 10th May 2024, Cafe Corner was created with one vision: to offer a premium café experience at affordable prices.",
    "As one of the pioneers to introduce a spacious, premium-style café in our area, we set out to create a welcoming space where everyone — especially college and hostel students — could enjoy quality food, great ambience, and warm hospitality without paying premium prices.",
    "Built on quality, cleanliness, hygiene, and exceptional service, Cafe Corner is more than just a café — it’s a place to relax, connect, celebrate, and create memories.",
  ],
  quote: "Premium Experience. Affordable Prices. Beyond Expectations.",
  stats: [
    { value: 2024, from: 2000, suffix: "", label: "The year our corner opened" },
    { value: 7, from: 0, suffix: "", label: "Days a week, open for you" },
  ],
} as const;

export const tickerItems = [
  "Filter Coffee",
  "Cold Coffee",
  "Milkshakes",
  "Sandwiches",
  "Momos",
  "Wraps",
  "Crispy Fries",
  "Desserts",
  "Shakes",
  "Sundaes",
] as const;

export const menu = {
  eyebrow: "From the counter",
  heading: "Delicious food, warm memories.",
  intro:
    "A few of the things our regulars keep coming back for. From rich filter coffee and thick milkshakes to freshly made sandwiches, crispy fries, wraps and indulgent desserts.",
  note: "Every dish and every price is on our full menu page.",
  digitalMenuCta: "View Full Menu",
  highlights: [
    {
      id: "filter-coffee",
      name: "Filter Coffee",
      category: "Coffee",
      description: "Frothy, strong and poured the old-school way — the cup our regulars swear by.",
      image: "/images/menu-filter-coffee.jpg",
      menuAnchor: "hot-beverages",
      price: 20,
      note: "House favourite",
    },
    {
      id: "cold-coffee",
      name: "Cold Coffee",
      category: "Coffee",
      description: "Slow-blended, thick and creamy — a favourite on warm Trichy afternoons.",
      image: "/images/menu-cold-coffee.jpg",
      menuAnchor: "cold-beverages",
      price: 80,
    },
    {
      id: "milkshake",
      name: "Thick Milkshake",
      category: "Shakes",
      description: "Spoon-stands-up thick and generously topped. Pick your favourite flavour.",
      image: "/images/menu-milkshake.jpg",
      menuAnchor: "cold-beverages",
      price: 60,
      priceFrom: true,
    },
    {
      id: "sandwich",
      name: "Grilled Sandwich",
      category: "Eats",
      description: "Crisp buttery toast with melty cheese and fresh veggies, pressed hot to order.",
      image: "/images/menu-sandwich.jpg",
      menuAnchor: "sandwich",
      price: 60,
      priceFrom: true,
    },
    {
      id: "momos",
      name: "Steamed Momos",
      category: "Eats",
      description: "Soft, hot dumplings served with a punchy red chutney on the side.",
      image: "/images/menu-momos.jpg",
      menuAnchor: "momos",
      price: 70,
    },
    {
      id: "wrap",
      name: "Crispy Wrap",
      category: "Eats",
      description: "A warm, griddled wrap packed with crunchy veggies and house sauce.",
      image: "/images/menu-wrap.jpg",
      menuAnchor: "wrap",
      price: 60,
    },
    {
      id: "fries",
      name: "Crispy Fries",
      category: "Eats",
      description: "Golden, lightly salted and served hot with a dip for the table.",
      image: "/images/menu-fries.jpg",
      menuAnchor: "starter",
      price: 50,
    },
    {
      id: "brownie-sundae",
      name: "Brownie Sundae",
      category: "Sweets",
      description: "Warm chocolate brownie, cold vanilla ice cream and chocolate sauce. Hard to share.",
      image: "/images/menu-sundae.jpg",
      menuAnchor: "desserts",
      price: 80,
      note: "Sweet finish",
    },
  ] satisfies MenuItem[],
} as const;

export const menuPage = {
  eyebrow: "Cafe Corner · Digital Menu",
  heading: "The full menu.",
  intro:
    "Every dish, drink and dip we serve — with prices. Browse the whole menu or search for exactly what you’re craving.",
  searchPlaceholder: "Search momos, cold coffee, pizza…",
  quickPicks: ["Cold Coffee", "Momos", "Pizza", "Mojito", "Brownie"] as const,
  emptyTitle: "Nothing on the menu matches that.",
  emptyBody: "Try a shorter word like “coffee”, “momos” or “pizza”, or browse the categories above.",
  closingHeading: "Craving something? Come by the corner.",
  closingBody:
    "We don’t take online orders, but we’re a call or a WhatsApp message away for takeaways, party enquiries and anything else.",
  callLabel: "Call us",
  whatsappLabel: "WhatsApp us",
  directionsLabel: "Find us",
} as const;

export const amenityCategories = ["All", "Coffee", "Shakes", "Eats", "Sweets"] as const;

export const amenities = {
  eyebrow: "Why Cafe Corner",
  heading: "Premium feel. Student-friendly prices.",
  items: [
    {
      icon: "sofa",
      title: "Spacious & comfy",
      text: "Room for groups, laptops and long conversations — no rushing you out.",
    },
    {
      icon: "wifi",
      title: "Wi-Fi & charging",
      text: "Settle in with your laptop or your crew; we’ve got your battery and bandwidth.",
    },
    {
      icon: "sparkles",
      title: "Clean & hygienic",
      text: "Clean tables, fresh preparation and careful service, every single day.",
    },
    {
      icon: "wallet",
      title: "Honest pricing",
      text: "A premium café experience planned for college and hostel budgets.",
    },
  ],
} as const;

export const party = {
  eyebrow: "Celebrate with us",
  heading: "Your celebrations deserve a perfect corner.",
  body: "Cafe Corner offers a dedicated, beautifully decorated party space for birthdays, get-togethers, corporate meets, and private events. Packages are available for groups of all sizes. Tell us a little about your plan and we’ll take it from there.",
  features: ["Private space", "Custom packages", "Flexible timings"],
  occasions: ["Birthday", "Get-together", "Corporate meet", "Private party"] as const,
  guestOptions: ["5–10 guests", "10–20 guests", "20–40 guests", "40+ guests"] as const,
  images: [
    {
      src: "/images/party.jpg",
      alt: "Birthday party corner at Cafe Corner — a copper, silver and white balloon arch, a glowing ‘Happy Birthday’ sign and a light-up ‘20’ on a decorated table",
    },
    {
      src: "/images/party-2.jpg",
      alt: "Close-up of the decorated party table with the light-up ‘20’ sign and balloon arch at Cafe Corner",
    },
    {
      src: "/images/party-3.jpg",
      alt: "The glowing ‘Happy Birthday’ sign framed by copper and silver balloons at Cafe Corner",
    },
  ],
} as const;

export const reviews = {
  eyebrow: "Kind words",
  heading: "What our guests say.",
  cta: "Leave us a Google Review",
  items: [
    {
      name: "Aravind Kumar",
      source: "via Google",
      rating: 5,
      quote:
        "Perfect spot to unwind after a long day. The filter coffee is exactly the way my grandmother used to make it. Cozy, quiet and well-lit.",
    },
    {
      name: "Priya Sundaram",
      source: "via Google",
      rating: 5,
      quote:
        "I come here every weekend with my laptop. Great Wi-Fi, friendly staff, and the cold coffee is honestly the best in Trichy.",
    },
    {
      name: "Ramesh Iyer",
      source: "via Google",
      rating: 5,
      quote:
        "We hosted my daughter’s birthday in their party space. They took care of everything. The brownies were a hit with the kids.",
    },
  ],
} as const;

export const visit = {
  eyebrow: "Find us",
  heading: "Come say hello.",
  note: "We do not accept online orders or reservations. For all queries, please reach us directly.",
  whatsappMessage: "Hi, I have a query about Cafe Corner.",
  callLabel: "Call Us",
  mapTitle: "Map showing Cafe Corner at 114, North Andar Street, Trichy",
} as const;

export const coffeeSpotlight = {
  eyebrow: "From the hot beverages",
  heading: "Slow down with an Irish Coffee.",
  accent: "Irish Coffee.",
  priceLabel: "Hot & creamy",
  cta: "See hot beverages",
} as const;

/** Build a wa.me link with a pre-filled message. */
export function whatsappLink(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
