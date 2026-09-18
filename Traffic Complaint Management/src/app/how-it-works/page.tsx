import Link from "next/link";
import type { Metadata } from "next";
import {
  BadgeCheck,
  ClipboardList,
  FileSearch,
  Gavel,
  ShieldCheck,
  Timer,
  UserCheck,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  SectionHeading,
} from "@/components/ui";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Understand the five-stage complaint lifecycle from submission to verified closure.",
};

const stages = [
  {
    icon: ClipboardList,
    title: "1. Submission",
    sla: "Instant",
    body: "You file the complaint with category, location, time and optional vehicle details. A unique reference number is issued immediately.",
    points: [
      "No account required for a single report",
      "Reference number format TC-YYYY-XXXXX",
      "Automatic acknowledgement by email",
    ],
  },
  {
    icon: FileSearch,
    title: "2. Verification",
    sla: "Within 4 hours",
    body: "Control room officers cross-check the report with CCTV feeds, patrol logs and prior complaints at the same location.",
    points: [
      "Duplicate reports are merged",
      "Insufficient reports are returned for clarification",
      "Priority is set based on public-safety risk",
    ],
  },
  {
    icon: UserCheck,
    title: "3. Assignment",
    sla: "Within 12 hours",
    body: "The case is routed to the responsible traffic zone or the municipal roads desk, with a published service deadline.",
    points: [
      "Zone officer accountability is recorded",
      "Escalation triggers on deadline breach",
      "You can see the assigned desk while tracking",
    ],
  },
  {
    icon: Gavel,
    title: "4. Action",
    sla: "Category dependent",
    body: "Enforcement is executed: challan issuance, towing, signal repair, work order to contractors or operator advisory.",
    points: [
      "Field notes uploaded by the officer",
      "Repeat offenders flagged automatically",
      "Photographic proof attached where applicable",
    ],
  },
  {
    icon: BadgeCheck,
    title: "5. Closure",
    sla: "On completion",
    body: "The case is closed with a resolution note. You can reopen within 14 days if the issue persists.",
    points: [
      "Closure note visible in case activity",
      "Reopen option with justification",
      "Optional satisfaction rating",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Process"
        title="How a complaint is handled"
        description="Every complaint passes through five auditable stages. Timelines are published, and each stage is visible to you through tracking."
      />

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {stages.map((stage, index) => (
            <Reveal key={stage.title} delay={index * 0.05}>
              <Card>
                <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-[color-mix(in_oklch,var(--primary)_12%,transparent)] text-[var(--primary)]">
                      <stage.icon className="size-5" />
                    </span>
                    <div>
                      <CardTitle>{stage.title}</CardTitle>
                      <CardDescription className="mt-1 max-w-2xl">
                        {stage.body}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge tone="info">
                    <Timer className="size-3.5" />
                    {stage.sla}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <ul className="grid gap-2 sm:grid-cols-3">
                    {stage.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-[var(--muted-foreground)]"
                      >
                        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[var(--success)]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card)]">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 lg:px-8">
          <SectionHeading
            title="Ready to report an issue?"
            description="Filing takes about two minutes. You can track the outcome at any time."
          />
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/report">
              <Button size="lg">File a Complaint</Button>
            </Link>
            <Link href="/track">
              <Button size="lg" variant="outline">
                Track Complaint
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
