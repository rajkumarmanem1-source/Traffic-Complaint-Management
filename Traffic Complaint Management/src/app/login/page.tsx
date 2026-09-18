import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Sign In" };

export default function LoginPage() {
  return (
    <>
      <PageHeader
        eyebrow="Citizen access"
        title="Sign in"
        description="Use your registered email to access complaint history and notifications."
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <AuthForm mode="login" />
      </section>
    </>
  );
}
