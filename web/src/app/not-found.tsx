import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <Eyebrow center>404</Eyebrow>
      <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.5rem)] text-ink">
        This page isn&rsquo;t <em className="italic text-leaf-d">woven yet.</em>
      </h1>
      <p className="mt-4 max-w-[52ch] text-lg text-soft">
        The page you&rsquo;re looking for may have moved, or the link might be out of date. Try the
        homepage, or browse the full product catalogue.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">
            Back to homepage <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/products">Browse products</Link>
        </Button>
      </div>
    </Container>
  );
}
