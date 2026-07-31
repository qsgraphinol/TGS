import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/eyebrow";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center,
  className,
  as: Comp = "h2",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  center?: boolean;
  className?: string;
  as?: React.ElementType;
}) {
  return (
    <div className={cn("mb-12 max-w-[62ch]", center && "mx-auto text-center", className)}>
      <Eyebrow center={center}>{eyebrow}</Eyebrow>
      <Comp className="mt-4 text-[clamp(1.875rem,3.8vw,2.875rem)] text-ink">{title}</Comp>
      {description ? <p className="mt-3.5 text-[17px] text-soft">{description}</p> : null}
    </div>
  );
}
