import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";

export interface StripStat {
  icon: LucideIcon;
  value: string;
  label: string;
}

export function StatStrip({ stats }: { stats: StripStat[] }) {
  return (
    <div className="bg-forest text-paper">
      <Container className="flex flex-wrap items-center justify-between gap-6 py-5">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-3 text-[13.5px] text-[oklch(0.88_0.03_150)]">
            <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[10px] bg-white/14">
              <s.icon className="size-[18px] text-[oklch(0.95_0.02_150)]" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <b className="font-serif text-[22px] font-normal text-paper">{s.value}</b>
              <small className="text-[11px] tracking-wide text-[oklch(0.78_0.03_150)]">{s.label}</small>
            </span>
          </div>
        ))}
      </Container>
    </div>
  );
}
