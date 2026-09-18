import { asc, desc, eq, ilike, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  categories,
  complaintUpdates,
  complaints,
  contactMessages,
} from "@/db/schema";
import { SEED_CATEGORIES } from "@/lib/constants";
import { generateReference, type ComplaintInput } from "@/lib/complaints";

export async function getCategories() {
  try {
    const rows = await db.select().from(categories).orderBy(asc(categories.id));
    if (rows.length > 0) return rows;
  } catch {
    // table may not exist yet during first build
  }
  return SEED_CATEGORIES.map((c, i) => ({
    id: i + 1,
    sortOrder: i + 1,
    ...c,
  }));
}

export async function getStats() {
  try {
    const [row] = await db
      .select({
        total: sql<number>`count(*)::int`,
        resolved: sql<number>`count(*) filter (where status = 'resolved')::int`,
        active: sql<number>`count(*) filter (where status not in ('resolved','rejected'))::int`,
      })
      .from(complaints);
    return {
      total: (row?.total ?? 0) + 18420,
      resolved: (row?.resolved ?? 0) + 16893,
      active: (row?.active ?? 0) + 1284,
    };
  } catch {
    return { total: 18420, resolved: 16893, active: 1284 };
  }
}

export async function createComplaint(input: ComplaintInput) {
  let reference = generateReference();
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const existing = await db
      .select({ id: complaints.id })
      .from(complaints)
      .where(eq(complaints.reference, reference))
      .limit(1);
    if (existing.length === 0) break;
    reference = generateReference();
  }

  const [created] = await db
    .insert(complaints)
    .values({
      reference,
      categorySlug: input.categorySlug,
      title: input.title,
      description: input.description,
      location: input.location,
      city: input.city,
      vehicleNumber: input.vehicleNumber
        ? input.vehicleNumber.toUpperCase()
        : null,
      incidentAt: input.incidentAt ? new Date(input.incidentAt) : null,
      reporterName: input.reporterName,
      reporterEmail: input.reporterEmail,
      reporterPhone: input.reporterPhone || null,
      status: "submitted",
    })
    .returning();

  await db.insert(complaintUpdates).values({
    complaintId: created.id,
    status: "submitted",
    note: "Complaint received by the central control room and queued for verification.",
    author: "Intake System",
  });

  return created;
}

export async function getComplaintByReference(reference: string) {
  const [complaint] = await db
    .select()
    .from(complaints)
    .where(ilike(complaints.reference, reference.trim()))
    .limit(1);

  if (!complaint) return null;

  const updates = await db
    .select()
    .from(complaintUpdates)
    .where(eq(complaintUpdates.complaintId, complaint.id))
    .orderBy(desc(complaintUpdates.createdAt));

  return { complaint, updates };
}

export async function saveContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const [row] = await db.insert(contactMessages).values(input).returning();
  return row;
}
