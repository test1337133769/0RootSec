import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { getSupabaseServerAdmin } from "@/lib/supabase-server";
import { sendTransactionalEmail } from "@/lib/email/send";
import { notifyNewLead } from "@/lib/notifications";
import {
  newCustomerInquiryNotification,
  generalBusinessInquiryTemplate,
} from "@/lib/email/templates";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`contact:${ip}`, 5, 60_000);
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

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Validation failed.";
    return NextResponse.json(
      { ok: false, error: firstIssue },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const referenceId = `INQ-${randomUUID().slice(0, 8).toUpperCase()}`;

  // 1. Persist to Supabase if configured (optional)
  let persisted = false;
  const supabase = getSupabaseServerAdmin();
  if (supabase) {
    const { error } = await supabase.from("contact_inquiries").insert({
      reference_id: referenceId,
      full_name: data.fullName,
      business_email: data.businessEmail,
      company: data.company,
      job_title: data.jobTitle,
      website_url: data.websiteUrl || null,
      service_interested: data.serviceInterested,
      project_description: data.projectDescription,
      preferred_contact_method: data.preferredContactMethod,
      consent_accepted: data.consentAccepted,
      status: "new",
    });

    if (error) {
      console.error("[contact] DB insert failed:", error.message);
    } else {
      persisted = true;
    }
  }

  // 2. Notify founder via configured $0 channels (Telegram / Discord / Email)
  const internalMsg = newCustomerInquiryNotification({
    referenceId,
    ...data,
  });

  const notifyRes = await notifyNewLead(
    {
      type: "contact",
      referenceId,
      title: `${data.company} — ${data.serviceInterested}`,
      fields: {
        Name: `${data.fullName} (${data.jobTitle})`,
        Email: data.businessEmail,
        Company: data.company,
        Service: data.serviceInterested,
        Preferred: data.preferredContactMethod,
        URL: data.websiteUrl || "N/A",
      },
      body: data.projectDescription,
    },
    {
      subject: internalMsg.subject,
      html: internalMsg.html,
      replyTo: data.businessEmail,
    }
  );

  // 3. Send client confirmation email only when a custom verified EMAIL_FROM domain is set
  let clientEmailSent = false;
  if (process.env.EMAIL_FROM && process.env.RESEND_API_KEY) {
    const clientAck = generalBusinessInquiryTemplate({
      fullName: data.fullName,
      referenceId,
    });
    const ackRes = await sendTransactionalEmail({
      to: data.businessEmail,
      subject: clientAck.subject,
      html: clientAck.html,
    });
    clientEmailSent = ackRes.sent;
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
