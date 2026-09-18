import { z } from "zod";
import { SEED_CATEGORIES } from "@/lib/constants";

export const complaintSchema = z.object({
  categorySlug: z
    .string()
    .min(1, "Select a complaint category")
    .refine((v) => SEED_CATEGORIES.some((c) => c.slug === v), {
      message: "Select a valid category",
    }),
  title: z
    .string()
    .min(8, "Provide a short summary (min 8 characters)")
    .max(160),
  description: z
    .string()
    .min(30, "Describe the incident in at least 30 characters")
    .max(4000),
  location: z.string().min(5, "Enter the incident location").max(200),
  city: z.string().min(2, "Select a zone"),
  vehicleNumber: z.string().max(32).optional(),
  incidentAt: z.string().optional(),
  reporterName: z.string().min(3, "Enter your full name").max(120),
  reporterEmail: z.string().email("Enter a valid email address"),
  reporterPhone: z.string().max(40).optional(),
});

export type ComplaintInput = z.infer<typeof complaintSchema>;

export const contactSchema = z.object({
  name: z.string().min(3, "Enter your name").max(120),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(4, "Enter a subject").max(160),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

export const trackSchema = z.object({
  reference: z
    .string()
    .trim()
    .regex(/^TC-[0-9]{4}-[A-Z0-9]{5}$/i, "Format must be TC-2026-XXXXX"),
});

export function generateReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 5; i += 1) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `TC-${new Date().getFullYear()}-${suffix}`;
}
