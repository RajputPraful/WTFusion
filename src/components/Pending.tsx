/** Marks information the company still has to supply. */
export function Pending({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block border border-dashed border-current/45 px-2 py-0.5 text-[0.85em] italic opacity-80">
      {children}
    </span>
  );
}
export const or = (value: string | undefined, label: string) => (value ? value : <Pending>{label}</Pending>);
