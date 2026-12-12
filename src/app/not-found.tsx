import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[90svh] items-center overflow-hidden bg-charcoal text-cream">
      <Image src="/images/scenes/spice-table.jpg" alt="" fill sizes="100vw" className="object-cover object-[75%_50%] opacity-70" />
      <div className="wrap relative pt-20">
        <h1 className="display max-w-2xl">This page isn’t on the menu.</h1>
        <p className="lead mt-5">The address may have changed or been typed wrongly. Try the products or recipes instead.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-gold">Go to Home</Link>
          <Link href="/products" className="btn btn-line">Explore Products</Link>
          <Link href="/recipes" className="btn btn-line">Explore Recipes</Link>
        </div>
      </div>
    </section>
  );
}
