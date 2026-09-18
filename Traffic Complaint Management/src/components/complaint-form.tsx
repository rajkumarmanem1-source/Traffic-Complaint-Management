"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Copy, Loader2, Send } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  FieldError,
  Input,
  Label,
  Select,
  Textarea,
} from "@/components/ui";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { complaintSchema, type ComplaintInput } from "@/lib/complaints";
import { CITIES, SEED_CATEGORIES } from "@/lib/constants";

export function ComplaintForm() {
  const params = useSearchParams();
  const { toast } = useToast();
  const [reference, setReference] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ComplaintInput>({
    resolver: zodResolver(complaintSchema),
    defaultValues: {
      categorySlug: params.get("category") ?? "",
      title: "",
      description: "",
      location: "",
      city: CITIES[0],
      vehicleNumber: "",
      incidentAt: "",
      reporterName: "",
      reporterEmail: "",
      reporterPhone: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const res = await fetch("/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        toast({
          title: "Submission failed",
          description: data.error ?? "Please review the form and retry.",
          variant: "error",
        });
        return;
      }
      setReference(data.reference as string);
      reset();
      toast({
        title: "Complaint registered",
        description: `Reference ${data.reference} created successfully.`,
        variant: "success",
      });
    } catch {
      toast({
        title: "Network error",
        description: "Check your connection and try again.",
        variant: "error",
      });
    }
  });

  if (reference) {
    return (
      <Card>
        <CardHeader>
          <span className="flex size-11 items-center justify-center rounded-full bg-[color-mix(in_oklch,var(--success)_16%,transparent)] text-[var(--success)]">
            <CheckCircle2 className="size-6" />
          </span>
          <CardTitle className="pt-2">Complaint registered</CardTitle>
          <CardDescription>
            Save your reference number. You will need it to track progress and
            to raise an escalation.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center justify-between gap-3 rounded-lg border border-dashed border-[var(--border)] bg-[var(--muted)] px-4 py-3">
            <span className="font-mono text-lg font-semibold tracking-wider">
              {reference}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                navigator.clipboard?.writeText(reference);
                toast({ title: "Reference copied", variant: "success" });
              }}
            >
              <Copy />
              Copy
            </Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={`/track?reference=${reference}`}>
              <Button>Track this complaint</Button>
            </Link>
            <Button variant="outline" onClick={() => setReference(null)}>
              File another complaint
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Complaint details</CardTitle>
        <CardDescription>
          Fields marked with an asterisk are mandatory. False reporting is a
          punishable offence.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} noValidate className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="categorySlug">Category *</Label>
              <Select id="categorySlug" {...register("categorySlug")}>
                <option value="">Select a category</option>
                {SEED_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.categorySlug?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">Zone *</Label>
              <Select id="city" {...register("city")}>
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.city?.message} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Summary *</Label>
            <Input
              id="title"
              placeholder="Car parked on pedestrian crossing near Civic Centre"
              {...register("title")}
            />
            <FieldError message={errors.title?.message} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Describe what happened, who was involved and any evidence you hold."
              {...register("description")}
            />
            <FieldError message={errors.description?.message} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                placeholder="Street, landmark or junction"
                {...register("location")}
              />
              <FieldError message={errors.location?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="incidentAt">Date & time of incident</Label>
              <Input
                id="incidentAt"
                type="datetime-local"
                {...register("incidentAt")}
              />
              <FieldError message={errors.incidentAt?.message} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="vehicleNumber">Vehicle number</Label>
              <Input
                id="vehicleNumber"
                placeholder="MH 01 AB 1234"
                {...register("vehicleNumber")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reporterName">Your name *</Label>
              <Input id="reporterName" {...register("reporterName")} />
              <FieldError message={errors.reporterName?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reporterEmail">Email *</Label>
              <Input
                id="reporterEmail"
                type="email"
                {...register("reporterEmail")}
              />
              <FieldError message={errors.reporterEmail?.message} />
            </div>
          </div>

          <div className="space-y-2 sm:max-w-xs">
            <Label htmlFor="reporterPhone">Phone</Label>
            <Input id="reporterPhone" {...register("reporterPhone")} />
          </div>

          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Send />
            )}
            {isSubmitting ? "Submitting" : "Submit complaint"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
