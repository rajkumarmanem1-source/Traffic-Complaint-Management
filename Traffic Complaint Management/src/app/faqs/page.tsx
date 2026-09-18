import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { FaqList } from "@/components/faq-list";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about filing, tracking and escalating traffic complaints.",
};

const FAQS = [
  {
    q: "Do I need an account to file a complaint?",
    a: "No. A single complaint can be filed without registering. Creating an account lets you see all your complaints in one dashboard and receive status notifications.",
  },
  {
    q: "How long does it take to get a response?",
    a: "Verification is targeted within four hours. Field action depends on the category — dangerous driving reports are actioned within six hours, while infrastructure repairs may take up to 72 hours.",
  },
  {
    q: "What evidence should I include?",
    a: "Provide the exact location or nearest landmark, the date and time, and the vehicle registration number if visible. Clear descriptions materially increase the chance of enforcement.",
  },
  {
    q: "Is my identity shared with the offender?",
    a: "No. Your personal details are only visible to authorised officers handling the case and are never shared with the reported party.",
  },
  {
    q: "What if I lose my reference number?",
    a: "Use the Contact page with the email address used during filing. The support desk can resend the reference after identity verification.",
  },
  {
    q: "Can I reopen a closed complaint?",
    a: "Yes. A resolved complaint can be reopened within 14 days of closure if the underlying issue persists, with a short justification.",
  },
  {
    q: "What should I do in an emergency?",
    a: "Call 112 immediately. This portal is for non-emergency enforcement matters and is not monitored for life-threatening situations.",
  },
  {
    q: "Are false complaints penalised?",
    a: "Yes. Knowingly filing false or malicious reports is an offence and may lead to account suspension and legal action.",
  },
];

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Support"
        title="Frequently asked questions"
        description="Everything citizens commonly ask about the complaint process, privacy and timelines."
      />
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <FaqList items={FAQS} />
        <div className="mt-10 rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 text-center">
          <h2 className="text-base font-semibold">Still need help?</h2>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            The support desk responds to written queries within one working day.
          </p>
          <Link href="/contact" className="mt-4 inline-block">
            <Button>Contact support</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
