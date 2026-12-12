import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { recipes } from "@/data/recipes";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/products", "/recipes", "/contact", "/privacy", ...products.map((p) => `/products/${p.slug}`), ...recipes.map((r) => `/recipes/${r.slug}`)];
  return paths.map((p) => ({ url: site.url + p }));
}
