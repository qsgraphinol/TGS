import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { footerNav, siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-forest-d pb-9 pt-18 text-[oklch(0.82_0.03_150)]">
      <Container>
        <div className="grid grid-cols-1 gap-10 border-b border-[oklch(0.38_0.05_155)] pb-11 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/assets/logo-tgs.svg"
              alt="TGS"
              width={454}
              height={200}
              className="mb-5 h-8 w-auto brightness-0 invert"
            />
            <p className="max-w-[34ch] text-sm">{siteConfig.description}</p>
          </div>
          <FooterColumn title="Divisions" links={footerNav.divisions} />
          <FooterColumn title="Company" links={footerNav.company} />
          <FooterColumn title="Connect" links={footerNav.connect} />
        </div>
        <div className="flex flex-wrap justify-between gap-3 pt-6 font-sans text-[12.5px] text-[oklch(0.68_0.04_150)]">
          <div>© {year} Taheri General Supplies. All rights reserved.</div>
          <div>Hypothetical figures for demonstration, pending verified data.</div>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.1em] text-paper">
        {title}
      </h2>
      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.label + link.href}>
            <Link
              href={link.href}
              className="inline-flex items-center py-1.5 text-sm transition-colors hover:text-paper"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
