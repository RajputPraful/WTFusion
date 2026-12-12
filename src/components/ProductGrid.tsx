import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
    </ul>
  );
}
