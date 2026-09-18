import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Terms & Conditions" };

const sections = [
  {
    title: "1. Acceptance",
    body: "By using this portal you agree to these terms. If you do not accept them, do not submit complaints or create an account.",
  },
  {
    title: "2. Permitted use",
    body: "The portal may be used only to report genuine traffic violations, road hazards and public transport service issues within the metropolitan jurisdiction.",
  },
  {
    title: "3. Accuracy of information",
    body: "You must provide truthful and accurate information. Knowingly submitting false, malicious or defamatory reports is an offence and may result in suspension of access and prosecution.",
  },
  {
    title: "4. No emergency service",
    body: "This portal is not an emergency response channel. In any situation involving injury, immediate danger or crime in progress, call 112 without delay.",
  },
  {
    title: "5. Service levels",
    body: "Published response targets are operational goals, not contractual guarantees. Actual timelines may vary with incident volume, weather events and resource availability.",
  },
  {
    title: "6. Account responsibility",
    body: "You are responsible for maintaining the confidentiality of your credentials and for all activity conducted under your account.",
  },
  {
    title: "7. Intellectual property",
    body: "All portal content, marks and software are the property of the Metropolitan Traffic Authority and may not be reproduced without written permission.",
  },
  {
    title: "8. Amendments",
    body: "These terms may be updated periodically. Continued use of the portal after publication of revised terms constitutes acceptance.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description="The rules that govern your use of the Traffic Complaint Management Portal."
      />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm text-[var(--muted-foreground)]">
          Last updated: 1 January 2026
        </p>
        <div className="mt-8 space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
