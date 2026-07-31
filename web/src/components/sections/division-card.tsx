import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PhotoTile } from "@/components/ui/photo-tile";
import { cn } from "@/lib/utils";

export interface DivisionStat {
  value: string;
  label: string;
}

export function DivisionCard({
  href,
  image,
  imageAlt,
  tag,
  tagClassName,
  title,
  description,
  stats,
  cta,
}: {
  href: string;
  image: string;
  imageAlt: string;
  tag: string;
  tagClassName?: string;
  title: string;
  description: string;
  stats: DivisionStat[];
  cta: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_60px_-30px_rgba(30,60,40,0.4)]"
    >
      <PhotoTile
        src={image}
        alt={imageAlt}
        className="aspect-16/10 rounded-none border-0"
        sizes="(min-width: 1024px) 33vw, 100vw"
      />
      <div className="flex flex-1 flex-col p-7 pb-8 sm:p-8 sm:pb-9">
        <div className={cn("font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf-d", tagClassName)}>
          {tag}
        </div>
        <h3 className="mb-3 mt-2.5 text-[29px] text-ink">{title}</h3>
        <p className="mb-5 text-[15px] text-soft">{description}</p>
        <div className="mb-5 flex gap-6 border-t border-line py-4.5">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-serif text-2xl text-forest">{s.value}</div>
              <div className="font-sans text-[11px] text-mute">{s.label}</div>
            </div>
          ))}
        </div>
        <span className="mt-auto inline-flex items-center gap-2 font-sans text-sm font-semibold text-forest">
          {cta}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
