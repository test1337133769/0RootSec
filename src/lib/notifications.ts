import { sendTransactionalEmail } from "@/lib/email/send";

export interface LeadNotificationPayload {
  type: "contact" | "assessment";
  referenceId: string;
  title: string;
  fields: Record<string, string>;
  body: string;
}

export interface NotificationResult {
  anySent: boolean;
  channels: {
    telegram: boolean;
    discord: boolean;
    email: boolean;
  };
}

function formatPlainText(payload: LeadNotificationPayload): string {
  const header =
    payload.type === "assessment"
      ? `🛡 NEW ASSESSMENT REQUEST [${payload.referenceId}]`
      : `📩 NEW CONTACT INQUIRY [${payload.referenceId}]`;

  const lines = Object.entries(payload.fields)
    .filter(([, v]) => Boolean(v))
    .map(([k, v]) => `• ${k}: ${v}`);

  return `${header}\n${payload.title}\n\n${lines.join("\n")}\n\nDetails:\n${payload.body.slice(0, 1200)}`;
}

async function sendTelegramNotification(text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
      }),
    });
    if (!res.ok) {
      console.error("[notify] Telegram API returned", res.status);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[notify] Telegram error:", err instanceof Error ? err.message : "unknown");
    return false;
  }
}

async function sendDiscordNotification(payload: LeadNotificationPayload): Promise<boolean> {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) return false;

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "0RootSec Intake",
        embeds: [
          {
            title: `${payload.type === "assessment" ? "Assessment Request" : "Contact Inquiry"} — ${payload.referenceId}`,
            description: payload.body.slice(0, 1800),
            color: 0xb5ff45,
            fields: Object.entries(payload.fields)
              .filter(([, v]) => Boolean(v))
              .map(([name, value]) => ({
                name,
                value: value.slice(0, 250),
                inline: true,
              })),
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });
    if (!res.ok) {
      console.error("[notify] Discord webhook returned", res.status);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[notify] Discord error:", err instanceof Error ? err.message : "unknown");
    return false;
  }
}

/**
 * Dispatches instant lead notifications across any configured $0 channels:
 * - Telegram Bot (TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID)
 * - Discord Webhook (DISCORD_WEBHOOK_URL)
 * - Resend Email (RESEND_API_KEY + EMAIL_NOTIFY_TO)
 */
export async function notifyNewLead(
  payload: LeadNotificationPayload,
  emailOpts?: { subject: string; html: string; replyTo?: string }
): Promise<NotificationResult> {
  const plainText = formatPlainText(payload);

  const [telegram, discord] = await Promise.all([
    sendTelegramNotification(plainText),
    sendDiscordNotification(payload),
  ]);

  let email = false;
  const notifyTo = process.env.EMAIL_NOTIFY_TO;
  if (notifyTo && emailOpts) {
    const res = await sendTransactionalEmail({
      to: notifyTo,
      subject: emailOpts.subject,
      html: emailOpts.html,
      replyTo: emailOpts.replyTo,
    });
    email = res.sent;
  }

  return {
    anySent: telegram || discord || email,
    channels: { telegram, discord, email },
  };
}
