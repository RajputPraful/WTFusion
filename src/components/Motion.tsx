"use client";
import { MotionConfig, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Scroll-triggered heading/text reveal */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

/** Image uncovered from the bottom as it enters the viewport */
export function RevealImage({ src, alt, className = "", sizes, priority }: { src: string; alt: string; className?: string; sizes: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      <motion.div aria-hidden className="absolute inset-0 origin-top bg-earth" initial={{ scaleY: priority ? 0 : 1 }} whileInView={{ scaleY: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }} />
    </div>
  );
}

/** GSAP parallax background, desktop only and off when reduced motion is requested */
export function Parallax({ src, alt, sizes = "100vw" }: { src: string; alt: string; sizes?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let revert: (() => void) | undefined;
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || !ref.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        gsap.fromTo(ref.current, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: ref.current!.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      revert = () => mm.revert();
    });
    return () => { cancelled = true; revert?.(); };
  }, []);
  return (
    <div ref={ref} className="absolute inset-x-0 -inset-y-[10%]">
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
