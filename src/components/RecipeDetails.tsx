import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/data/products";
import type { Recipe } from "@/data/recipes";
import { Reveal, RevealImage } from "./Motion";

export function RecipeFacts({ recipe }: { recipe: Recipe }) {
  const facts = [["Preparation", `${recipe.prep} min`], ["Cooking", `${recipe.cook} min`], ["Serves", String(recipe.serves)], ["Difficulty", recipe.difficulty]];
  return (
    <dl className="grid grid-cols-2 gap-px border border-current/20 bg-current/20 sm:grid-cols-4">
      {facts.map(([k, v]) => (
        <div key={k} className="bg-cream p-4 text-charcoal"><dt className="text-sm text-earth">{k}</dt><dd className="mt-1 font-serif text-2xl">{v}</dd></div>
      ))}
    </dl>
  );
}

/** Ingredients, method and final photograph. Shared by recipe and product pages. */
export function RecipeDetails({ recipe }: { recipe: Recipe }) {
  const product = getProduct(recipe.product)!;
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <aside className="self-start lg:sticky lg:top-24">
        <h3 className="text-3xl">Ingredients</h3>
        <div className="mt-5 border-l-4 bg-[#fffaf2] p-5" style={{ borderColor: product.color }}>
          <p className="text-sm text-earth">Required WTFusion masala</p>
          <p className="mt-1 font-serif text-2xl">{recipe.masalaQty} <Link href={`/products/${product.slug}`} className="text-chilli underline underline-offset-4">{product.name}</Link></p>
        </div>
        <ul className="mt-4">
          {recipe.ingredients.map((i) => <li key={i} className="border-b border-earth/20 py-3 leading-6">{i}</li>)}
        </ul>
        <p className="mt-4 text-sm leading-6 text-earth">Spice strength differs between blends and tastes. Adjust the masala and salt as you cook.</p>
      </aside>
      <div>
        <h3 className="text-3xl">Method</h3>
        <ol className="mt-5 space-y-12">
          {recipe.steps.map((s, n) => (
            <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
              <span className="font-serif text-4xl leading-none text-chilli">{n + 1}</span>
              <div>
                <h4 className="font-serif text-2xl">{s.title}</h4>
                <p className="mt-2 max-w-xl leading-8 text-earth">{s.text}</p>
                {s.image && <RevealImage src={s.image} alt={`Cooking step ${n + 1}: ${s.title} (illustrative placeholder)`} sizes="(min-width:1024px) 700px, 90vw" className="mt-5 aspect-[16/10]" />}
              </div>
            </li>
          ))}
        </ol>
        <Reveal className="mt-16">
          <figure>
            <div className="relative aspect-[4/3]"><Image src={recipe.image} alt={`Finished ${recipe.name} (illustrative placeholder)`} fill sizes="(min-width:1024px) 750px, 100vw" className="object-cover" /></div>
            <figcaption className="mt-3 font-serif text-2xl">The finished dish</figcaption>
          </figure>
        </Reveal>
      </div>
    </div>
  );
}
