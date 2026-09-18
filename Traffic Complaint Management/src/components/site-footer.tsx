import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

const columns = [
  {
    title: "Services",
    links: [
      { href: "/report", label: "File a Complaint" },
      { href: "/track", label: "Track Complaint" },
      { href: "/categories", label: "Complaint Categories" },
      { href: "/how-it-works", label: "How It Works" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/faqs", label: "FAQs" },
      { href: "/contact", label: "Contact Us" },
      { href: "/login", label: "Citizen Sign In" },
      { href: "/register", label: "Create Account" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms & Conditions" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)]">
              <ShieldCheck className="size-5" />
            </span>
            <span className="text-sm font-semibold">
              Traffic Complaint Portal
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-[var(--muted-foreground)]">
            The official channel for reporting traffic violations, road hazards
            and public transport issues to the Metropolitan Traffic Authority.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-[var(--muted-foreground)]">
            <li className="flex items-center gap-2">
              <Phone className="size-4" /> Helpline: 1073 (24x7)
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4" /> support@trafficportal.gov
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4" /> Traffic HQ, Civic Centre, Block C
            </li>
          </ul>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold">{col.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-[var(--muted-foreground)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} Metropolitan Traffic Authority. All
            rights reserved.
          </p>
          <p>
            In a life-threatening emergency, call 112 immediately instead of
            filing an online complaint.
          </p>
        </div>
      </div>
    </footer>
  );
}
