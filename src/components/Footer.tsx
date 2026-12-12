import Link from "next/link";
import { categories } from "@/data/categories";
import { nav, site } from "@/data/site";
import { Logo } from "./Logo";
import { Reveal } from "./Motion";
import { or } from "./Pending";
import { Email, Phone, Social } from "./Social";

export function Footer() {
  return (
    <footer className="border-t border-cream/15 bg-charcoal text-cream">
      <Reveal>
        <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <Logo className="!text-4xl" />
            <p className="mt-4 max-w-xs leading-7 opacity-75">{site.footerLine}</p>
          </div>
          <nav aria-label="Footer">
            <h2 className="mb-4 text-xl">Explore</h2>
            <ul className="space-y-2 opacity-80">{nav.map((n) => <li key={n.href}><Link className="hover:text-gold" href={n.href}>{n.label}</Link></li>)}</ul>
          </nav>
          <div>
            <h2 className="mb-4 text-xl">Products</h2>
            <ul className="space-y-2 opacity-80">{categories.map((c) => <li key={c.slug}><Link className="hover:text-gold" href={`/products?category=${c.slug}`}>{c.name}</Link></li>)}</ul>
          </div>
          <div className="space-y-3">
            <h2 className="mb-4 text-xl">Contact</h2>
            <address className="not-italic">{or(site.address, "Company address to come")}</address>
            <p><Email /></p>
            <p><Phone /></p>
            <Social />
          </div>
        </div>
      </Reveal>
      <div className="wrap flex flex-wrap justify-between gap-3 border-t border-cream/15 py-6 text-sm opacity-70">
        <p>© {new Date().getFullYear()} WTFusion. All rights reserved.</p>
        <Link href="/privacy" className="underline underline-offset-4">Privacy policy</Link>
      </div>
    </footer>
  );
}
