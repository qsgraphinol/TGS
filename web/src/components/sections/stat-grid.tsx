import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GridStat {
  icon?: LucideIcon;
  value: React.ReactNode;
  label: string;
}

/**
 * Bordered stat row used by Culinary Guild (icon badges) and Elite
 * Fenestration (large serif figures, no badge).
 */
export function StatGrid({
  stats,
  variant = "badge",
  accentClassName = "text-amber-d",
  badgeClassName = "bg-amber-wash",
}: {
  stats: GridStat[];
  variant?: "badge" | "plain";
  accentClassName?: string;
  badgeClassName?: string;
}) {
  return (
    <div
      className={cn(
        "grid overflow-hidden rounded-2xl border border-line bg-card sm:grid-cols-2",
        stats.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
      )}
    >
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={cn(
            "flex items-center gap-4 border-line p-6 sm:p-7",
            i !== stats.length - 1 && "border-b sm:border-b-0 sm:border-r",
            variant === "plain" && "flex-col items-start gap-0 sm:p-[30px]"
          )}
        >
          {variant === "badge" && s.icon ? (
            <span className={cn("flex size-[46px] shrink-0 items-center justify-center rounded-xl", badgeClassName)}>
              <s.icon className={cn("size-[22px]", accentClassName)} strokeWidth={1.6} aria-hidden="true" />
            </span>
          ) : null}
          <div>
            <div
              className={cn(
                "font-serif leading-none",
                variant === "plain" ? cn("text-[44px]", accentClassName) : "text-[28px] text-ink"
              )}
            >
              {s.value}
            </div>
            <div className={cn("mt-2 font-sans text-soft", variant === "plain" ? "text-[12.5px]" : "text-xs")}>
              {s.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
