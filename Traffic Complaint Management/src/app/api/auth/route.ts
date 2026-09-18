import { NextResponse } from "next/server";
import { randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { users } from "@/db/schema";

const registerSchema = z.object({
  mode: z.literal("register"),
  fullName: z.string().min(3).max(120),
  email: z.string().email(),
  phone: z.string().max(40).optional().or(z.literal("")),
  password: z.string().min(8).max(100),
});

const loginSchema = z.object({
  mode: z.literal("login"),
  email: z.string().email(),
  password: z.string().min(1),
});

const resetSchema = z.object({
  mode: z.literal("reset"),
  email: z.string().email(),
});

const bodySchema = z.discriminatedUnion("mode", [
  registerSchema,
  loginSchema,
  resetSchema,
]);

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 32).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 32);
  const target = Buffer.from(hash, "hex");
  return (
    candidate.length === target.length && timingSafeEqual(candidate, target)
  );
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the submitted details and try again." },
      { status: 422 },
    );
  }

  const data = parsed.data;

  try {
    if (data.mode === "register") {
      const existing = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.email, data.email.toLowerCase()))
        .limit(1);
      if (existing.length > 0) {
        return NextResponse.json(
          { error: "An account already exists with this email." },
          { status: 409 },
        );
      }
      await db.insert(users).values({
        fullName: data.fullName,
        email: data.email.toLowerCase(),
        phone: data.phone || null,
        passwordHash: hashPassword(data.password),
      });
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    if (data.mode === "login") {
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, data.email.toLowerCase()))
        .limit(1);
      if (!user || !verifyPassword(data.password, user.passwordHash)) {
        return NextResponse.json(
          { error: "Invalid email or password." },
          { status: 401 },
        );
      }
      return NextResponse.json({
        ok: true,
        user: { name: user.fullName, email: user.email, role: user.role },
      });
    }

    return NextResponse.json({
      ok: true,
      message:
        "If an account exists for that address, a reset link has been sent.",
    });
  } catch (error) {
    console.error("auth failed", error);
    return NextResponse.json(
      { error: "Service temporarily unavailable. Please retry." },
      { status: 500 },
    );
  }
}
