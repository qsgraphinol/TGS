import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CTASection({
  eyebrow,
  title,
  description,
  primary,
  secondary,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  className?: string;
}) {
  return (
    <section className={cn("bg-forest py-16 text-paper sm:py-24", className)}>
      <Container className="mx-auto max-w-[760px] text-center">
        <div className="mb-4 font-sans text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[oklch(0.78_0.12_140)]">
          {eyebrow}
        </div>
        <h2 className="text-[clamp(1.875rem,3.8vw,3.125rem)] text-paper">{title}</h2>
        <p className="mx-auto mt-4 max-w-[60ch] text-[17px] text-[oklch(0.84_0.03_150)]">
          {description}
        </p>
        <div className="mt-[30px] flex flex-wrap justify-center gap-3">
          <Button asChild variant="leaf">
            <Link href={primary.href}>
              {primary.label}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="border-[oklch(0.5_0.05_155)] text-paper hover:border-paper"
          >
            <Link href={secondary.href}>{secondary.label}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
