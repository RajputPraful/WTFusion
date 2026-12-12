import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { RecipeBrowser } from "@/components/RecipeBrowser";

export const metadata: Metadata = { title: "Recipes", description: "Chicken, meat, fish, vegetarian and biryani recipes to cook with WTFusion masalas.", alternates: { canonical: "/recipes" } };

export default function RecipesPage() {
  return (
    <>
      <PageHero title="Bring your kitchen to life" subtitle="Full recipes, step by step, each built around one WTFusion masala." image="/images/scenes/cooking-banner.jpg" />
      <section className="section wrap !pt-12"><h2 className="sr-only">All recipes</h2><RecipeBrowser /></section>
    </>
  );
}
