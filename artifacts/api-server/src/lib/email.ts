import { Resend } from "resend";
import { logger } from "./logger.js";

const FROM_EMAIL = "support@worlddigital.ai";
const FROM_NAME  = "WorldDigital.ai";
const FROM       = `${FROM_NAME} <${FROM_EMAIL}>`;

function getResend(): Resend | null {
  const key = process.env["RESEND_API_KEY"];
  if (!key) return null;
  return new Resend(key);
}

function isConfigured(): boolean {
  return !!process.env["RESEND_API_KEY"];
}

// ── Shared HTML helpers ────────────────────────────────────────────────────────

function emailWrapper(body: string): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:40px 16px">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:560px;width:100%">
        <tr><td style="background:linear-gradient(to right,#4285C7,#C13A2A);height:4px"></td></tr>
        ${body}
        <tr><td style="padding:24px 40px;border-top:1px solid #F3F4F6;text-align:center">
          <p style="margin:0;font-size:12px;color:#9CA3AF">© ${new Date().getFullYear()} WorldDigital.ai</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function logo(): string {
  return `<div style="display:inline-block;background:#f9fafb;border-radius:12px;padding:12px;margin-bottom:20px">
    <span style="font-size:24px;font-weight:900;color:#111827">W</span><span style="font-size:24px;font-weight:900;color:#C13A2A">D</span>
  </div>`;
}

// ── Kept for backward compat — no-op with Resend (template IDs are SendGrid-specific) ──

export interface EmailOptions {
  to: string;
  templateId: string;
  dynamicTemplateData?: Record<string, unknown>;
  subject?: string;
}

export async function sendTemplateEmail(_opts: EmailOptions): Promise<boolean> {
  return false;
}

export const templates = {
  signup:               () => "",
  forgotPassword:       () => "",
  subscriptionCreated:  () => "",
  subscriptionPaused:   () => "",
  subscriptionResumed:  () => "",
  subscriptionWillEnd:  () => "",
  stripeInvoice:        () => "",
  careerReceived:       () => "",
  careerConfirmation:   () => "",
};

// ── sendWelcomeEmail ──────────────────────────────────────────────────────────

export async function sendWelcomeEmail(email: string, name: string): Promise<void> {
  const resend = getResend();
  if (!resend) {
    logger.warn("Resend not configured — skipping welcome email");
    return;
  }

  const html = emailWrapper(`
    <tr><td style="padding:40px 40px 32px;text-align:center">
      ${logo()}
      <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Welcome to WorldDigital.ai!</h1>
      <p style="margin:0;font-size:15px;color:#6B7280">Hi ${name}, your account is ready. Start automating your social media today.</p>
    </td></tr>
    <tr><td style="padding:0 40px 32px;text-align:center">
      <a href="https://worlddigital.ai/dashboard" style="display:inline-block;background:linear-gradient(to right,#4285C7,#C13A2A);color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:14px 32px;border-radius:12px">Go to Dashboard</a>
    </td></tr>`);

  try {
    await resend.emails.send({
      from: FROM,
      to: [email],
      subject: "Welcome to WorldDigital.ai",
      html,
    });
    logger.info({ to: email }, "Welcome email sent");
  } catch (err) {
    logger.error({ err, to: email }, "Resend welcome email failed");
  }
}

// ── sendForgotPasswordEmail ───────────────────────────────────────────────────

export async function sendForgotPasswordEmail(email: string, resetUrl: string): Promise<void> {
  const resend = getResend();
  if (!resend) {
    logger.warn("Resend not configured — skipping forgot-password email");
    return;
  }

  const html = emailWrapper(`
    <tr><td style="padding:40px 40px 32px;text-align:center">
      ${logo()}
      <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Reset your password</h1>
      <p style="margin:0;font-size:15px;color:#6B7280">We received a request to reset the password for your WorldDigital.ai account.</p>
    </td></tr>
    <tr><td style="padding:0 40px 32px;text-align:center">
      <p style="font-size:14px;color:#374151;margin:0 0 24px">Click the button below to set a new password. This link expires in <strong>1 hour</strong>.</p>
      <a href="${resetUrl}" style="display:inline-block;background:linear-gradient(to right,#4285C7,#C13A2A);color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:14px 32px;border-radius:12px">Reset My Password</a>
      <p style="margin:24px 0 0;font-size:12px;color:#9CA3AF">Or copy and paste this link into your browser:</p>
      <p style="margin:6px 0 0;font-size:11px;color:#6B7280;word-break:break-all">${resetUrl}</p>
    </td></tr>
    <tr><td style="padding:0 40px 12px;text-align:center">
      <p style="margin:0;font-size:12px;color:#9CA3AF">If you didn't request this, you can safely ignore this email — your password won't change.</p>
    </td></tr>`);

  const text = `Reset your WorldDigital.ai password\n\nClick the link below (expires in 1 hour):\n\n${resetUrl}\n\nIf you didn't request this, ignore this email.`;

  try {
    await resend.emails.send({
      from: FROM,
      to: [email],
      subject: "Reset your WorldDigital.ai password",
      html,
      text,
    });
    logger.info({ to: email }, "Forgot-password email sent");
  } catch (err) {
    logger.error({ err, to: email }, "Resend forgot-password email failed");
  }
}

// ── Subscription emails ───────────────────────────────────────────────────────

export async function sendSubscriptionCreatedEmail(email: string, plan: string): Promise<void> {
  const resend = getResend();
  if (!resend) return;

  const html = emailWrapper(`
    <tr><td style="padding:40px 40px 32px;text-align:center">
      ${logo()}
      <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Subscription activated!</h1>
      <p style="margin:0;font-size:15px;color:#6B7280">Your <strong>${plan}</strong> plan is now active. You have full access to all features.</p>
    </td></tr>
    <tr><td style="padding:0 40px 32px;text-align:center">
      <a href="https://worlddigital.ai/dashboard" style="display:inline-block;background:linear-gradient(to right,#4285C7,#C13A2A);color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:14px 32px;border-radius:12px">Go to Dashboard</a>
    </td></tr>`);

  try {
    await resend.emails.send({ from: FROM, to: [email], subject: `Your ${plan} subscription is active — WorldDigital.ai`, html });
    logger.info({ to: email, plan }, "Subscription created email sent");
  } catch (err) {
    logger.error({ err, to: email }, "Resend subscription created email failed");
  }
}

export async function sendSubscriptionPausedEmail(email: string): Promise<void> {
  const resend = getResend();
  if (!resend) return;

  const html = emailWrapper(`
    <tr><td style="padding:40px 40px 32px;text-align:center">
      ${logo()}
      <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Subscription paused</h1>
      <p style="margin:0;font-size:15px;color:#6B7280">Your WorldDigital.ai subscription has been paused. Resume anytime from your billing settings.</p>
    </td></tr>
    <tr><td style="padding:0 40px 32px;text-align:center">
      <a href="https://worlddigital.ai/dashboard/billing" style="display:inline-block;background:linear-gradient(to right,#4285C7,#C13A2A);color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:14px 32px;border-radius:12px">Manage Billing</a>
    </td></tr>`);

  try {
    await resend.emails.send({ from: FROM, to: [email], subject: "Your WorldDigital.ai subscription is paused", html });
    logger.info({ to: email }, "Subscription paused email sent");
  } catch (err) {
    logger.error({ err, to: email }, "Resend subscription paused email failed");
  }
}

export async function sendSubscriptionResumedEmail(email: string): Promise<void> {
  const resend = getResend();
  if (!resend) return;

  const html = emailWrapper(`
    <tr><td style="padding:40px 40px 32px;text-align:center">
      ${logo()}
      <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Subscription resumed!</h1>
      <p style="margin:0;font-size:15px;color:#6B7280">Your WorldDigital.ai subscription is active again. Welcome back!</p>
    </td></tr>
    <tr><td style="padding:0 40px 32px;text-align:center">
      <a href="https://worlddigital.ai/dashboard" style="display:inline-block;background:linear-gradient(to right,#4285C7,#C13A2A);color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:14px 32px;border-radius:12px">Go to Dashboard</a>
    </td></tr>`);

  try {
    await resend.emails.send({ from: FROM, to: [email], subject: "Your WorldDigital.ai subscription is back on", html });
    logger.info({ to: email }, "Subscription resumed email sent");
  } catch (err) {
    logger.error({ err, to: email }, "Resend subscription resumed email failed");
  }
}

export async function sendSubscriptionWillEndEmail(email: string, endDate: string): Promise<void> {
  const resend = getResend();
  if (!resend) return;

  const html = emailWrapper(`
    <tr><td style="padding:40px 40px 32px;text-align:center">
      ${logo()}
      <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Subscription ending soon</h1>
      <p style="margin:0;font-size:15px;color:#6B7280">Your WorldDigital.ai subscription will end on <strong>${endDate}</strong>. Renew to keep access.</p>
    </td></tr>
    <tr><td style="padding:0 40px 32px;text-align:center">
      <a href="https://worlddigital.ai/dashboard/billing" style="display:inline-block;background:linear-gradient(to right,#4285C7,#C13A2A);color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:14px 32px;border-radius:12px">Renew Subscription</a>
    </td></tr>`);

  try {
    await resend.emails.send({ from: FROM, to: [email], subject: "Your WorldDigital.ai subscription is ending soon", html });
    logger.info({ to: email, endDate }, "Subscription will-end email sent");
  } catch (err) {
    logger.error({ err, to: email }, "Resend subscription will-end email failed");
  }
}

// ── sendCareerNotificationEmail ───────────────────────────────────────────────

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
  const resend = getResend();
  if (!resend) {
    const error = "Resend not configured — RESEND_API_KEY is missing";
    logger.warn("Career email skipped — Resend not configured");
    return { sent: false, error };
  }

  const fullName     = `${data.firstName} ${data.lastName}`;
  const submittedStr = data.submittedAt.toUTCString();

  const optRow = (label: string, value?: string) =>
    value
      ? `<tr><td style="padding:6px 0;color:#6B7280;font-size:13px;width:140px;vertical-align:top">${label}</td><td style="padding:6px 0;color:#111827;font-size:13px">${value}</td></tr>`
      : "";

  const html = `<!DOCTYPE html>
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
              ${optRow("Phone", data.phone)}
              <tr><td style="padding:6px 0;color:#6B7280;font-size:13px;width:140px;vertical-align:top">Position</td><td style="padding:6px 0;color:#111827;font-size:13px;font-weight:600">${data.position}</td></tr>
              <tr><td style="padding:6px 0;color:#6B7280;font-size:13px;width:140px;vertical-align:top">Experience</td><td style="padding:6px 0;color:#111827;font-size:13px">${data.experience}</td></tr>
              ${optRow("LinkedIn", data.linkedInUrl ? `<a href="${data.linkedInUrl}" style="color:#4285C7">${data.linkedInUrl}</a>` : undefined)}
              ${optRow("Portfolio", data.portfolioUrl ? `<a href="${data.portfolioUrl}" style="color:#4285C7">${data.portfolioUrl}</a>` : undefined)}
              ${optRow("Resume", data.resumeUrl ? `<a href="${data.resumeUrl}" style="color:#4285C7">Download Resume</a>` : undefined)}
              ${optRow("Cover Letter", data.coverLetterUrl ? `<a href="${data.coverLetterUrl}" style="color:#4285C7">Download Cover Letter</a>` : undefined)}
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

  const text = [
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
    await resend.emails.send({
      from: FROM,
      to: [ADMIN_CAREER_EMAIL],
      replyTo: `${fullName} <${data.email}>`,
      subject: `New Career Application — ${data.position} — WorldDigital.ai`,
      html,
      text,
    });
    logger.info({ to: ADMIN_CAREER_EMAIL, applicant: data.email, position: data.position }, "Career notification email sent");
    return { sent: true };
  } catch (err: unknown) {
    const raw = err instanceof Error ? err.message : String(err);
    logger.error({ to: ADMIN_CAREER_EMAIL, applicant: data.email, err }, "Career notification email failed");
    return { sent: false, error: raw };
  }
}

export async function sendCareerApplicationEmails(
  applicantEmail: string,
  applicantName: string,
  _adminEmail: string
): Promise<void> {
  const resend = getResend();
  if (!resend) return;

  const html = emailWrapper(`
    <tr><td style="padding:40px 40px 32px;text-align:center">
      ${logo()}
      <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Application received!</h1>
      <p style="margin:0;font-size:15px;color:#6B7280">Hi ${applicantName}, we've received your application and will be in touch soon.</p>
    </td></tr>
    <tr><td style="padding:0 40px 32px;text-align:center">
      <a href="https://worlddigital.ai/careers" style="display:inline-block;background:linear-gradient(to right,#4285C7,#C13A2A);color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:14px 32px;border-radius:12px">View Open Positions</a>
    </td></tr>`);

  try {
    await resend.emails.send({
      from: FROM,
      to: [applicantEmail],
      subject: "We received your application — WorldDigital.ai",
      html,
    });
    logger.info({ to: applicantEmail }, "Career confirmation email sent to applicant");
  } catch (err) {
    logger.error({ err, to: applicantEmail }, "Career confirmation email failed");
  }
}

// ── sendSubscriptionCancelledByAdminEmail ─────────────────────────────────────

export async function sendSubscriptionCancelledByAdminEmail(
  email: string,
  name: string,
  opts: { immediately: boolean; periodEnd?: string }
): Promise<void> {
  const resend = getResend();
  if (!resend) return;
  const firstName = (name || "").split(" ")[0] || "there";
  const timing = opts.immediately
    ? "Your subscription has been cancelled <strong>immediately</strong> and access has ended."
    : `Your subscription has been cancelled and will remain active until <strong>${opts.periodEnd || "the end of your billing period"}</strong>.`;

  const html = emailWrapper(`
    <tr><td style="padding:40px 40px 28px;text-align:center">
      ${logo()}
      <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Subscription Cancelled</h1>
      <p style="margin:0;font-size:15px;color:#6B7280">Hi ${firstName},</p>
    </td></tr>
    <tr><td style="padding:0 40px 32px">
      <p style="font-size:14px;color:#374151;line-height:1.6">${timing}</p>
      <p style="font-size:14px;color:#374151;line-height:1.6">If you believe this was done in error or have any questions, please reply to this email and our team will assist you right away.</p>
      <p style="font-size:14px;color:#374151;line-height:1.6">You can re-subscribe at any time from our website.</p>
      <div style="text-align:center;margin-top:24px">
        <a href="https://worlddigital.ai/subscribe" style="display:inline-block;background:linear-gradient(to right,#4285C7,#C13A2A);color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;padding:12px 28px;border-radius:10px">Re-subscribe</a>
      </div>
    </td></tr>`);

  try {
    await resend.emails.send({ from: FROM, to: [email], subject: "Your WorldDigital.ai subscription has been cancelled", html });
    logger.info({ to: email, immediately: opts.immediately }, "Admin cancellation email sent");
  } catch (err) {
    logger.error({ err, to: email }, "Admin cancellation email failed");
  }
}

// ── sendAccountDeletedByAdminEmail ────────────────────────────────────────────

export async function sendAccountDeletedByAdminEmail(email: string, name: string): Promise<void> {
  const resend = getResend();
  if (!resend) return;
  const firstName = (name || "").split(" ")[0] || "there";

  const html = emailWrapper(`
    <tr><td style="padding:40px 40px 28px;text-align:center">
      ${logo()}
      <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Account Removed</h1>
      <p style="margin:0;font-size:15px;color:#6B7280">Hi ${firstName},</p>
    </td></tr>
    <tr><td style="padding:0 40px 32px">
      <p style="font-size:14px;color:#374151;line-height:1.6">Your WorldDigital.ai account and all associated data have been permanently removed from our system.</p>
      <p style="font-size:14px;color:#374151;line-height:1.6">Any active subscription has been cancelled and you will not be charged again. If a refund is applicable, it will appear on your statement within 5–10 business days.</p>
      <p style="font-size:14px;color:#374151;line-height:1.6">If you believe this was done in error, please contact us at <a href="mailto:support@worlddigital.ai" style="color:#4285C7">support@worlddigital.ai</a>.</p>
    </td></tr>`);

  try {
    await resend.emails.send({ from: FROM, to: [email], subject: "Your WorldDigital.ai account has been removed", html });
    logger.info({ to: email }, "Account deletion email sent");
  } catch (err) {
    logger.error({ err, to: email }, "Account deletion email failed");
  }
}

// ── sendSubscriptionPausedByAdminEmail ────────────────────────────────────────

export async function sendSubscriptionPausedByAdminEmail(email: string, name: string): Promise<void> {
  const resend = getResend();
  if (!resend) return;
  const firstName = (name || "").split(" ")[0] || "there";

  const html = emailWrapper(`
    <tr><td style="padding:40px 40px 28px;text-align:center">
      ${logo()}
      <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Subscription Paused</h1>
      <p style="margin:0;font-size:15px;color:#6B7280">Hi ${firstName},</p>
    </td></tr>
    <tr><td style="padding:0 40px 32px">
      <p style="font-size:14px;color:#374151;line-height:1.6">Your WorldDigital.ai subscription has been temporarily paused. You won't be charged during this time.</p>
      <p style="font-size:14px;color:#374151;line-height:1.6">If you have questions or would like to resume your account, please contact us at <a href="mailto:support@worlddigital.ai" style="color:#4285C7">support@worlddigital.ai</a>.</p>
    </td></tr>`);

  try {
    await resend.emails.send({ from: FROM, to: [email], subject: "Your WorldDigital.ai subscription has been paused", html });
    logger.info({ to: email }, "Admin subscription pause email sent");
  } catch (err) {
    logger.error({ err, to: email }, "Admin subscription pause email failed");
  }
}

export { isConfigured };
