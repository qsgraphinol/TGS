import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Breadcrumb, type Crumb } from "@/components/layout/breadcrumb";

export function PageHero({
  crumbs,
  eyebrow,
  title,
  description,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}) {
  return (
    <>
      <Breadcrumb items={crumbs} />
      <header className="border-b border-line pb-14 pt-7 sm:pb-[56px] sm:pt-[30px]">
        <Container>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-[18px] max-w-[18ch] text-[clamp(2.25rem,5vw,3.875rem)] text-ink">
            {title}
          </h1>
          {description ? (
            <p className="mt-[18px] max-w-[60ch] text-lg text-soft">{description}</p>
          ) : null}
        </Container>
      </header>
    </>
  );
}
