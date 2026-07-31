"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { primaryNav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
      <Container className="flex h-[78px] items-center justify-between">
        <Link href="/" className="shrink-0" aria-label={`${"Taheri General Supplies"} — home`}>
          <Image
            src="/assets/logo-tgs.svg"
            alt="Taheri General Supplies"
            width={454}
            height={200}
            className="h-8 w-auto"
            priority
          />
        </Link>

        <div className="hidden items-center gap-7 font-sans text-sm font-medium lg:flex">
          {primaryNav.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center py-2.5 text-soft transition-colors hover:text-forest",
                  active && "font-semibold text-forest"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">
              Enquire now
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Button>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-line p-2 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-nav"
        className={cn(
          "overflow-hidden border-b border-line bg-paper transition-[max-height] duration-300 ease-in-out lg:hidden",
          open ? "max-h-[420px]" : "max-h-0 border-b-0"
        )}
      >
        <Container className="flex flex-col gap-1 py-4">
          {primaryNav.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2.5 font-sans text-[15px] font-medium text-soft transition-colors hover:bg-paper-2 hover:text-forest",
                  active && "bg-paper-2 font-semibold text-forest"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Button asChild className="mt-2 justify-center sm:hidden">
            <Link href="/contact">
              Enquire now
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </Container>
      </div>
    </nav>
  );
}
