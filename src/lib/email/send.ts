import { Resend } from "resend";

interface SendEmailParams {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendTransactionalEmail(
  params: SendEmailParams
): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  // Resend's onboarding@resend.dev sender works with $0 domain cost when sending to your own Resend account email
  const from = process.env.EMAIL_FROM || "0RootSec <onboarding@resend.dev>";

  if (!apiKey) {
    return { sent: false, reason: "RESEND_NOT_CONFIGURED" };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: params.to,
      subject: params.subject,
      html: params.html,
      replyTo: params.replyTo,
    });

    if (error) {
      console.error("[email] Resend delivery failed:", error.message);
      return { sent: false, reason: "DELIVERY_ERROR" };
    }

    return { sent: true };
  } catch (err) {
    console.error("[email] Unexpected error:", err instanceof Error ? err.message : "unknown");
    return { sent: false, reason: "UNEXPECTED_ERROR" };
  }
}
