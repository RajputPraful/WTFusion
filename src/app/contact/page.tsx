import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { or } from "@/components/Pending";
import { Email, Phone, Social } from "@/components/Social";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact Us", description: "Send WTFusion a product or business enquiry.", alternates: { canonical: "/contact" } };

export default function Contact() {
  const rows: [string, React.ReactNode][] = [
    ["Company", site.name],
    ["Office address", or(site.address, "Address to come")],
    ["Email", <Email key="e" />],
    ["Phone", <Phone key="p" />],
    ["Business hours", or(site.hours, "Hours to come")],
    ["Social", <Social key="s" />],
  ];
  return (
    <>
      <PageHero title="Contact us" subtitle="Questions about our products, or interested in working with us? We would love to hear from you." image="/images/scenes/spice-table.jpg" />
      <section className="section wrap grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h2 className="title mb-6">Get in touch</h2>
          <dl>{rows.map(([k, v]) => <div key={k} className="border-b border-earth/20 py-4"><dt className="text-sm text-earth">{k}</dt><dd className="mt-1 text-lg">{v}</dd></div>)}</dl>
          {site.mapEmbedUrl ? <iframe title="WTFusion office on Google Maps" src={site.mapEmbedUrl} loading="lazy" className="mt-6 aspect-[4/3] w-full border-0" />
            : <div className="mt-6 grid aspect-[16/9] place-items-center border border-dashed border-earth/50 p-4 text-center">Google Maps location to be supplied</div>}
        </div>
        <div><h2 className="title mb-6">Send an enquiry</h2><ContactForm /></div>
      </section>
    </>
  );
}
