import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardList,
  FileSearch,
  Gavel,
  MessageSquareWarning,
  PhoneCall,
  Search,
  ShieldAlert,
  Timer,
  UserCheck,
} from "lucide-react";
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
import { CategoryIcon } from "@/components/category-icon";
import { Reveal } from "@/components/reveal";
import { getCategories, getStats } from "@/lib/server/repo";

export const dynamic = "force-dynamic";

const quickActions = [
  {
    href: "/report",
    title: "File a Complaint",
    description: "Report a violation with location, time and evidence details.",
    icon: MessageSquareWarning,
  },
  {
    href: "/track",
    title: "Track a Complaint",
    description: "Check live status using your TC reference number.",
    icon: Search,
  },
  {
    href: "/categories",
    title: "Browse Categories",
    description: "Understand what can be reported and expected response times.",
    icon: ClipboardList,
  },
  {
    href: "/contact",
    title: "Contact Control Room",
    description: "Reach zone officers for escalations and clarifications.",
    icon: PhoneCall,
  },
];

const timeline = [
  {
    title: "Submit your report",
    description:
      "Provide the violation type, exact location, time and any vehicle details.",
    icon: ClipboardList,
  },
  {
    title: "Verification",
    description:
      "Control room officers validate the report against CCTV and field records.",
    icon: FileSearch,
  },
  {
    title: "Zone assignment",
    description:
      "The case is routed to the responsible traffic zone with a service deadline.",
    icon: UserCheck,
  },
  {
    title: "Enforcement action",
    description:
      "Challan issuance, towing, repair work orders or advisory action is executed.",
    icon: Gavel,
  },
  {
    title: "Resolution & feedback",
    description:
      "You receive closure notes and can rate the handling of your complaint.",
    icon: BadgeCheck,
  },
];

export default async function HomePage() {
  const [categories, stats] = await Promise.all([getCategories(), getStats()]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="pointer-events-none absolute inset-0 grid-backdrop" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <Badge tone="info">
              <ShieldAlert className="size-3.5" />
              Official Metropolitan Traffic Authority channel
            </Badge>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
              Report traffic violations. Track every step until resolution.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-[var(--muted-foreground)]">
              A single, accountable portal for citizens to raise traffic
              complaints, monitor enforcement progress and receive verified
              closure reports.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/report">
                <Button size="lg">
                  File a Complaint
                  <ArrowRight />
                </Button>
              </Link>
              <Link href="/track">
                <Button size="lg" variant="outline">
                  <Search />
                  Track Complaint
                </Button>
              </Link>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6">
              {[
                { label: "Complaints filed", value: stats.total },
                { label: "Cases resolved", value: stats.resolved },
                { label: "Active cases", value: stats.active },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="text-xs uppercase tracking-wide text-[var(--muted-foreground)]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold tabular-nums">
                    {item.value.toLocaleString("en-US")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] shadow-xl">
              <Image
                src="/images/hero-traffic.jpg"
                alt="City intersection with organised traffic flow at dusk"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <Card className="absolute -bottom-6 left-4 w-[min(300px,80%)] backdrop-blur">
              <CardContent className="flex items-center gap-3 p-4">
                <span className="flex size-10 items-center justify-center rounded-lg bg-[color-mix(in_oklch,var(--success)_18%,transparent)] text-[var(--success)]">
                  <Timer className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">
                    Average first response
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    4 hours 12 minutes across all zones
                  </p>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          align="left"
          eyebrow="Quick actions"
          title="Start where you need to"
          description="Every action below is connected to the live complaint system."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action, index) => (
            <Reveal key={action.href} delay={index * 0.05}>
              <Link href={action.href} className="group block h-full">
                <Card className="h-full transition-colors hover:border-[var(--primary)]">
                  <CardHeader>
                    <span className="flex size-10 items-center justify-center rounded-lg bg-[var(--muted)] text-[var(--primary)]">
                      <action.icon className="size-5" />
                    </span>
                    <CardTitle className="pt-2 text-base">
                      {action.title}
                    </CardTitle>
                    <CardDescription>{action.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--primary)]">
                      Continue
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--card)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Complaint categories"
            title="What you can report"
            description="Each category is handled by a dedicated enforcement desk with a published service-level target."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Reveal key={category.slug} delay={index * 0.04}>
                <Card className="h-full">
                  <CardHeader>
                    <span className="flex size-10 items-center justify-center rounded-lg bg-[color-mix(in_oklch,var(--primary)_12%,transparent)] text-[var(--primary)]">
                      <CategoryIcon name={category.icon} className="size-5" />
                    </span>
                    <CardTitle className="pt-2 text-base">
                      {category.name}
                    </CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <Badge tone="neutral">
                      <Timer className="size-3.5" />
                      {category.responseTime}
                    </Badge>
                    <Link
                      href={`/report?category=${category.slug}`}
                      className="text-sm font-medium text-[var(--primary)] hover:underline"
                    >
                      Report this
                    </Link>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Five transparent stages, one reference number"
          description="From submission to closure, every stage is time-stamped and visible to you."
        />
        <ol className="mt-12 grid gap-8 lg:grid-cols-5">
          {timeline.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.06}>
              <li className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--primary)]">
                    <step.icon className="size-5" />
                  </span>
                  <span className="hidden h-px flex-1 bg-[var(--border)] lg:block" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
                  Step {index + 1}
                </p>
                <h3 className="mt-1 text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Card className="border-[color-mix(in_oklch,var(--destructive)_35%,transparent)] bg-[color-mix(in_oklch,var(--destructive)_8%,transparent)]">
          <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[color-mix(in_oklch,var(--destructive)_16%,transparent)] text-[var(--destructive)]">
                <ShieldAlert className="size-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold">
                  Emergencies are not handled through this portal
                </h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  For accidents, injuries, fire or any immediate threat to life,
                  call the emergency number 112 or the traffic helpline 1073.
                </p>
              </div>
            </div>
            <a href="tel:112" className="shrink-0">
              <Button variant="destructive">
                <PhoneCall />
                Call 112
              </Button>
            </a>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
