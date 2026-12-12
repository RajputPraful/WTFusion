"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/data/site";
import { Logo } from "./Logo";

export function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  // Every page opens with a dark band, so the bar can start transparent everywhere
  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-cream transition-colors duration-300 ${solid ? "bg-charcoal shadow-lg shadow-black/20" : "bg-transparent"}`}>
      <nav aria-label="Main" className={`wrap flex items-center justify-between gap-4 transition-all ${scrolled ? "h-16" : "h-20"}`}>
        <Link href="/" aria-label="WTFusion home"><Logo /></Link>
        <ul className="hidden items-center gap-8 text-sm lg:flex">
          {nav.map((n) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <li key={n.href}>
                <Link href={n.href} aria-current={active ? "page" : undefined} className="relative py-2 opacity-90 hover:opacity-100">
                  {n.label}
                  {active && <motion.span layoutId="nav-line" className="absolute inset-x-0 -bottom-0.5 h-px bg-gold" />}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <Link href="/products" className="btn btn-gold !min-h-10 !px-4 !py-2 !text-sm max-[380px]:hidden">Explore Products</Link>
          <button className="grid size-11 place-items-center lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ height: 0 }} animate={{ height: "calc(100dvh - 4rem)" }} exit={{ height: 0 }} className="overflow-hidden bg-charcoal lg:hidden">
            <ul className="wrap flex flex-col py-6">
              {nav.map((n) => (
                <li key={n.href} className="border-b border-cream/15">
                  <Link href={n.href} onClick={() => setOpen(false)} className="block py-4 font-serif text-3xl">{n.label}</Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
