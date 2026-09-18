import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Forgot Password" };

export default function ForgotPasswordPage() {
  return (
    <>
      <PageHeader
        eyebrow="Account recovery"
        title="Forgot password"
        description="We will email password reset instructions if an account exists for the address provided."
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <AuthForm mode="reset" />
      </section>
    </>
  );
}
