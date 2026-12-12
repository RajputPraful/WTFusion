import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/data/products";
import type { Recipe } from "@/data/recipes";

export function RecipeCard({ recipe, dark }: { recipe: Recipe; dark?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
        <Image src={recipe.image} alt={`${recipe.name} (illustrative placeholder)`} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.07]" />
      </div>
      <h3 className="mt-5 text-2xl">{recipe.name}</h3>
      <p className={`mt-1 ${dark ? "text-gold" : "text-chilli"}`}>With WTFusion {getProduct(recipe.product)?.name}</p>
      <dl className="my-4 flex flex-wrap gap-x-6 gap-y-1 text-sm opacity-80">
        <div className="flex gap-1"><dt>Prep</dt><dd className="font-semibold">{recipe.prep} min</dd></div>
        <div className="flex gap-1"><dt>Cook</dt><dd className="font-semibold">{recipe.cook} min</dd></div>
        <div className="flex gap-1"><dt>Serves</dt><dd className="font-semibold">{recipe.serves}</dd></div>
      </dl>
      <Link href={`/recipes/${recipe.slug}`} className={`btn mt-auto self-start after:absolute after:inset-0 ${dark ? "btn-line" : "btn-dark"}`}>
        View Recipe<span className="sr-only">: {recipe.name}</span>
      </Link>
    </article>
  );
}
