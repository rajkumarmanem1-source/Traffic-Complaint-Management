import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections = [
  {
    title: "1. Information we collect",
    body: "We collect the details you submit with a complaint: name, email, optional phone number, the description of the incident, its location and time, and any vehicle registration number you provide. Technical logs such as IP address and browser type are retained for security auditing.",
  },
  {
    title: "2. How information is used",
    body: "Complaint data is used solely to verify, route and act on your report, to contact you regarding case progress, and to produce anonymised statistics on traffic enforcement performance.",
  },
  {
    title: "3. Disclosure",
    body: "Your identity is never disclosed to the party reported. Data may be shared with municipal roads departments or public transport regulators where the complaint falls within their jurisdiction, and with courts where legally required.",
  },
  {
    title: "4. Retention",
    body: "Active complaint records are retained for seven years in line with enforcement record-keeping rules. Contact messages are retained for two years. Anonymised statistics may be retained indefinitely.",
  },
  {
    title: "5. Security",
    body: "All traffic is encrypted in transit. Access to personal data is restricted to authorised officers, logged, and reviewed periodically. Credentials are stored using salted key-derivation hashing.",
  },
  {
    title: "6. Your rights",
    body: "You may request a copy of your complaint records, ask for corrections to inaccurate personal data, or request erasure where no legal obligation to retain exists. Submit requests through the Contact page.",
  },
  {
    title: "7. Cookies",
    body: "The portal uses strictly necessary storage for session handling and your light or dark theme preference. No advertising or third-party tracking cookies are used.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="How the Metropolitan Traffic Authority collects, uses and protects the information you submit."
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
