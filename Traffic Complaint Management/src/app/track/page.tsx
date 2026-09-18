import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { TrackComplaint } from "@/components/track-complaint";
import { Skeleton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Track Complaint",
  description:
    "Check the live status of a filed traffic complaint using your reference number.",
};

export default function TrackPage() {
  return (
    <>
      <PageHeader
        eyebrow="Case tracking"
        title="Track your complaint"
        description="Enter your reference number to see verification, assignment and enforcement activity in real time."
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Suspense fallback={<Skeleton className="h-64 w-full" />}>
          <TrackComplaint />
        </Suspense>
      </div>
    </>
  );
}
