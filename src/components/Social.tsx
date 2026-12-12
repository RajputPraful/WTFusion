import { site } from "@/data/site";
import { Pending } from "./Pending";

export function Social() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {(["instagram", "facebook", "youtube"] as const).map((k) => {
        const label = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube" }[k];
        return (
          <li key={k}>
            {site.social[k] ? (
              <a href={site.social[k]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-gold">{label}</a>
            ) : (
              <Pending>{label} link to come</Pending>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export const Email = () => site.email ? <a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a> : <Pending>Email address to come</Pending>;
export const Phone = () => site.phone ? <a className="underline underline-offset-4" href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a> : <Pending>Phone number to come</Pending>;
