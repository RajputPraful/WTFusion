import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { RecipeDetails, RecipeFacts } from "@/components/RecipeDetails";
import { getRecipe, recipes } from "@/data/recipes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => recipes.map((r) => ({ slug: r.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = getRecipe((await params).slug);
  if (!r) return {};
  return { title: r.name, description: r.intro, alternates: { canonical: `/recipes/${r.slug}` }, openGraph: { title: `${r.name} | WTFusion`, description: r.intro, images: [r.image] } };
}

export default async function Page({ params }: Props) {
  const r = getRecipe((await params).slug);
  if (!r) notFound();
  return (
    <>
      <PageHero title={r.name} subtitle={r.intro} image={r.image} />
      <div className="section wrap !pt-10">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-earth"><Link href="/" className="underline">Home</Link> / <Link href="/recipes" className="underline">Recipes</Link> / <span aria-current="page">{r.name}</span></nav>
        <div className="mb-14"><RecipeFacts recipe={r} /></div>
        <h2 className="sr-only">Recipe</h2>
        <RecipeDetails recipe={r} />
        <Link href="/recipes" className="btn btn-chilli mt-14">Back to Recipes</Link>
      </div>
    </>
  );
}
