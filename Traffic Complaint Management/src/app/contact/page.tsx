import type { Metadata } from "next";
import { Clock, Mail, MapPin, PhoneCall, ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the Metropolitan Traffic Authority support desk and zone control rooms.",
};

const channels = [
  {
    icon: PhoneCall,
    title: "Traffic helpline",
    lines: ["1073 — available 24x7", "+1 555 0100 (landline)"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["support@trafficportal.gov", "escalations@trafficportal.gov"],
  },
  {
    icon: MapPin,
    title: "Head office",
    lines: ["Traffic HQ, Civic Centre, Block C", "Central District"],
  },
  {
    icon: Clock,
    title: "Support desk hours",
    lines: ["Mon–Sat: 08:00 – 20:00", "Sun & holidays: 10:00 – 16:00"],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the support desk"
        description="Use the form for written queries, or call the helpline for urgent, non-emergency assistance."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-2">
          <ContactForm />
        </div>
        <div className="space-y-4">
          {channels.map((channel) => (
            <Card key={channel.title}>
              <CardHeader className="flex flex-row items-start gap-3 p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[var(--muted)] text-[var(--primary)]">
                  <channel.icon className="size-5" />
                </span>
                <div>
                  <CardTitle className="text-sm">{channel.title}</CardTitle>
                  {channel.lines.map((line) => (
                    <p
                      key={line}
                      className="mt-1 text-sm text-[var(--muted-foreground)]"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </CardHeader>
            </Card>
          ))}
          <Card className="border-[color-mix(in_oklch,var(--destructive)_35%,transparent)] bg-[color-mix(in_oklch,var(--destructive)_8%,transparent)]">
            <CardContent className="flex items-start gap-3 p-5">
              <ShieldAlert className="mt-0.5 size-5 shrink-0 text-[var(--destructive)]" />
              <p className="text-sm text-[var(--muted-foreground)]">
                For accidents or any immediate danger, call 112. Do not wait for
                a portal response.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
