import sgMail from "@sendgrid/mail";
import { logger } from "./logger.js";

// ── Multi-key candidate resolution ────────────────────────────────────────────
// Tries SENDGRID_API_KEY, then SENDGRID_KEY, then SENDGRID_API_TOKEN.
// Never hardcodes a single key name so the system works regardless of which
// secret the user has set.

const SENDGRID_CANDIDATES = ["SENDGRID_API_KEY", "SENDGRID_KEY", "SENDGRID_API_TOKEN"] as const;

function getActiveKey(): string | null {
  for (const name of SENDGRID_CANDIDATES) {
    const v = process.env[name];
    if (v) return v;
  }
  return null;
}

function getActiveKeyName(): string | null {
  for (const name of SENDGRID_CANDIDATES) {
    if (process.env[name]) return name;
  }
  return null;
}

function getSender(): { email: string; name: string } {
  return {
    email:
      process.env["SENDGRID_FROM_EMAIL"] ||
      process.env["EMAIL_FROM"] ||
      "noreply@worlddigital.ai",
    name: process.env["EMAIL_SENDER_NAME"] || "WorldDigital.ai",
  };
}

export interface EmailOptions {
  to: string;
  templateId: string;
  dynamicTemplateData?: Record<string, unknown>;
  subject?: string;
}

export async function sendTemplateEmail(opts: EmailOptions): Promise<boolean> {
  const key = getActiveKey();
  if (!key) {
    logger.warn(
      { candidates: SENDGRID_CANDIDATES.join(", ") },
      "SendGrid not configured — skipping email send"
    );
    return false;
  }

  // Configure SDK with the resolved key each time (cheap call, avoids stale state)
  sgMail.setApiKey(key);

  try {
    const from = getSender();
    await sgMail.send({
      to: opts.to,
      from: { email: from.email, name: from.name },
      templateId: opts.templateId,
      dynamicTemplateData: opts.dynamicTemplateData ?? {},
    });
    logger.info(
      { to: opts.to, templateId: opts.templateId, keyName: getActiveKeyName() },
      "Email sent"
    );
    return true;
  } catch (err: unknown) {
    logger.error(
      { to: opts.to, templateId: opts.templateId, keyName: getActiveKeyName(), err },
      "SendGrid send failed"
    );
    return false;
  }
}

export const templates = {
  signup:               () => process.env["SENDGRID_TEMPLATE_SIGNUP_ID"] || "",
  forgotPassword:       () => process.env["SENDGRID_TEMPLATE_FORGOT_PASS_ID"] || "",
  subscriptionCreated:  () => process.env["SENDGRID_TEMPLATE_CREATE_ID"] || "",
  subscriptionPaused:   () => process.env["SENDGRID_TEMPLATE_PAUSE_ID"] || "",
  subscriptionResumed:  () => process.env["SENDGRID_TEMPLATE_RESUME_ID"] || "",
  subscriptionWillEnd:  () => process.env["SENDGRID_TEMPLATE_WILLEND_ID"] || "",
  stripeInvoice:        () => process.env["SENDGRID_TEMPLATE_STRIPE_INVOICE_ID"] || "",
  careerReceived:       () => process.env["SENDGRID_TEMPLATE_CAREER_APPLICATION_ID"] || "",
  careerConfirmation:   () => process.env["SENDGRID_TEMPLATE_CAREER_CONFIRMATION_ID"] || "",
};

export async function sendWelcomeEmail(email: string, name: string): Promise<void> {
  const tid = templates.signup();
  if (!tid) return;
  await sendTemplateEmail({ to: email, templateId: tid, dynamicTemplateData: { name } });
}

export async function sendForgotPasswordEmail(email: string, resetUrl: string): Promise<void> {
  const key = getActiveKey();
  if (!key) {
    logger.warn("SendGrid not configured — skipping forgot-password email");
    return;
  }

  sgMail.setApiKey(key);
  const from = getSender();

  const htmlBody = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:40px 16px">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:560px;width:100%">
        <tr><td style="background:linear-gradient(to right,#4285C7,#C13A2A);height:4px"></td></tr>
        <tr><td style="padding:40px 40px 32px;text-align:center">
          <div style="display:inline-block;background:#f9fafb;border-radius:12px;padding:12px;margin-bottom:20px">
            <span style="font-size:24px;font-weight:900;color:#111827">W</span><span style="font-size:24px;font-weight:900;color:#C13A2A">A</span>
          </div>
          <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Reset your password</h1>
          <p style="margin:0;font-size:15px;color:#6B7280">We received a request to reset the password for your WorldDigital.ai account.</p>
        </td></tr>
        <tr><td style="padding:0 40px 32px;text-align:center">
          <p style="font-size:14px;color:#374151;margin:0 0 24px">Click the button below to set a new password. This link expires in <strong>1 hour</strong>.</p>
          <a href="${resetUrl}" style="display:inline-block;background:linear-gradient(to right,#4285C7,#C13A2A);color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:14px 32px;border-radius:12px">Reset My Password</a>
          <p style="margin:24px 0 0;font-size:12px;color:#9CA3AF">Or copy and paste this link into your browser:</p>
          <p style="margin:6px 0 0;font-size:11px;color:#6B7280;word-break:break-all">${resetUrl}</p>
        </td></tr>
        <tr><td style="padding:24px 40px;border-top:1px solid #F3F4F6;text-align:center">
          <p style="margin:0;font-size:12px;color:#9CA3AF">If you didn't request this, you can safely ignore this email — your password won't change.</p>
          <p style="margin:8px 0 0;font-size:12px;color:#9CA3AF">© ${new Date().getFullYear()} WorldDigital.ai</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const textBody = `Reset your WorldDigital.ai password\n\nClick the link below to set a new password (expires in 1 hour):\n\n${resetUrl}\n\nIf you didn't request this, ignore this email.`;

  try {
    await sgMail.send({
      to: email,
      from: { email: from.email, name: from.name },
      subject: "Reset your WorldDigital.ai password",
      html: htmlBody,
      text: textBody,
    });
    logger.info({ to: email, keyName: getActiveKeyName() }, "Forgot-password email sent");
  } catch (err: unknown) {
    logger.error({ err, to: email, keyName: getActiveKeyName() }, "SendGrid forgot-password send failed");
  }
}

export async function sendSubscriptionCreatedEmail(email: string, plan: string): Promise<void> {
  const tid = templates.subscriptionCreated();
  if (!tid) return;
  await sendTemplateEmail({ to: email, templateId: tid, dynamicTemplateData: { plan } });
}

export async function sendSubscriptionPausedEmail(email: string): Promise<void> {
  const tid = templates.subscriptionPaused();
  if (!tid) return;
  await sendTemplateEmail({ to: email, templateId: tid, dynamicTemplateData: {} });
}

export async function sendSubscriptionResumedEmail(email: string): Promise<void> {
  const tid = templates.subscriptionResumed();
  if (!tid) return;
  await sendTemplateEmail({ to: email, templateId: tid, dynamicTemplateData: {} });
}

export async function sendSubscriptionWillEndEmail(email: string, endDate: string): Promise<void> {
  const tid = templates.subscriptionWillEnd();
  if (!tid) return;
  await sendTemplateEmail({ to: email, templateId: tid, dynamicTemplateData: { endDate } });
}

export interface CareerEmailData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  position: string;
  experience: string;
  message: string;
  linkedInUrl?: string;
  portfolioUrl?: string;
  resumeUrl?: string;
  coverLetterUrl?: string;
  submittedAt: Date;
}

export interface CareerEmailResult {
  sent: boolean;
  error?: string;
}

const ADMIN_CAREER_EMAIL = "support@worlddigital.ai";

export async function sendCareerNotificationEmail(data: CareerEmailData): Promise<CareerEmailResult> {
  const key = getActiveKey();
  if (!key) {
    const error = "No SendGrid API key configured (checked SENDGRID_API_KEY, SENDGRID_KEY, SENDGRID_API_TOKEN)";
    logger.warn({ candidates: SENDGRID_CANDIDATES.join(", ") }, "Career email skipped — SendGrid not configured");
    return { sent: false, error };
  }

  sgMail.setApiKey(key);
  const from = getSender();
  const fullName = `${data.firstName} ${data.lastName}`;
  const submittedStr = data.submittedAt.toUTCString();

  const optionalRow = (label: string, value?: string) =>
    value ? `<tr><td style="padding:6px 0;color:#6B7280;font-size:13px;width:140px;vertical-align:top">${label}</td><td style="padding:6px 0;color:#111827;font-size:13px">${value}</td></tr>` : "";

  const htmlBody = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:40px 16px">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:600px;width:100%">
        <tr><td style="background:linear-gradient(to right,#4285C7,#C13A2A);height:4px"></td></tr>
        <tr><td style="padding:32px 40px 24px">
          <div style="display:inline-block;background:#f9fafb;border-radius:10px;padding:10px 14px;margin-bottom:16px">
            <span style="font-size:20px;font-weight:900;color:#111827">W</span><span style="font-size:20px;font-weight:900;color:#C13A2A">D</span><span style="font-size:14px;font-weight:600;color:#6B7280;margin-left:4px">WorldDigital.ai</span>
          </div>
          <h1 style="margin:0 0 6px;font-size:20px;font-weight:800;color:#111827">New Career Application</h1>
          <p style="margin:0;font-size:14px;color:#6B7280">Submitted ${submittedStr}</p>
        </td></tr>
        <tr><td style="padding:0 40px 32px">
          <div style="background:#F8FAFC;border-radius:12px;padding:24px;border:1px solid #E2E8F0">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr><td style="padding:6px 0;color:#6B7280;font-size:13px;width:140px;vertical-align:top">Full Name</td><td style="padding:6px 0;color:#111827;font-size:13px;font-weight:600">${fullName}</td></tr>
              <tr><td style="padding:6px 0;color:#6B7280;font-size:13px;width:140px;vertical-align:top">Email</td><td style="padding:6px 0;font-size:13px"><a href="mailto:${data.email}" style="color:#4285C7">${data.email}</a></td></tr>
              ${optionalRow("Phone", data.phone)}
              <tr><td style="padding:6px 0;color:#6B7280;font-size:13px;width:140px;vertical-align:top">Position</td><td style="padding:6px 0;color:#111827;font-size:13px;font-weight:600">${data.position}</td></tr>
              <tr><td style="padding:6px 0;color:#6B7280;font-size:13px;width:140px;vertical-align:top">Experience</td><td style="padding:6px 0;color:#111827;font-size:13px">${data.experience}</td></tr>
              ${optionalRow("LinkedIn", data.linkedInUrl ? `<a href="${data.linkedInUrl}" style="color:#4285C7">${data.linkedInUrl}</a>` : undefined)}
              ${optionalRow("Portfolio", data.portfolioUrl ? `<a href="${data.portfolioUrl}" style="color:#4285C7">${data.portfolioUrl}</a>` : undefined)}
              ${optionalRow("Resume", data.resumeUrl ? `<a href="${data.resumeUrl}" style="color:#4285C7">Download Resume</a>` : undefined)}
              ${optionalRow("Cover Letter", data.coverLetterUrl ? `<a href="${data.coverLetterUrl}" style="color:#4285C7">Download Cover Letter</a>` : undefined)}
            </table>
          </div>
          <div style="margin-top:20px">
            <p style="margin:0 0 8px;font-size:13px;font-weight:600;color:#374151">Why they want to join:</p>
            <div style="background:#F8FAFC;border-radius:10px;padding:16px;border-left:3px solid #4285C7;border:1px solid #E2E8F0">
              <p style="margin:0;font-size:13px;color:#374151;line-height:1.6;white-space:pre-wrap">${data.message}</p>
            </div>
          </div>
        </td></tr>
        <tr><td style="padding:20px 40px;border-top:1px solid #F3F4F6;text-align:center">
          <p style="margin:0;font-size:11px;color:#9CA3AF">Sent via WorldDigital.ai Career System · ${submittedStr}</p>
          <p style="margin:6px 0 0;font-size:11px;color:#9CA3AF">© ${new Date().getFullYear()} WorldDigital.ai</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const textBody = [
    `New Career Application — WorldDigital.ai`,
    `Submitted: ${submittedStr}`,
    ``,
    `Name: ${fullName}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : "",
    `Position: ${data.position}`,
    `Experience: ${data.experience}`,
    data.linkedInUrl ? `LinkedIn: ${data.linkedInUrl}` : "",
    data.portfolioUrl ? `Portfolio: ${data.portfolioUrl}` : "",
    data.resumeUrl ? `Resume: ${data.resumeUrl}` : "",
    data.coverLetterUrl ? `Cover Letter: ${data.coverLetterUrl}` : "",
    ``,
    `Message:`,
    data.message,
  ].filter(Boolean).join("\n");

  try {
    await sgMail.send({
      to: ADMIN_CAREER_EMAIL,
      from: { email: from.email, name: from.name },
      subject: "New Career Application - WorldDigital.ai",
      html: htmlBody,
      text: textBody,
      replyTo: { email: data.email, name: fullName },
    });
    logger.info(
      { to: ADMIN_CAREER_EMAIL, applicant: data.email, position: data.position, keyName: getActiveKeyName() },
      "Career notification email sent"
    );
    return { sent: true };
  } catch (err: unknown) {
    const raw = err instanceof Error ? err.message : String(err);
    const safeError = raw.replace(/SG\.[A-Za-z0-9._-]+/g, "SG.[REDACTED]");
    logger.error(
      { to: ADMIN_CAREER_EMAIL, applicant: data.email, keyName: getActiveKeyName(), err },
      "Career notification email failed"
    );
    return { sent: false, error: safeError };
  }
}

export async function sendCareerApplicationEmails(
  applicantEmail: string,
  applicantName: string,
  adminEmail: string
): Promise<void> {
  const tidReceived = templates.careerReceived();
  const tidConfirm = templates.careerConfirmation();

  await Promise.allSettled([
    tidReceived
      ? sendTemplateEmail({ to: adminEmail, templateId: tidReceived, dynamicTemplateData: { applicantName, applicantEmail } })
      : Promise.resolve(),
    tidConfirm
      ? sendTemplateEmail({ to: applicantEmail, templateId: tidConfirm, dynamicTemplateData: { name: applicantName } })
      : Promise.resolve(),
  ]);
}
