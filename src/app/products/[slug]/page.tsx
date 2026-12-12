import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/ProductDetails";
import { getProduct, products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: p.name, description: p.short, alternates: { canonical: `/products/${p.slug}` }, openGraph: { title: `${p.name} | WTFusion`, description: p.short, images: [p.image] } };
}

export default async function Page({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  return <ProductDetails product={p} />;
}
