import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Timer } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { CategoryIcon } from "@/components/category-icon";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
} from "@/components/ui";
import { getCategories } from "@/lib/server/repo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Complaint Categories",
  description:
    "Review every complaint category handled by the Metropolitan Traffic Authority and its response commitment.",
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <>
      <PageHeader
        eyebrow="Categories"
        title="What you can report"
        description="Choose the category that matches your issue. Accurate categorisation routes your complaint to the correct enforcement desk."
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {categories.length === 0 ? (
          <EmptyState
            title="No categories published"
            description="Categories are being updated. Please check back shortly."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Reveal key={category.slug} delay={index * 0.04}>
                <Card className="flex h-full flex-col">
                  <CardHeader>
                    <span className="flex size-11 items-center justify-center rounded-lg bg-[color-mix(in_oklch,var(--primary)_12%,transparent)] text-[var(--primary)]">
                      <CategoryIcon name={category.icon} className="size-5" />
                    </span>
                    <CardTitle className="pt-2">{category.name}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto flex items-center justify-between">
                    <Badge tone="neutral">
                      <Timer className="size-3.5" />
                      Target: {category.responseTime}
                    </Badge>
                    <Link href={`/report?category=${category.slug}`}>
                      <Button variant="ghost" size="sm">
                        Report
                        <ArrowRight />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
