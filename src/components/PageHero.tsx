import Image from "next/image";

export function PageHero({ title, subtitle, image }: { title: string; subtitle?: string; image: string }) {
  return (
    <section className="relative flex min-h-[62svh] items-end overflow-hidden bg-charcoal text-cream">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover object-[70%_50%]" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/65 to-charcoal/20" />
      <div className="wrap hero-in relative pb-16 pt-32">
        <h1 className="display max-w-4xl !text-[clamp(2.2rem,5vw,4.4rem)]">{title}</h1>
        {subtitle && <p className="lead mt-5 opacity-90">{subtitle}</p>}
      </div>
    </section>
  );
}
