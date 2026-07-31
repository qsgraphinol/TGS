import Link from "next/link";
import { Container } from "@/components/ui/container";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <Container>
      <nav aria-label="Breadcrumb" className="pt-5 font-sans text-[13px] text-mute">
        <ol className="flex flex-wrap items-center">
          {items.map((item, i) => (
            <li key={item.label} className="flex items-center">
              {item.href ? (
                <Link href={item.href} className="hover:text-forest">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
              {i < items.length - 1 ? <span className="mx-[9px] opacity-50">/</span> : null}
            </li>
          ))}
        </ol>
      </nav>
    </Container>
  );
}
