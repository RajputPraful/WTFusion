/**
 * Company details. Leave a value as "" until it is confirmed: the site then shows a
 * clearly marked placeholder instead of an invented fact or a dead link.
 */
export const site = {
  name: "WTFusion",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  description:
    "WTFusion makes Indian masalas and spices. Explore the range, cook the recipes and get in touch.",
  footerLine: "Indian masalas and spices for everyday cooking and special meals.",
  address: "",
  email: "",
  phone: "",
  hours: "",
  /** Paste the "Embed a map" src URL from Google Maps */
  mapEmbedUrl: "",
  social: { instagram: "", facebook: "", youtube: "" },
};

/** Editable brand copy. Review every line before launch. */
export const copy = {
  introduction: [
    "WTFusion is an Indian masala and spice brand. Our range covers blends for chicken, meat, fish, biryani and curries, along with pure ground spices.",
    "Every product page tells you how to use the masala and gives you a full recipe to cook with it.",
  ],
  why: [
    { title: "Authentic Flavours", text: "Blends built around the dishes Indian kitchens cook most.", pending: "Company to confirm" },
    { title: "Carefully Selected Ingredients", text: "How and where ingredients are chosen.", pending: "Sourcing details awaited" },
    { title: "Quality-Focused Manufacturing", text: "How each batch is made, checked and packed.", pending: "Manufacturing details awaited" },
    { title: "Made for Every Kitchen", text: "Recipes for first-time cooks and experienced ones alike.", pending: "" },
  ],
  /** Add founder, journey etc. here once supplied. Empty strings render as placeholders. */
  about: {
    introduction: "",
    philosophy: "",
    founderName: "",
    founderStory: "",
    quality: "",
    sourcing: "",
    manufacturing: "",
    timeline: [
      { year: "", title: "The beginning", text: "" },
      { year: "", title: "First products", text: "" },
      { year: "", title: "WTFusion today", text: "" },
    ],
  },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Our Products" },
  { href: "/recipes", label: "Recipes" },
  { href: "/contact", label: "Contact Us" },
];
