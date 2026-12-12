import type { CategorySlug } from "./categories";

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  /** Accent colour of the ground spice */
  color: string;
  image: string;
  short: string;
  about: string;
  featured?: boolean;
  recommendedUses: string[];
  dishes: string[];
  howToUse: string[];
  recipe: string;
  /* Supply only verified company information. Omitted fields show as "to be supplied". */
  flavour?: string;
  aroma?: string;
  ingredients?: string[];
  composition?: string;
  allergens?: string;
  packSizes?: string[];
  storage?: string;
  shelfLife?: string;
  manufacturing?: string;
};

const pack = (slug: string) => `/images/pack/${slug}.jpg`;
const blendSteps = (amount: string) => [
  `Start with about ${amount}, then adjust to taste.`,
  "Add it after the onions, ginger and garlic have softened, on a low flame so the spices do not burn.",
  "Add a splash of water and cook the masala until oil shows at the edges before adding liquid.",
];

export const products: Product[] = [
  {
    slug: "chicken-masala", name: "Chicken Masala", category: "chicken", color: "#b4461c", image: pack("chicken-masala"), featured: true,
    short: "A blend for home-style chicken curries, dry roasts and marinades.",
    about: "A blended masala made for chicken. Use it as the main spice in a gravy, or rub it into the meat before roasting.",
    recommendedUses: ["Curry gravies", "Dry roasts", "Marinades"], dishes: ["Chicken curry", "Pepper chicken dry", "Chicken keema"],
    howToUse: blendSteps("2 tablespoons for 500 g of chicken"), recipe: "traditional-chicken-curry",
  },
  {
    slug: "meat-masala", name: "Meat Masala", category: "meat", color: "#7d2e18", image: pack("meat-masala"), featured: true,
    short: "A blend for slow-cooked mutton and other meat gravies.",
    about: "A blended masala made for dishes that simmer for a long time, where the spices have to hold up to rich meat.",
    recommendedUses: ["Slow-cooked gravies", "Pressure-cooker curries", "Keema"], dishes: ["Mutton curry", "Keema matar", "Meat stew"],
    howToUse: blendSteps("2 tablespoons for 500 g of meat"), recipe: "home-style-mutton-curry",
  },
  {
    slug: "fish-masala", name: "Fish Masala", category: "fish", color: "#c2571b", image: pack("fish-masala"), featured: true,
    short: "A blend for fish curries and pan-fried fish.",
    about: "A blended masala made for fish. It can be used in a thin, tangy curry or as a coating for frying.",
    recommendedUses: ["Fish curry", "Fry marinades", "Prawn masala"], dishes: ["Tangy fish curry", "Tawa fish fry", "Prawn curry"],
    howToUse: blendSteps("1½ tablespoons for 500 g of fish"), recipe: "tangy-fish-curry",
  },
  {
    slug: "biryani-masala", name: "Biryani Masala", category: "biryani", color: "#8d5524", image: pack("biryani-masala"), featured: true,
    short: "A blend for layered biryanis and spiced rice.",
    about: "A blended masala for biryani, used in the marinade and between the layers of rice.",
    recommendedUses: ["Biryani marinade", "Pulao", "Spiced rice"], dishes: ["Chicken biryani", "Vegetable biryani", "Egg pulao"],
    howToUse: ["Start with about 2 tablespoons for 500 g of chicken and 300 g of rice.", "Mix most of it into the curd marinade.", "Sprinkle the rest between the rice layers before sealing the pot."],
    recipe: "layered-chicken-biryani",
  },
  {
    slug: "curry-masala", name: "Curry Masala", category: "curry", color: "#c47a1e", image: pack("curry-masala"), featured: true,
    short: "An all-round blend for vegetable and everyday curries.",
    about: "A general-purpose blended masala for the curries that turn up through the week.",
    recommendedUses: ["Vegetable curries", "Egg curry", "Legume gravies"], dishes: ["Mixed vegetable curry", "Egg curry", "Chickpea curry"],
    howToUse: blendSteps("1½ tablespoons for 600 g of vegetables"), recipe: "mixed-vegetable-curry",
  },
  {
    slug: "garam-masala", name: "Garam Masala", category: "other", color: "#6b3b1f", image: pack("garam-masala"), featured: true,
    short: "A warming finishing blend, added towards the end of cooking.",
    about: "A blended masala usually added near the end of cooking so its aroma stays in the dish.",
    recommendedUses: ["Finishing gravies", "Paneer dishes", "Stuffings"], dishes: ["Matar paneer", "Dal makhani", "Samosa filling"],
    howToUse: ["Use ½ to 1 teaspoon for a dish serving four.", "Stir it in during the last two minutes of cooking.", "Cover the pan and rest briefly before serving."],
    recipe: "matar-paneer",
  },
  {
    slug: "turmeric-powder", name: "Turmeric Powder", category: "pure", color: "#d9980f", image: pack("turmeric-powder"),
    short: "Ground turmeric for colour and an earthy base note.",
    about: "Ground turmeric, a staple of dals, curries, pickles and marinades.",
    flavour: "Earthy and mildly bitter.", aroma: "Warm and woody.",
    recommendedUses: ["Dals", "Curries", "Marinades", "Pickles"], dishes: ["Dal tadka", "Lemon rice", "Vegetable stir-fries"],
    howToUse: ["Use ¼ to ½ teaspoon for a dish serving four.", "Add it to hot oil or simmering liquid.", "Avoid scorching it, which turns it bitter."],
    recipe: "dal-tadka",
  },
  {
    slug: "red-chilli-powder", name: "Red Chilli Powder", category: "pure", color: "#a81e12", image: pack("red-chilli-powder"),
    short: "Ground red chilli for heat and colour.",
    about: "Ground dried red chilli, used to set the heat and colour of a dish.",
    flavour: "Hot and sharp.", aroma: "Fruity and pungent.",
    recommendedUses: ["Curries", "Dry roasts", "Chutneys"], dishes: ["Spicy roast potatoes", "Red chutney", "Chicken fry"],
    howToUse: ["Start with ½ teaspoon and add more to taste.", "Add to oil off the flame or on low heat to keep the colour bright."],
    recipe: "spicy-roast-potatoes",
  },
  {
    slug: "coriander-powder", name: "Coriander Powder", category: "pure", color: "#a98a4c", image: pack("coriander-powder"),
    short: "Ground coriander seed to round out and thicken gravies.",
    about: "Ground coriander seed, the quiet base of many Indian gravies and dry vegetable dishes.",
    flavour: "Mild, citrusy and slightly sweet.", aroma: "Fresh and nutty.",
    recommendedUses: ["Gravies", "Dry vegetable dishes", "Marinades"], dishes: ["Aloo gobi", "Bhindi masala", "Chana"],
    howToUse: ["Use 1 to 2 teaspoons for a dish serving four.", "Add with the other ground spices and cook on low heat."],
    recipe: "aloo-gobi",
  },
  {
    slug: "sambar-masala", name: "Sambar Masala", category: "other", color: "#b8561a", image: pack("sambar-masala"),
    short: "A blend for sambar with lentils and vegetables.",
    about: "A blended masala for sambar, the South Indian lentil and vegetable stew.",
    recommendedUses: ["Sambar", "Vegetable stews", "Lentil soups"], dishes: ["Vegetable sambar", "Drumstick sambar", "Sambar rice"],
    howToUse: blendSteps("2 tablespoons for 150 g of toor dal"), recipe: "vegetable-sambar",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const relatedProducts = (p: Product, n = 3) =>
  [...products.filter((x) => x.slug !== p.slug)]
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category) || Number(b.featured ?? false) - Number(a.featured ?? false))
    .slice(0, n);
