import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createReview, listReviews } from "@/lib/reviews-store";

const reviewSchema = z.object({
  clientName: z.string().trim().min(2, "Client name is required.").max(100),
  role: z.string().trim().min(2, "Role / title is required.").max(100),
  company: z.string().trim().min(2, "Company name is required.").max(120),
  serviceTaken: z.string().trim().min(2, "Service taken is required.").max(120),
  rating: z.coerce.number().int().min(1).max(5),
  reviewText: z.string().trim().min(15, "Review text must be at least 15 characters.").max(1200),
  published: z.boolean().optional().default(true),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const wantAll = searchParams.get("all") === "1";

  if (wantAll) {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
    }
    const reviews = await listReviews(true);
    return NextResponse.json({ ok: true, reviews });
  }

  const reviews = await listReviews(false);
  return NextResponse.json({ ok: true, reviews });
}

export async function POST(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Validation failed." },
      { status: 400 }
    );
  }

  try {
    const review = await createReview(parsed.data);
    return NextResponse.json({ ok: true, review }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to save review.",
      },
      { status: 500 }
    );
  }
}
