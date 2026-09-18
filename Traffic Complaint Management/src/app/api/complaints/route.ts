import { NextResponse } from "next/server";
import { complaintSchema } from "@/lib/complaints";
import { createComplaint } from "@/lib/server/repo";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = complaintSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  try {
    const complaint = await createComplaint(parsed.data);
    return NextResponse.json(
      { reference: complaint.reference, status: complaint.status },
      { status: 201 },
    );
  } catch (error) {
    console.error("createComplaint failed", error);
    return NextResponse.json(
      { error: "Unable to register complaint right now." },
      { status: 500 },
    );
  }
}
