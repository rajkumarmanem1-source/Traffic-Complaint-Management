import {
  index,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const complaintStatuses = [
  "submitted",
  "under_review",
  "assigned",
  "in_progress",
  "resolved",
  "rejected",
] as const;

export type ComplaintStatus = (typeof complaintStatuses)[number];

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 64 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  description: text("description").notNull(),
  icon: varchar("icon", { length: 48 }).notNull().default("Car"),
  responseTime: varchar("response_time", { length: 64 })
    .notNull()
    .default("48 hours"),
  sortOrder: serial("sort_order"),
});

export const complaints = pgTable(
  "complaints",
  {
    id: serial("id").primaryKey(),
    reference: varchar("reference", { length: 24 }).notNull().unique(),
    categorySlug: varchar("category_slug", { length: 64 }).notNull(),
    title: varchar("title", { length: 160 }).notNull(),
    description: text("description").notNull(),
    location: varchar("location", { length: 200 }).notNull(),
    city: varchar("city", { length: 96 }).notNull().default(""),
    vehicleNumber: varchar("vehicle_number", { length: 32 }),
    incidentAt: timestamp("incident_at", { withTimezone: true }),
    reporterName: varchar("reporter_name", { length: 120 }).notNull(),
    reporterEmail: varchar("reporter_email", { length: 160 }).notNull(),
    reporterPhone: varchar("reporter_phone", { length: 40 }),
    status: varchar("status", { length: 32 }).notNull().default("submitted"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("complaints_reference_idx").on(table.reference)],
);

export const complaintUpdates = pgTable("complaint_updates", {
  id: serial("id").primaryKey(),
  complaintId: serial("complaint_id").notNull(),
  status: varchar("status", { length: 32 }).notNull(),
  note: text("note").notNull(),
  author: varchar("author", { length: 120 }).notNull().default("System"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 160 }).notNull(),
  subject: varchar("subject", { length: 160 }).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 120 }).notNull(),
  email: varchar("email", { length: 160 }).notNull().unique(),
  phone: varchar("phone", { length: 40 }),
  passwordHash: varchar("password_hash", { length: 200 }).notNull(),
  role: varchar("role", { length: 32 }).notNull().default("citizen"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Complaint = typeof complaints.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type ComplaintUpdate = typeof complaintUpdates.$inferSelect;
