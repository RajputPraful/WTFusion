export const categories = [
  { slug: "chicken", name: "Chicken Masala", image: "/images/recipes/traditional-chicken-curry.jpg" },
  { slug: "meat", name: "Meat Masala", image: "/images/recipes/home-style-mutton-curry.jpg" },
  { slug: "fish", name: "Fish Masala", image: "/images/recipes/tangy-fish-curry.jpg" },
  { slug: "biryani", name: "Biryani Masala", image: "/images/recipes/layered-chicken-biryani.jpg" },
  { slug: "curry", name: "Curry Masala", image: "/images/recipes/mixed-vegetable-curry.jpg" },
  { slug: "pure", name: "Pure Spices", image: "/images/scenes/ground-spices.jpg" },
  { slug: "other", name: "Other Masalas", image: "/images/scenes/whole-spices.jpg" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
export const categoryName = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!.name;
