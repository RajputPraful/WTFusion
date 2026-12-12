"use client";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const poster = "/images/scenes/hero-poster.jpg";

export function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  // The poster paints first; the video is fetched only if the visitor can use it
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!reduced && !saveData) setLoad(true);
  }, []);
  useEffect(() => {
    if (!load || !video.current) return;
    video.current.muted = true;
    video.current.play().catch(() => setPlaying(false));
  }, [load]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (!load) { setLoad(true); return; }
    if (v.paused) v.play(); else v.pause();
  };

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-cream">
      <Image src={poster} alt="" fill priority sizes="100vw" className="object-cover object-[70%_50%]" />
      <video ref={video} className="absolute inset-0 size-full object-cover object-[70%_50%]" autoPlay muted loop playsInline preload="none" poster={poster}
        src={load ? "/video/hero.mp4" : undefined} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/45 to-charcoal/0" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-charcoal/90 to-transparent" />
      <div className="wrap hero-in relative pb-28 pt-28">
        <h1 className="display max-w-4xl">Flavour that brings life to every meal.</h1>
        <p className="lead mt-6 opacity-90">Discover the art of authentic Indian flavours with WTFusion. Carefully crafted spices that turn everyday cooking into extraordinary experiences.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/products" className="btn btn-gold">Explore Our Products</Link>
          <Link href="/about" className="btn btn-line">Discover Our Story</Link>
        </div>
      </div>
      <a href="#introduction" className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs">
        Scroll<span className="scroll-cue block h-12 w-px origin-top bg-gold" />
      </a>
      <button onClick={toggle} className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full border border-cream/40 bg-charcoal/40" aria-label={playing ? "Pause background video" : "Play background video"}>
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </section>
  );
}
