import { cn } from "@/lib/utils";

/**
 * BSI product photography placeholder — the client supplies real product
 * shots separately, so catalogue pieces use this labelled swatch instead
 * of stock photography (per client direction: never stock-fill product shots).
 */
export function PlaceholderTile({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("ph-placeholder rounded-2xl", className)}>
      <span className="px-2 font-sans text-[11px] uppercase tracking-wider">{label}</span>
    </div>
  );
}
