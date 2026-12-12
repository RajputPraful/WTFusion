import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogue } from "@/components/Catalogue";
import { PageHero } from "@/components/PageHero";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Our Products",
  description: "Browse WTFusion masala blends and pure spices by category.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero title="Explore the world of WTFusion" subtitle="Discover carefully crafted spice blends designed to bring authentic flavours to your kitchen." image="/images/scenes/spice-table.jpg" />
      <section className="section wrap !pt-12">
        <h2 className="sr-only">Product catalogue</h2>
        <Suspense fallback={<ProductGrid items={products} />}><Catalogue /></Suspense>
      </section>
    </>
  );
}
