import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Parallax, Reveal, RevealImage } from "@/components/Motion";
import { Pending, or } from "@/components/Pending";
import { ProductGrid } from "@/components/ProductGrid";
import { RecipeCard } from "@/components/RecipeCard";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { recipes } from "@/data/recipes";
import { copy } from "@/data/site";

export default function Home() {
  const strip = [
    { src: "/images/scenes/spices-to-pan.jpg", text: "Spices going into the pan" },
    { src: "/images/recipes/traditional-chicken-curry-3.jpg", text: "Chicken curry on the stove" },
    { src: "/images/scenes/finished-dish.jpg", text: "The finished dish" },
    { src: "/images/scenes/whole-spices.jpg", text: "Whole spices" },
  ];
  // Mosaic spans for the seven categories
  const spans = ["sm:col-span-2 lg:col-span-6 lg:row-span-2", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-6", "sm:col-span-2 lg:col-span-6"];

  return (
    <>
      <Hero />

      <section id="introduction" className="section wrap grid scroll-mt-10 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="title">More than just spices. It’s an experience.</h2>
          {copy.introduction.map((p) => <p key={p} className="lead mt-6 text-earth">{p}</p>)}
          <Link href="/about" className="btn btn-chilli mt-9">Learn More</Link>
        </Reveal>
        <div className="relative pb-10 pr-6 md:pr-12">
          <RevealImage src="/images/scenes/powders.jpg" alt="Red chilli and turmeric powder with whole spices (illustrative)" sizes="(min-width:1024px) 560px, 100vw" className="aspect-[4/5]" />
          <RevealImage src="/images/scenes/whole-spices.jpg" alt="Whole spices around a heap of ground masala (illustrative)" sizes="260px" className="!absolute bottom-0 right-0 aspect-[4/3] w-1/2 border-8 border-cream" />
        </div>
      </section>

      <section className="section border-t border-earth/20">
        <div className="wrap">
          <Reveal><h2 className="title mb-12 max-w-2xl">Discover the world of WTFusion</h2></Reveal>
          <ProductGrid items={products.filter((p) => p.featured).slice(0, 6)} />
          <Link href="/products" className="btn btn-chilli mt-12">Explore All Products</Link>
        </div>
      </section>

      <section className="section bg-charcoal text-cream">
        <div className="wrap">
          <h2 className="title mb-12">Find your masala</h2>
          <ul className="grid auto-rows-[15rem] gap-3 sm:grid-cols-2 lg:grid-cols-12">
            {categories.map((c, i) => (
              <li key={c.slug} className={spans[i]}>
                <Link href={`/products?category=${c.slug}`} className="group relative block size-full overflow-hidden">
                  <Image src={c.image} alt="" fill sizes="(min-width:1024px) 640px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.06]" />
                  <span className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/20 to-transparent" />
                  <span className="absolute bottom-0 left-0 p-5 font-serif text-3xl">{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="text-cream">
        <div className="relative flex min-h-[80svh] items-center overflow-hidden bg-charcoal">
          <Parallax src="/images/scenes/cooking-banner.jpg" alt="Chicken curry in a kadai beside ground and whole spices (illustrative)" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 to-charcoal/10" />
          <Reveal className="wrap relative py-20">
            <h2 className="display max-w-2xl !text-[clamp(2.2rem,5vw,4.4rem)]">From our spices to your plate.</h2>
            <Link href="/recipes" className="btn btn-gold mt-8">Explore Our Recipes</Link>
          </Reveal>
        </div>
        <ul className="grid grid-cols-2 bg-charcoal md:grid-cols-4">
          {strip.map((s) => (
            <li key={s.src}>
              <figure>
                <RevealImage src={s.src} alt={`${s.text} (illustrative placeholder)`} sizes="(min-width:768px) 25vw, 50vw" className="aspect-[4/3]" />
                <figcaption className="px-4 py-3 text-sm">{s.text}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap">
        <Reveal><h2 className="title">Why WTFusion?</h2></Reveal>
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {copy.why.map((w, i) => (
            <li key={w.title}>
              <RevealImage src={["/images/recipes/traditional-chicken-curry.jpg", "/images/scenes/whole-spices.jpg", "/images/scenes/ground-spices.jpg", "/images/recipes/dal-tadka.jpg"][i]} alt="" sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw" className="aspect-square" />
              <h3 className="mt-5 text-2xl">{w.title}</h3>
              <p className="mt-2 leading-7 text-earth">{w.text}</p>
              {w.pending && <p className="mt-3 text-chilli"><Pending>{w.pending}</Pending></p>}
            </li>
          ))}
        </ul>
      </section>

      <section className="section bg-earth text-cream">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="title">Our story</h2>
            <p className="lead mt-6">{or(copy.about.introduction, "Company background to be supplied")}</p>
            <ol className="mt-10 border-l border-gold/60">
              {copy.about.timeline.map((t) => (
                <li key={t.title} className="relative pb-8 pl-8">
                  <span aria-hidden className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-gold" />
                  <p className="text-gold">{or(t.year, "Year")}</p>
                  <h3 className="text-2xl">{t.title}</h3>
                  <p className="mt-2">{or(t.text, "Details to be supplied")}</p>
                </li>
              ))}
            </ol>
            <Link href="/about" className="btn btn-line">Read About Us</Link>
          </div>
          <div className="grid content-start gap-4">
            <RevealImage src="/images/scenes/ground-spices.jpg" alt="Ground spices (placeholder for sourcing photograph)" sizes="(min-width:1024px) 560px, 100vw" className="aspect-[4/3]" />
            <p className="text-sm">Placeholder. Sourcing and manufacturing photographs to be supplied.</p>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <Reveal><h2 className="title mb-12">Recipes that inspire.</h2></Reveal>
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {recipes.slice(0, 4).map((r) => <li key={r.slug}><RecipeCard recipe={r} /></li>)}
        </ul>
      </section>

      <section className="relative overflow-hidden bg-charcoal text-cream">
        <Parallax src="/images/scenes/spice-table.jpg" alt="" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/75 to-charcoal/20" />
        <div className="section wrap relative">
          <h2 className="title max-w-2xl">Let’s create something flavourful.</h2>
          <p className="lead mt-6">Have questions about our products or interested in working with us? We would love to hear from you.</p>
          <Link href="/contact" className="btn btn-gold mt-8">Contact Us</Link>
        </div>
      </section>
    </>
  );
}
