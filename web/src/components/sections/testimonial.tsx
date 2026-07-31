import { Container } from "@/components/ui/container";

export function Testimonial({
  quote,
  who,
  note,
}: {
  quote: React.ReactNode;
  who: string;
  note?: string;
}) {
  return (
    <section className="bg-clay py-16 text-paper sm:py-24">
      <Container className="text-center">
        <div className="mb-6 font-sans text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[oklch(0.92_0.04_85)]">
          Client perspective
        </div>
        <blockquote className="mx-auto max-w-[24ch] font-serif text-[clamp(1.5rem,3vw,2.25rem)] font-light leading-snug">
          {quote}
        </blockquote>
        <div className="mt-6 font-sans text-[13px] text-[oklch(0.9_0.03_80)]">{who}</div>
        {note ? (
          <div className="mt-2.5 font-sans text-[10.5px] uppercase tracking-[0.08em] text-[oklch(0.94_0.03_85)]">
            {note}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
