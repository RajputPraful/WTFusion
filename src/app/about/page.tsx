import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, RevealImage } from "@/components/Motion";
import { PageHero } from "@/components/PageHero";
import { or } from "@/components/Pending";
import { copy } from "@/data/site";

export const metadata: Metadata = { title: "About Us", description: "About WTFusion: our story, philosophy, sourcing and manufacturing.", alternates: { canonical: "/about" } };

export default function About() {
  const a = copy.about;
  const blocks = [
    { title: "Company introduction", body: or(a.introduction, "Company introduction to be supplied"), image: "/images/scenes/powders.jpg" },
    { title: "Brand philosophy", body: or(a.philosophy, "Brand philosophy to be supplied"), image: "/images/scenes/whole-spices.jpg" },
    { title: "Founder story", body: <>{or(a.founderName, "Founder name")}<br /><br />{or(a.founderStory, "Founder story to be supplied")}</>, image: "" },
  ];
  const process = [
    { title: "Quality commitment", body: a.quality, label: "Quality checks and standards to be supplied", image: "/images/scenes/ground-spices.jpg" },
    { title: "Ingredient sourcing", body: a.sourcing, label: "Sourcing information to be supplied", image: "/images/scenes/whole-spices.jpg" },
    { title: "Manufacturing process", body: a.manufacturing, label: "Manufacturing process to be supplied", image: "/images/scenes/powders.jpg" },
  ];
  return (
    <>
      <PageHero title="Our story. Our passion. Our flavour." image="/images/scenes/spice-table.jpg" />
      {blocks.map((b, i) => (
        <section key={b.title} className="section wrap grid items-center gap-10 border-b border-earth/20 lg:grid-cols-2 lg:gap-20">
          <Reveal className={i % 2 ? "lg:order-2" : ""}><h2 className="title">{b.title}</h2><p className="lead mt-6">{b.body}</p></Reveal>
          {b.image ? <RevealImage src={b.image} alt={`Placeholder photograph for ${b.title.toLowerCase()}`} sizes="(min-width:1024px) 560px, 100vw" className="aspect-[4/3]" />
            : <div className="grid aspect-[4/3] place-items-center border border-dashed border-earth/50 p-6 text-center">Founder photograph to be supplied</div>}
        </section>
      ))}

      <section className="section bg-earth text-cream">
        <div className="wrap">
          <h2 className="title">Company journey</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
            {a.timeline.map((t) => (
              <li key={t.title} className="relative border-t border-gold/60 pr-8 pt-8">
                <span aria-hidden className="absolute -top-[5px] left-0 size-2.5 rounded-full bg-gold" />
                <p className="font-serif text-3xl text-gold">{or(t.year, "Year")}</p>
                <h3 className="mt-2 text-2xl">{t.title}</h3>
                <p className="mt-3">{or(t.text, "Details to be supplied")}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section wrap grid gap-10 md:grid-cols-3">
        {process.map((p) => (
          <div key={p.title}>
            <RevealImage src={p.image} alt={`Placeholder photograph for ${p.title.toLowerCase()}`} sizes="(min-width:768px) 400px, 100vw" className="aspect-[4/5]" />
            <h2 className="mt-6 text-3xl">{p.title}</h2>
            <p className="mt-3 leading-7">{or(p.body, p.label)}</p>
          </div>
        ))}
      </section>

      <section className="section border-t border-earth/20">
        <div className="wrap">
          <h2 className="title mb-10">Company photographs</h2>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {["Our team", "Our facility", "Our spices", "Our packing"].map((t) => <li key={t} className="grid aspect-square place-items-center border border-dashed border-earth/50 p-4 text-center">{t}<br />Photograph to be supplied</li>)}
          </ul>
          <Link href="/contact" className="btn btn-chilli mt-12">Contact Us</Link>
        </div>
      </section>
    </>
  );
}
