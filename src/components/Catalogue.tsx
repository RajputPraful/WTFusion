"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { CategoryFilters } from "./CategoryFilters";
import { ProductCard } from "./ProductCard";

export function Catalogue() {
  const router = useRouter();
  const param = useSearchParams().get("category") ?? "all";
  const active = categories.some((c) => c.slug === param) ? param : "all";
  const shown = products.filter((p) => active === "all" || p.category === active);

  return (
    <>
      <CategoryFilters label="Filter products by category" active={active} options={[{ slug: "all", name: "All Products" }, ...categories]}
        onChange={(s) => router.replace(s === "all" ? "/products" : `/products?category=${s}`, { scroll: false })} />
      <p className="my-6 text-sm text-earth" aria-live="polite">{shown.length} {shown.length === 1 ? "product" : "products"}</p>
      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li layout key={p.slug} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }}>
              <ProductCard product={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {shown.length === 0 && <p>No products in this category yet. Choose “All Products” to see the full range.</p>}
    </>
  );
}
