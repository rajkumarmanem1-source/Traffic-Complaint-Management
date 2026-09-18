"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalendarClock,
  Car,
  CircleAlert,
  Loader2,
  MapPin,
  Search,
  Tag,
} from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  FieldError,
  Input,
  Label,
  Skeleton,
} from "@/components/ui";
import { Button } from "@/components/ui/button";
import { trackSchema } from "@/lib/complaints";
import { SEED_CATEGORIES, STATUS_FLOW, STATUS_META } from "@/lib/constants";
import type { ComplaintStatus } from "@/db/schema";
import { cn, formatDate } from "@/lib/utils";

type TrackForm = { reference: string };

type Complaint = {
  reference: string;
  title: string;
  description: string;
  categorySlug: string;
  location: string;
  city: string;
  vehicleNumber: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  incidentAt: string | null;
};

type Update = {
  id: number;
  status: string;
  note: string;
  author: string;
  createdAt: string;
};

export function TrackComplaint() {
  const params = useSearchParams();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<{
    complaint: Complaint;
    updates: Update[];
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<TrackForm>({
    resolver: zodResolver(trackSchema),
    defaultValues: { reference: "" },
  });

  const lookup = React.useCallback(async (reference: string) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(
        `/api/complaints/${encodeURIComponent(reference.toUpperCase())}`,
        { cache: "no-store" },
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to fetch complaint.");
        return;
      }
      setResult(data);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    const preset = params.get("reference");
    if (preset) {
      setValue("reference", preset.toUpperCase());
      void lookup(preset);
    }
  }, [params, setValue, lookup]);

  const onSubmit = handleSubmit((values) => lookup(values.reference));

  const status = (result?.complaint.status ?? "submitted") as ComplaintStatus;
  const meta = STATUS_META[status] ?? STATUS_META.submitted;
  const activeIndex = STATUS_FLOW.indexOf(status);
  const categoryName =
    SEED_CATEGORIES.find((c) => c.slug === result?.complaint.categorySlug)
      ?.name ?? result?.complaint.categorySlug;

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Enter your reference number</CardTitle>
          <CardDescription>
            The reference number was shown after submission and emailed to you,
            in the format TC-2026-A9K2D.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={onSubmit}
            noValidate
            className="flex flex-col gap-3 sm:flex-row sm:items-start"
          >
            <div className="flex-1 space-y-2">
              <Label htmlFor="reference" className="sr-only">
                Reference number
              </Label>
              <Input
                id="reference"
                placeholder="TC-2026-A9K2D"
                className="font-mono uppercase"
                autoComplete="off"
                {...register("reference")}
              />
              <FieldError message={errors.reference?.message} />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : <Search />}
              Track complaint
            </Button>
          </form>
        </CardContent>
      </Card>

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-56 w-full" />
        </div>
      ) : null}

      {error && !loading ? (
        <EmptyState
          icon={<CircleAlert className="size-5" />}
          title="Complaint not found"
          description={error}
        />
      ) : null}

      {result && !loading ? (
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-sm text-[var(--muted-foreground)]">
                  {result.complaint.reference}
                </p>
                <CardTitle className="pt-1">{result.complaint.title}</CardTitle>
                <CardDescription>{meta.description}</CardDescription>
              </div>
              <Badge tone={meta.tone}>{meta.label}</Badge>
            </CardHeader>
            <CardContent className="space-y-6">
              <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Detail
                  icon={<Tag className="size-4" />}
                  label="Category"
                  value={categoryName ?? "—"}
                />
                <Detail
                  icon={<MapPin className="size-4" />}
                  label="Location"
                  value={`${result.complaint.location}, ${result.complaint.city}`}
                />
                <Detail
                  icon={<Car className="size-4" />}
                  label="Vehicle"
                  value={result.complaint.vehicleNumber || "Not provided"}
                />
                <Detail
                  icon={<CalendarClock className="size-4" />}
                  label="Filed on"
                  value={formatDate(result.complaint.createdAt)}
                />
              </dl>

              <div>
                <p className="text-sm font-medium">Progress</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-5">
                  {STATUS_FLOW.map((step, index) => {
                    const done = activeIndex >= index && status !== "rejected";
                    return (
                      <div key={step} className="space-y-2">
                        <div
                          className={cn(
                            "h-1.5 rounded-full",
                            done
                              ? "bg-[var(--primary)]"
                              : "bg-[var(--muted)]",
                          )}
                        />
                        <p
                          className={cn(
                            "text-xs font-medium",
                            done
                              ? "text-[var(--foreground)]"
                              : "text-[var(--muted-foreground)]",
                          )}
                        >
                          {STATUS_META[step].label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium">Complaint description</p>
                <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                  {result.complaint.description}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Case activity</CardTitle>
              <CardDescription>
                Every action logged by the handling desk.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-5">
                {result.updates.map((update) => {
                  const updateMeta =
                    STATUS_META[update.status as ComplaintStatus] ??
                    STATUS_META.submitted;
                  return (
                    <li key={update.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <span className="mt-1 size-2.5 rounded-full bg-[var(--primary)]" />
                        <span className="mt-1 w-px flex-1 bg-[var(--border)]" />
                      </div>
                      <div className="pb-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone={updateMeta.tone}>
                            {updateMeta.label}
                          </Badge>
                          <span className="text-xs text-[var(--muted-foreground)]">
                            {formatDate(update.createdAt)} · {update.author}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                          {update.note}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </div>
  );
}

function Detail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-[var(--border)] p-3">
      <dt className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-[var(--muted-foreground)]">
        {icon}
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium">{value}</dd>
    </div>
  );
}
