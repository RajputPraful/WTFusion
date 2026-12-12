"use client";

export function CategoryFilters({ options, active, onChange, label }: { options: { slug: string; name: string }[]; active: string; onChange: (s: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o.slug} onClick={() => onChange(o.slug)} aria-pressed={active === o.slug}
          className={`min-h-11 rounded-full border px-5 text-sm transition-colors ${active === o.slug ? "border-chilli bg-chilli text-cream" : "border-earth/30 hover:border-chilli"}`}>
          {o.name}
        </button>
      ))}
    </div>
  );
}
