import Link from "next/link";
import { Compass, Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="flex size-14 items-center justify-center rounded-full bg-[var(--muted)] text-[var(--primary)]">
        <Compass className="size-7" />
      </span>
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
        Error 404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-3 text-base text-[var(--muted-foreground)]">
        The page may have been moved or the address mistyped. You can return to
        the home page or track an existing complaint.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/">
          <Button>
            <Home />
            Back to home
          </Button>
        </Link>
        <Link href="/track">
          <Button variant="outline">
            <Search />
            Track a complaint
          </Button>
        </Link>
      </div>
    </section>
  );
}
