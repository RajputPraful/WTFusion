import Image from "next/image";
import Link from "next/link";
import { categoryName } from "@/data/categories";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex h-full flex-col bg-[#fffaf2] transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-earth/20">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image src={product.image} alt={`${product.name}: placeholder pack image`} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.06]" />
      </div>
      <div className="flex grow flex-col border-t-4 p-6" style={{ borderColor: product.color }}>
        <h3 className="text-2xl">{product.name}</h3>
        <p className="mt-1 text-sm text-herb">{categoryName(product.category)}</p>
        <p className="mb-5 mt-3 leading-7 text-earth">{product.short}</p>
        {/* The stretched link makes the whole card clickable */}
        <Link href={`/products/${product.slug}`} className="btn btn-dark mt-auto self-start after:absolute after:inset-0">
          View Details<span className="sr-only">: {product.name}</span>
        </Link>
      </div>
    </article>
  );
}
