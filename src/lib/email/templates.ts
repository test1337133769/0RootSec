function escapeHtml(unsafe: string): string {
  return unsafe
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function wrapLayout(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:24px;background:#080B0A;color:#F1F5F2;font-family:system-ui,-apple-system,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#101613;border:1px solid #29332C;padding:28px;">
    <div style="border-bottom:1px solid #29332C;padding-bottom:16px;margin-bottom:20px;">
      <strong style="font-size:18px;color:#F1F5F2;">0Root<span style="color:#B5FF45;">Sec</span></strong>
      <div style="font-size:12px;color:#76C94B;margin-top:4px;">Offensive Security. Measurable Resilience.</div>
    </div>
    ${bodyHtml}
    <div style="border-top:1px solid #29332C;margin-top:24px;padding-top:14px;font-size:12px;color:#929C95;">
      This is an automated message from 0RootSec. Do not share confidential credentials via unencrypted email.
    </div>
  </div>
</body>
</html>`;
}

// 1. New customer inquiry notification (internal alert)
export function newCustomerInquiryNotification(data: {
  referenceId: string;
  fullName: string;
  businessEmail: string;
  company: string;
  jobTitle: string;
  serviceInterested: string;
  preferredContactMethod: string;
  projectDescription: string;
}) {
  const html = wrapLayout(
    "New Customer Inquiry",
    `<h2 style="margin:0 0 12px;font-size:18px;color:#B5FF45;">New Customer Inquiry [${escapeHtml(data.referenceId)}]</h2>
    <p style="font-size:14px;color:#929C95;">A new inquiry was submitted via the 0RootSec contact form.</p>
    <table style="width:100%;font-size:13px;border-collapse:collapse;margin-top:12px;">
      <tr><td style="padding:6px 0;color:#929C95;">Name:</td><td style="color:#F1F5F2;">${escapeHtml(data.fullName)} (${escapeHtml(data.jobTitle)})</td></tr>
      <tr><td style="padding:6px 0;color:#929C95;">Company:</td><td style="color:#F1F5F2;">${escapeHtml(data.company)}</td></tr>
      <tr><td style="padding:6px 0;color:#929C95;">Email:</td><td style="color:#F1F5F2;">${escapeHtml(data.businessEmail)}</td></tr>
      <tr><td style="padding:6px 0;color:#929C95;">Service:</td><td style="color:#F1F5F2;">${escapeHtml(data.serviceInterested)}</td></tr>
      <tr><td style="padding:6px 0;color:#929C95;">Preferred:</td><td style="color:#F1F5F2;">${escapeHtml(data.preferredContactMethod)}</td></tr>
    </table>
    <div style="margin-top:14px;padding:12px;background:#080B0A;border:1px solid #29332C;font-size:13px;color:#F1F5F2;white-space:pre-wrap;">${escapeHtml(data.projectDescription)}</div>`
  );
  return { subject: `[0RootSec Inquiry] ${data.company} — ${data.serviceInterested}`, html };
}

// 2. Assessment request confirmation (to client)
export function assessmentRequestConfirmation(data: {
  referenceId: string;
  contactName: string;
  organizationName: string;
  assessmentType: string;
  desiredTimeline: string;
}) {
  const html = wrapLayout(
    "Assessment Request Received",
    `<h2 style="margin:0 0 12px;font-size:18px;color:#F1F5F2;">Assessment Request Received</h2>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">Hello ${escapeHtml(data.contactName)},</p>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">
      We have received your scoping request for <strong style="color:#F1F5F2;">${escapeHtml(data.organizationName)}</strong>
      (${escapeHtml(data.assessmentType)} — Target timeline: ${escapeHtml(data.desiredTimeline)}).
    </p>
    <p style="font-size:13px;color:#B5FF45;">Reference ID: ${escapeHtml(data.referenceId)}</p>
    <p style="font-size:13px;color:#929C95;line-height:1.6;">
      Please note: Submitting this request does not authorize security testing. A consultant will follow up to confirm scope and execute formal Rules of Engagement.
    </p>`
  );
  return { subject: `[0RootSec] Assessment Request Received (${data.referenceId})`, html };
}

// 3. Quotation response
export function quotationResponseTemplate(data: {
  contactName: string;
  organizationName: string;
  assessmentType: string;
  estimatedWindow: string;
}) {
  const html = wrapLayout(
    "Assessment Quotation & Scope Proposal",
    `<h2 style="margin:0 0 12px;font-size:18px;color:#F1F5F2;">Scope Proposal & Quotation</h2>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">Hello ${escapeHtml(data.contactName)},</p>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">
      Thank you for sharing the scope for <strong style="color:#F1F5F2;">${escapeHtml(data.organizationName)}</strong>.
      Attached is our Statement of Work and quotation for the <strong style="color:#F1F5F2;">${escapeHtml(data.assessmentType)}</strong>
      (proposed window: ${escapeHtml(data.estimatedWindow)}).
    </p>`
  );
  return { subject: `0RootSec Proposal — ${data.organizationName} (${data.assessmentType})`, html };
}

// 4. Engagement confirmation
export function engagementConfirmationTemplate(data: {
  contactName: string;
  organizationName: string;
  startDate: string;
  portalUrl: string;
}) {
  const html = wrapLayout(
    "Engagement Kickoff Confirmed",
    `<h2 style="margin:0 0 12px;font-size:18px;color:#B5FF45;">Engagement Authorized & Scheduled</h2>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">Hello ${escapeHtml(data.contactName)},</p>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">
      Written authorization and Rules of Engagement for <strong style="color:#F1F5F2;">${escapeHtml(data.organizationName)}</strong>
      are confirmed. Testing is scheduled to commence on <strong style="color:#F1F5F2;">${escapeHtml(data.startDate)}</strong>.
    </p>
    <p style="font-size:14px;color:#929C95;">Track milestones via the Client Portal: <a href="${escapeHtml(data.portalUrl)}" style="color:#B5FF45;">${escapeHtml(data.portalUrl)}</a></p>`
  );
  return { subject: `[0RootSec] Engagement Confirmed — ${data.organizationName}`, html };
}

// 5. Report delivery notification
export function reportDeliveryNotificationTemplate(data: {
  contactName: string;
  organizationName: string;
  reportTitle: string;
  portalUrl: string;
}) {
  const html = wrapLayout(
    "Security Assessment Report Available",
    `<h2 style="margin:0 0 12px;font-size:18px;color:#B5FF45;">Assessment Report Ready</h2>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">Hello ${escapeHtml(data.contactName)},</p>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">
      The deliverable <strong style="color:#F1F5F2;">${escapeHtml(data.reportTitle)}</strong> for
      <strong style="color:#F1F5F2;">${escapeHtml(data.organizationName)}</strong> has been uploaded to your isolated Client Portal workspace.
    </p>
    <p style="font-size:14px;color:#929C95;">Sign in to retrieve it securely: <a href="${escapeHtml(data.portalUrl)}" style="color:#B5FF45;">${escapeHtml(data.portalUrl)}</a></p>`
  );
  return { subject: `[0RootSec] Report Available — ${data.organizationName}`, html };
}

// 6. Follow-up email
export function followUpEmailTemplate(data: {
  contactName: string;
  organizationName: string;
  retestWindow: string;
}) {
  const html = wrapLayout(
    "Remediation & Retesting Follow-Up",
    `<h2 style="margin:0 0 12px;font-size:18px;color:#F1F5F2;">Remediation Support & Retesting</h2>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">Hello ${escapeHtml(data.contactName)},</p>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">
      Following up on the recent assessment for <strong style="color:#F1F5F2;">${escapeHtml(data.organizationName)}</strong>.
      Let us know when your engineering team is ready to schedule verification retesting (included window: ${escapeHtml(data.retestWindow)}).
    </p>`
  );
  return { subject: `[0RootSec] Remediation Follow-Up — ${data.organizationName}`, html };
}

// 7. General business inquiry acknowledgement
export function newAssessmentNotificationTemplate(data: {
  referenceId: string;
  organizationName: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  assessmentType: string;
  numberOfAssets: string;
  applicationType: string;
  desiredTimeline: string;
  scopeDescription: string;
  additionalRequirements: string;
}) {
  const html = wrapLayout(
    "New Assessment Request",
    `<h2 style="margin:0 0 12px;font-size:18px;color:#B5FF45;">New Assessment Request [${escapeHtml(data.referenceId)}]</h2>
    <table style="width:100%;font-size:13px;border-collapse:collapse;margin-top:12px;">
      <tr><td style="padding:6px 0;color:#929C95;">Organization:</td><td style="color:#F1F5F2;">${escapeHtml(data.organizationName)}</td></tr>
      <tr><td style="padding:6px 0;color:#929C95;">Contact:</td><td style="color:#F1F5F2;">${escapeHtml(data.contactName)} (${escapeHtml(data.contactEmail)})</td></tr>
      <tr><td style="padding:6px 0;color:#929C95;">Phone:</td><td style="color:#F1F5F2;">${escapeHtml(data.contactPhone || "N/A")}</td></tr>
      <tr><td style="padding:6px 0;color:#929C95;">Assessment:</td><td style="color:#F1F5F2;">${escapeHtml(data.assessmentType)}</td></tr>
      <tr><td style="padding:6px 0;color:#929C95;">Assets / Stack:</td><td style="color:#F1F5F2;">${escapeHtml(data.numberOfAssets)} — ${escapeHtml(data.applicationType)}</td></tr>
      <tr><td style="padding:6px 0;color:#929C95;">Timeline:</td><td style="color:#F1F5F2;">${escapeHtml(data.desiredTimeline)}</td></tr>
    </table>
    <div style="margin-top:14px;padding:12px;background:#080B0A;border:1px solid #29332C;font-size:13px;color:#F1F5F2;white-space:pre-wrap;">${escapeHtml(data.scopeDescription)}${data.additionalRequirements ? `\n\nAdditional Requirements:\n${escapeHtml(data.additionalRequirements)}` : ""}</div>`
  );
  return {
    subject: `[0RootSec Assessment Request] ${data.organizationName} (${data.referenceId})`,
    html,
  };
}
export function generalBusinessInquiryTemplate(data: {
  fullName: string;
  referenceId: string;
}) {
  const html = wrapLayout(
    "Inquiry Received",
    `<h2 style="margin:0 0 12px;font-size:18px;color:#F1F5F2;">Thank You for Contacting 0RootSec</h2>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">Hello ${escapeHtml(data.fullName)},</p>
    <p style="font-size:14px;color:#929C95;line-height:1.6;">
      We have received your message (Reference: <strong style="color:#B5FF45;">${escapeHtml(data.referenceId)}</strong>).
      A member of our team will review your inquiry and respond via your preferred contact method.
    </p>`
  );
  return { subject: `[0RootSec] Inquiry Received (${data.referenceId})`, html };
}
