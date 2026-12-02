import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { assessmentSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { getSupabaseServerAdmin } from "@/lib/supabase-server";
import { sendTransactionalEmail } from "@/lib/email/send";
import { notifyNewLead } from "@/lib/notifications";
import {
  assessmentRequestConfirmation,
  newAssessmentNotificationTemplate,
} from "@/lib/email/templates";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`assessment:${ip}`, 4, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait before retrying." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = assessmentSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Validation failed.";
    return NextResponse.json(
      { ok: false, error: firstIssue },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const referenceId = `ASM-${randomUUID().slice(0, 8).toUpperCase()}`;

  // IMPORTANT: Never scan or probe submitted targets automatically.
  // Submission only records the scoping request for manual consultant review.

  let persisted = false;
  const supabase = getSupabaseServerAdmin();
  if (supabase) {
    const { error } = await supabase.from("assessment_requests").insert({
      reference_id: referenceId,
      organization_name: data.organizationName,
      contact_name: data.contactName,
      contact_email: data.contactEmail,
      contact_phone: data.contactPhone || null,
      assessment_type: data.assessmentType,
      number_of_assets: data.numberOfAssets,
      application_type: data.applicationType,
      desired_timeline: data.desiredTimeline,
      scope_description: data.scopeDescription,
      additional_requirements: data.additionalRequirements || null,
      authorization_confirmed: data.authorizationConfirmed,
      status: "pending_review",
    });

    if (error) {
      console.error("[assessment] DB insert failed:", error.message);
    } else {
      persisted = true;
    }
  }

  // Notify founder via configured $0 channels (Telegram / Discord / Email)
  const internalEmail = newAssessmentNotificationTemplate({
    referenceId,
    organizationName: data.organizationName,
    contactName: data.contactName,
    contactEmail: data.contactEmail,
    contactPhone: data.contactPhone,
    assessmentType: data.assessmentType,
    numberOfAssets: data.numberOfAssets,
    applicationType: data.applicationType,
    desiredTimeline: data.desiredTimeline,
    scopeDescription: data.scopeDescription,
    additionalRequirements: data.additionalRequirements,
  });

  const notifyRes = await notifyNewLead(
    {
      type: "assessment",
      referenceId,
      title: `${data.organizationName} — ${data.assessmentType}`,
      fields: {
        Organization: data.organizationName,
        Contact: data.contactName,
        Email: data.contactEmail,
        Phone: data.contactPhone || "N/A",
        Type: data.assessmentType,
        Assets: data.numberOfAssets,
        Stack: data.applicationType,
        Timeline: data.desiredTimeline,
      },
      body: `${data.scopeDescription}${data.additionalRequirements ? `\n\nAdditional: ${data.additionalRequirements}` : ""}`,
    },
    {
      subject: internalEmail.subject,
      html: internalEmail.html,
      replyTo: data.contactEmail,
    }
  );

  // Send client confirmation email only when a custom verified EMAIL_FROM domain is set
  let clientEmailSent = false;
  if (process.env.EMAIL_FROM && process.env.RESEND_API_KEY) {
    const clientMsg = assessmentRequestConfirmation({
      referenceId,
      contactName: data.contactName,
      organizationName: data.organizationName,
      assessmentType: data.assessmentType,
      desiredTimeline: data.desiredTimeline,
    });
    const resClient = await sendTransactionalEmail({
      to: data.contactEmail,
      subject: clientMsg.subject,
      html: clientMsg.html,
    });
    clientEmailSent = resClient.sent;
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      persisted,
      emailSent: notifyRes.channels.email || clientEmailSent,
      notificationSent: notifyRes.anySent,
      configured: persisted || notifyRes.anySent,
    },
    { status: 201 }
  );
}
