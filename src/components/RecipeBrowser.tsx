"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { recipeCategories, recipes } from "@/data/recipes";
import { CategoryFilters } from "./CategoryFilters";
import { RecipeCard } from "./RecipeCard";

export function RecipeBrowser() {
  const [active, setActive] = useState("all");
  const shown = recipes.filter((r) => active === "all" || r.categories.includes(active as never));
  return (
    <>
      <CategoryFilters label="Filter recipes by category" active={active} onChange={setActive} options={[{ slug: "all", name: "All Recipes" }, ...recipeCategories]} />
      <motion.ul layout className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((r) => (
            <motion.li layout key={r.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <RecipeCard recipe={r} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
