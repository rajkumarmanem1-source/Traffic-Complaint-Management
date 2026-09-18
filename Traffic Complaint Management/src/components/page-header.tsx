import { Badge } from "@/components/ui";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--card)]">
      <div className="pointer-events-none absolute inset-0 grid-backdrop" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {eyebrow ? <Badge tone="info">{eyebrow}</Badge> : null}
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
