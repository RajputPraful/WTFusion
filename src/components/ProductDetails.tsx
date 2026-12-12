import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { categoryName } from "@/data/categories";
import { type Product, relatedProducts } from "@/data/products";
import { getRecipe } from "@/data/recipes";
import { Reveal, RevealImage } from "./Motion";
import { Pending, or } from "./Pending";
import { ProductGrid } from "./ProductGrid";
import { RecipeDetails, RecipeFacts } from "./RecipeDetails";

const Rows = ({ rows }: { rows: [string, React.ReactNode][] }) => (
  <dl>{rows.map(([k, v]) => <div key={k} className="grid gap-1 border-b border-earth/20 py-4 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold">{k}</dt><dd className="leading-7 text-earth">{v}</dd></div>)}</dl>
);

export function ProductDetails({ product: p }: { product: Product }) {
  const recipe = getRecipe(p.recipe);
  const packs = p.packSizes?.join(", ");
  return (
    <>
      <section className="relative overflow-hidden bg-charcoal pb-16 pt-28 text-cream">
        <div aria-hidden className="absolute inset-0 opacity-35" style={{ background: `radial-gradient(70% 90% at 20% 40%, ${p.color}, transparent 70%)` }} />
        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm">
            <ol className="flex flex-wrap items-center gap-1.5 opacity-80">
              <li><Link href="/" className="hover:underline">Home</Link></li><ChevronRight size={14} aria-hidden />
              <li><Link href="/products" className="hover:underline">Products</Link></li><ChevronRight size={14} aria-hidden />
              <li aria-current="page">{p.name}</li>
            </ol>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md shadow-2xl shadow-black/50">
              <Image src={p.image} alt={`${p.name}: placeholder pack image`} fill priority sizes="(min-width:1024px) 450px, 100vw" className="object-cover" />
            </div>
            <div className="hero-in">
              <h1 className="display !text-[clamp(2.4rem,5.5vw,4.6rem)]">{p.name}</h1>
              <div>
                <Link href={`/products?category=${p.category}`} className="text-gold underline underline-offset-4">{categoryName(p.category)}</Link>
                <p className="lead mt-5">{p.short}</p>
                <p className="mt-6"><span className="mr-3 font-semibold">Pack sizes</span>{or(packs, "To be supplied")}</p>
              </div>
              <div className="mt-8">
                {recipe && (
                  <a href="#recipe" className="group flex max-w-md items-center gap-4 border border-cream/25 p-3 hover:border-gold">
                    <span className="relative block h-20 w-28 shrink-0"><Image src={recipe.image} alt="" fill sizes="112px" className="object-cover" /></span>
                    <span><span className="block text-sm opacity-70">Cook with it</span><span className="font-serif text-xl">{recipe.name}</span></span>
                  </a>
                )}
                <Link href="/products" className="btn btn-line mt-4">Back to Products</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Reveal><h2 className="title">About the product</h2><p className="lead mt-6">{p.about}</p></Reveal>
        <Rows rows={[
          ["Flavour profile", or(p.flavour, "To be confirmed by WTFusion")],
          ["Aroma", or(p.aroma, "To be confirmed by WTFusion")],
          ["Recommended uses", p.recommendedUses.join(", ")],
          ["Suitable dishes", p.dishes.join(", ")],
        ]} />
      </section>

      <section className="border-y border-earth/20 bg-[#efe2cd]">
        <div className="section wrap grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="title mb-6">Ingredients</h2>
            {p.ingredients ? <ul className="list-disc pl-5 leading-8">{p.ingredients.map((i) => <li key={i}>{i}</li>)}</ul> : <p><Pending>Ingredient list to be supplied by WTFusion</Pending></p>}
            <div className="mt-6"><Rows rows={[["Spice composition", or(p.composition, "To be supplied")], ["Allergen information", or(p.allergens, "To be supplied")]]} /></div>
          </div>
          <div>
            <h2 className="title mb-6">Specifications</h2>
            <Rows rows={[
              ["Pack sizes", or(packs, "To be supplied")],
              ["Storage", or(p.storage, "Storage instructions to be supplied")],
              ["Shelf life", or(p.shelfLife, "To be supplied")],
              ["Manufacturing", or(p.manufacturing, "To be supplied")],
            ]} />
          </div>
        </div>
      </section>

      <section className="section wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <h2 className="title">How to use</h2>
        <ul>{p.howToUse.map((h) => <li key={h} className="border-b border-earth/20 py-4 text-lg leading-8">{h}</li>)}</ul>
      </section>

      {recipe && (
        <section id="recipe" className="section wrap scroll-mt-16 border-t border-earth/20">
          <Reveal>
            <h2 className="title max-w-3xl">Cook something delicious with WTFusion</h2>
            <p className="mt-8 font-serif text-3xl italic text-chilli">{recipe.name}</p>
            <p className="lead mt-3">{recipe.intro}</p>
          </Reveal>
          <RevealImage src={recipe.image} alt={`${recipe.name} (illustrative placeholder)`} sizes="(min-width:1280px) 1200px, 100vw" className="my-8 aspect-[4/3] md:aspect-[21/9]" />
          <div className="mb-14"><RecipeFacts recipe={recipe} /></div>
          <RecipeDetails recipe={recipe} />
        </section>
      )}

      <section className="section wrap border-t border-earth/20">
        <h2 className="title mb-10">Related products</h2>
        <ProductGrid items={relatedProducts(p)} />
        <Link href="/products" className="btn btn-chilli mt-10">Back to Products</Link>
      </section>
    </>
  );
}
