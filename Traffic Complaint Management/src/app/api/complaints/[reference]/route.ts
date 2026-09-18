import { NextResponse } from "next/server";
import { getComplaintByReference } from "@/lib/server/repo";
import { trackSchema } from "@/lib/complaints";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ reference: string }> },
) {
  const { reference } = await params;
  const parsed = trackSchema.safeParse({ reference });
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid reference format. Example: TC-2026-A9K2D" },
      { status: 400 },
    );
  }

  try {
    const result = await getComplaintByReference(parsed.data.reference);
    if (!result) {
      return NextResponse.json(
        { error: "No complaint found for that reference number." },
        { status: 404 },
      );
    }
    return NextResponse.json(result);
  } catch (error) {
    console.error("track failed", error);
    return NextResponse.json(
      { error: "Unable to fetch complaint status right now." },
      { status: 500 },
    );
  }
}
