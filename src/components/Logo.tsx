/** Temporary wordmark. Swap for the official WTFusion logo file when available. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-serif text-2xl font-semibold tracking-tight ${className}`}>
      WT<span className="italic font-normal">Fusion</span>
    </span>
  );
}
