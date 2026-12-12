import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Pending } from "@/components/Pending";
import { Email } from "@/components/Social";

export const metadata: Metadata = { title: "Privacy Policy", description: "How WTFusion handles the information you send through this website.", alternates: { canonical: "/privacy" } };

const sections = [
  ["What we collect", "When you send the contact form, we receive your name, email address, phone number, subject and message."],
  ["How we use it", "We use these details to read and answer your enquiry. The website does not take orders or payments and has no user accounts."],
  ["How it is sent and stored", "The website passes your enquiry to our email service. It does not keep a database of submissions. Your connection address is held briefly in server memory to limit spam."],
  ["Cookies and analytics", "This website sets no advertising or analytics cookies."],
  ["Your choices", "You can ask us to show, correct or delete the information you have sent."],
];

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy policy" image="/images/scenes/spice-table.jpg" />
      <article className="section wrap max-w-3xl">
        <p><Pending>Draft for review by the company’s legal adviser before launch</Pending></p>
        {sections.map(([t, b]) => <section key={t} className="mt-10"><h2 className="text-3xl">{t}</h2><p className="mt-3 leading-8">{b}</p></section>)}
        <p className="mt-10">Privacy requests: <Email /></p>
      </article>
    </>
  );
}
