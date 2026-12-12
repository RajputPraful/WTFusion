export const recipeCategories = [
  { slug: "chicken", name: "Chicken Recipes" },
  { slug: "meat", name: "Meat Recipes" },
  { slug: "fish", name: "Fish Recipes" },
  { slug: "vegetarian", name: "Vegetarian Recipes" },
  { slug: "biryani", name: "Biryani Recipes" },
] as const;

export type Step = { title: string; text: string; image?: string };
export type Recipe = {
  slug: string;
  name: string;
  categories: (typeof recipeCategories)[number]["slug"][];
  product: string;
  masalaQty: string;
  intro: string;
  prep: number;
  cook: number;
  serves: number;
  difficulty: "Easy" | "Medium" | "Advanced";
  image: string;
  ingredients: string[];
  steps: Step[];
};

const img = (slug: string, step?: number) => `/images/recipes/${slug}${step ? `-${step}` : ""}.jpg`;
/** Attaches photographs to the first three steps */
const make = (r: Omit<Recipe, "image">): Recipe => ({
  ...r,
  image: img(r.slug),
  steps: r.steps.map((s, i) => (i < 3 ? { ...s, image: img(r.slug, i + 1) } : s)),
});

export const recipes: Recipe[] = [
  make({
    slug: "traditional-chicken-curry", name: "Traditional Indian Chicken Curry", categories: ["chicken"], product: "chicken-masala", masalaQty: "2 tablespoons",
    intro: "A weeknight chicken curry with a deep onion and tomato gravy. Good with steamed rice or hot rotis.",
    prep: 20, cook: 40, serves: 4, difficulty: "Easy",
    ingredients: ["750 g chicken, bone-in pieces", "½ cup thick curd", "½ tsp turmeric powder", "3 tbsp oil", "1 tsp cumin seeds", "1 bay leaf and 3 green cardamom pods", "2 large onions, finely sliced", "1½ tbsp ginger-garlic paste", "2 tomatoes, chopped", "Salt to taste (about 1½ tsp)", "1½ cups hot water", "Fresh coriander and ginger strips to finish"],
    steps: [
      { title: "Fry the onions", text: "Marinate the chicken in curd, turmeric and half the salt. Heat the oil, add cumin, bay leaf and cardamom, then the onions. Fry on medium heat for 10–12 minutes until deep golden." },
      { title: "Build the masala", text: "Add ginger-garlic paste and cook for a minute. Add tomatoes, the chicken masala and the remaining salt. Cook until the tomatoes collapse and oil shows at the edges." },
      { title: "Sear the chicken", text: "Add the chicken with its marinade. Cook on high heat for 6–8 minutes, turning, so every piece is coated and lightly seared." },
      { title: "Simmer", text: "Pour in the hot water, cover and simmer for 18–20 minutes until the chicken is cooked through (75°C at the thickest part) and the gravy has thickened." },
      { title: "Finish", text: "Rest for 5 minutes. Top with coriander and ginger strips." },
    ],
  }),
  make({
    slug: "home-style-mutton-curry", name: "Home-Style Mutton Curry", categories: ["meat"], product: "meat-masala", masalaQty: "2 tablespoons",
    intro: "Mutton cooked slowly until it gives way, in a dark gravy that tastes better after a short rest.",
    prep: 20, cook: 75, serves: 4, difficulty: "Medium",
    ingredients: ["750 g mutton, bone-in", "4 tbsp oil or ghee", "3 onions, sliced", "2 tbsp ginger-garlic paste", "2 tomatoes, chopped", "⅓ cup curd", "½ tsp turmeric powder", "Salt to taste (about 1½ tsp)", "2 cups hot water", "Fresh coriander"],
    steps: [
      { title: "Brown the onions", text: "Heat the oil in a heavy pot and fry the onions for 15 minutes until well browned." },
      { title: "Add the masala", text: "Stir in ginger-garlic paste, then tomatoes, turmeric, salt and the meat masala. Cook until thick and glossy." },
      { title: "Sear the mutton", text: "Add the mutton and curd. Fry on medium-high heat for 10 minutes." },
      { title: "Cook until tender", text: "Add hot water, cover and simmer for 50–60 minutes, stirring now and then. In a pressure cooker, cook for about 6 whistles." },
      { title: "Rest and serve", text: "Rest for 10 minutes and finish with coriander." },
    ],
  }),
  make({
    slug: "tangy-fish-curry", name: "Tangy Fish Curry", categories: ["fish"], product: "fish-masala", masalaQty: "1½ tablespoons",
    intro: "A light, sour curry that cooks quickly. The fish goes in last so it stays whole.",
    prep: 15, cook: 25, serves: 4, difficulty: "Easy",
    ingredients: ["500 g firm fish, in thick slices", "½ tsp turmeric powder", "3 tbsp oil", "½ tsp mustard seeds", "¼ tsp fenugreek seeds", "10 curry leaves", "1 onion, finely chopped", "2 tomatoes, puréed", "1 tbsp tamarind paste", "Salt to taste", "1½ cups water", "2 green chillies, slit"],
    steps: [
      { title: "Temper", text: "Rub the fish with turmeric and salt. Heat oil, splutter mustard and fenugreek seeds, add curry leaves and onion, and cook until soft." },
      { title: "Make the base", text: "Add tomato purée and the fish masala. Cook for 6–7 minutes until the oil separates." },
      { title: "Add the fish", text: "Add tamarind, water and chillies and boil for 5 minutes. Slide in the fish in a single layer." },
      { title: "Poach gently", text: "Simmer for 8–10 minutes, swirling the pan and not stirring, until the fish flakes easily." },
    ],
  }),
  make({
    slug: "layered-chicken-biryani", name: "Layered Chicken Biryani", categories: ["biryani", "chicken"], product: "biryani-masala", masalaQty: "2 tablespoons",
    intro: "Marinated chicken under par-cooked basmati, sealed and finished on a low flame.",
    prep: 60, cook: 50, serves: 5, difficulty: "Advanced",
    ingredients: ["700 g chicken, bone-in", "400 g basmati rice", "¾ cup curd", "1½ tbsp ginger-garlic paste", "3 onions, thinly sliced", "4 tbsp ghee or oil", "A pinch of saffron in 3 tbsp warm milk", "½ cup mint and coriander leaves", "2 bay leaves, 4 cloves, 3 cardamom pods", "Salt to taste"],
    steps: [
      { title: "Fry the onions", text: "Soak the rice for 30 minutes. Fry the onions in ghee until brown and crisp; set half aside." },
      { title: "Marinate the chicken", text: "Mix chicken with curd, ginger-garlic paste, most of the biryani masala, salt, herbs and the remaining onions. Rest for at least 30 minutes, then cook in the pot for 12 minutes." },
      { title: "Layer the rice", text: "Boil the rice with whole spices and salt until 70% cooked. Drain and spread over the chicken. Top with saffron milk, the reserved onions and remaining masala." },
      { title: "Seal and steam", text: "Cover tightly and cook on the lowest flame for 25 minutes. Check the chicken is cooked through." },
      { title: "Rest and serve", text: "Rest for 10 minutes, then lift from the bottom so each plate gets both layers." },
    ],
  }),
  make({
    slug: "mixed-vegetable-curry", name: "Mixed Vegetable Curry", categories: ["vegetarian"], product: "curry-masala", masalaQty: "1½ tablespoons",
    intro: "Potato, cauliflower, carrot and peas in one pan, ready in under an hour.",
    prep: 20, cook: 30, serves: 4, difficulty: "Easy",
    ingredients: ["2 potatoes, cubed", "½ cauliflower, in florets", "2 carrots, diced", "½ cup green peas", "3 tbsp oil", "1 tsp cumin seeds", "1 onion, chopped", "1 tbsp ginger-garlic paste", "2 tomatoes, puréed", "Salt to taste", "1 cup water"],
    steps: [
      { title: "Soften the onion", text: "Heat oil, add cumin, then onion. Cook until golden and add ginger-garlic paste." },
      { title: "Add the masala", text: "Add tomato purée, curry masala and salt. Cook until thick." },
      { title: "Add the vegetables", text: "Tip in potatoes, cauliflower and carrots and coat them well for 3–4 minutes." },
      { title: "Simmer", text: "Add water, cover and cook for 15 minutes. Add peas and cook 5 minutes more." },
    ],
  }),
  make({
    slug: "matar-paneer", name: "Matar Paneer", categories: ["vegetarian"], product: "garam-masala", masalaQty: "1 teaspoon",
    intro: "Paneer and peas in a tomato gravy, with garam masala added at the end for aroma.",
    prep: 15, cook: 25, serves: 4, difficulty: "Easy",
    ingredients: ["250 g paneer, cubed", "1 cup green peas", "2 tbsp oil and 1 tbsp butter", "1 onion, chopped", "1 tbsp ginger-garlic paste", "3 tomatoes, puréed", "1 tsp coriander powder", "½ tsp red chilli powder", "¼ tsp turmeric powder", "2 tbsp cream", "Salt to taste"],
    steps: [
      { title: "Cook the onion", text: "Heat oil and butter and cook the onion until soft. Add ginger-garlic paste." },
      { title: "Build the gravy", text: "Add tomato purée, coriander, chilli, turmeric and salt. Cook for 8–10 minutes." },
      { title: "Add paneer and peas", text: "Add peas and ¾ cup water, simmer 6 minutes, then fold in the paneer." },
      { title: "Finish", text: "Stir in the garam masala and cream. Cover and rest for 2 minutes." },
    ],
  }),
  make({
    slug: "dal-tadka", name: "Turmeric Dal Tadka", categories: ["vegetarian"], product: "turmeric-powder", masalaQty: "½ teaspoon",
    intro: "Soft yellow lentils with a sizzling cumin and garlic tempering poured over the top.",
    prep: 10, cook: 35, serves: 4, difficulty: "Easy",
    ingredients: ["1 cup toor dal", "3 cups water", "2 tbsp ghee", "1 tsp cumin seeds", "4 garlic cloves, sliced", "2 dried red chillies", "1 onion, chopped", "1 tomato, chopped", "Salt to taste", "Fresh coriander"],
    steps: [
      { title: "Start the base", text: "Rinse the dal well. Cook the onion in 1 tablespoon of ghee until soft." },
      { title: "Add turmeric", text: "Add tomato, turmeric and salt and cook for 3 minutes." },
      { title: "Cook the dal", text: "Add dal and water. Pressure cook for 3–4 whistles, or simmer for 30 minutes, then whisk until smooth." },
      { title: "Pour the tadka", text: "Heat the remaining ghee, fry cumin, garlic and dried chillies until fragrant, and pour over the dal." },
    ],
  }),
  make({
    slug: "spicy-roast-potatoes", name: "Spicy Roast Potatoes", categories: ["vegetarian"], product: "red-chilli-powder", masalaQty: "1 teaspoon",
    intro: "Crisp-edged potatoes with a bright red chilli coating. A side that disappears first.",
    prep: 10, cook: 30, serves: 4, difficulty: "Easy",
    ingredients: ["600 g baby potatoes", "3 tbsp oil", "½ tsp mustard seeds", "10 curry leaves", "1 onion, chopped", "4 garlic cloves, crushed", "¼ tsp turmeric powder", "1 tsp coriander powder", "Salt to taste", "A squeeze of lemon"],
    steps: [
      { title: "Temper", text: "Boil the potatoes until just tender and halve them. Heat oil, splutter mustard seeds, add curry leaves and onion." },
      { title: "Bloom the chilli", text: "Lower the heat. Add garlic, red chilli, turmeric, coriander, salt and a splash of water." },
      { title: "Toss", text: "Add the potatoes and turn until coated." },
      { title: "Crisp", text: "Spread out and cook undisturbed for 10 minutes, turning twice. Finish with lemon." },
    ],
  }),
  make({
    slug: "aloo-gobi", name: "Aloo Gobi", categories: ["vegetarian"], product: "coriander-powder", masalaQty: "2 teaspoons",
    intro: "A dry potato and cauliflower dish where coriander does the quiet work.",
    prep: 15, cook: 30, serves: 4, difficulty: "Easy",
    ingredients: ["1 medium cauliflower, in florets", "2 potatoes, cubed", "3 tbsp oil", "1 tsp cumin seeds", "1 onion, chopped", "1 tbsp ginger, grated", "1 tomato, chopped", "½ tsp turmeric powder", "½ tsp red chilli powder", "Salt to taste", "Fresh coriander"],
    steps: [
      { title: "Cumin and onion", text: "Heat oil, add cumin, then onion and ginger. Cook until lightly golden." },
      { title: "Add spices", text: "Add tomato, coriander powder, turmeric, chilli and salt. Cook until soft." },
      { title: "Add vegetables", text: "Add potatoes and cauliflower and toss to coat." },
      { title: "Cover and cook", text: "Cook covered on low heat for 18–20 minutes with a sprinkle of water, stirring gently. Finish with coriander." },
    ],
  }),
  make({
    slug: "vegetable-sambar", name: "Vegetable Sambar", categories: ["vegetarian"], product: "sambar-masala", masalaQty: "2 tablespoons",
    intro: "Lentils and vegetables in a tamarind broth, for rice, idli or dosa.",
    prep: 20, cook: 40, serves: 5, difficulty: "Medium",
    ingredients: ["150 g toor dal", "2 drumsticks, cut", "1 carrot, sliced", "8 shallots", "1 tomato, chopped", "1½ tbsp tamarind paste", "½ tsp turmeric powder", "2 tbsp oil", "½ tsp mustard seeds, curry leaves and a pinch of asafoetida", "Salt to taste"],
    steps: [
      { title: "Cook the dal", text: "Cook dal with turmeric until completely soft and mash. Meanwhile soften the shallots in a little oil." },
      { title: "Add tamarind and masala", text: "Add tomato, tamarind, sambar masala, salt and 2 cups water. Boil for 5 minutes." },
      { title: "Cook the vegetables", text: "Add drumsticks and carrot and simmer until tender." },
      { title: "Combine and temper", text: "Stir in the dal and simmer 5 minutes. Temper mustard seeds, curry leaves and asafoetida in oil and pour over." },
    ],
  }),
];

export const getRecipe = (slug: string) => recipes.find((r) => r.slug === slug);
