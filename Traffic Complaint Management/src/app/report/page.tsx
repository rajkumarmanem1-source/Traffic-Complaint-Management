import { Suspense } from "react";
import type { Metadata } from "next";
import { ComplaintForm } from "@/components/complaint-form";
import { Skeleton } from "@/components/ui";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "File a Complaint",
  description:
    "Submit a traffic violation, road hazard or public transport complaint to the Metropolitan Traffic Authority.",
};

export default function ReportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Complaint intake"
        title="File a traffic complaint"
        description="Accurate details help officers verify and act faster. You will receive a reference number immediately after submission."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 pb-20 sm:px-6 lg:px-8">
        <Suspense fallback={<Skeleton className="h-[640px] w-full" />}>
          <ComplaintForm />
        </Suspense>
      </div>
    </>
  );
}
