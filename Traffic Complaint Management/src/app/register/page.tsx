import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Create Account" };

export default function RegisterPage() {
  return (
    <>
      <PageHeader
        eyebrow="Registration"
        title="Create your citizen account"
        description="Registration is optional for filing, but required for dashboards, notifications and escalations."
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <AuthForm mode="register" />
      </section>
    </>
  );
}
