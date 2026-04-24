import sgMail from "@sendgrid/mail";
import { logger } from "./logger.js";

function init(): void {
  const key = process.env["SENDGRID_API_KEY"];
  if (key) sgMail.setApiKey(key);
}
init();

export interface EmailOptions {
  to: string;
  templateId: string;
  dynamicTemplateData?: Record<string, unknown>;
  subject?: string;
}

function getSender(): { email: string; name: string } {
  return {
    email: process.env["EMAIL_FROM"] || "noreply@worlddigital.ai",
    name: process.env["EMAIL_SENDER_NAME"] || "WorldDigital.ai",
  };
}

export async function sendTemplateEmail(opts: EmailOptions): Promise<boolean> {
  const apiKey = process.env["SENDGRID_API_KEY"];
  if (!apiKey) {
    logger.warn("SendGrid not configured — skipping email send");
    return false;
  }

  try {
    const from = getSender();
    await sgMail.send({
      to: opts.to,
      from: { email: from.email, name: from.name },
      templateId: opts.templateId,
      dynamicTemplateData: opts.dynamicTemplateData ?? {},
    });
    logger.info({ to: opts.to, templateId: opts.templateId }, "Email sent");
    return true;
  } catch (err: unknown) {
    logger.error({ to: opts.to, templateId: opts.templateId }, "SendGrid send failed");
    return false;
  }
}

export const templates = {
  signup: () => process.env["SENDGRID_TEMPLATE_SIGNUP_ID"] || "",
  forgotPassword: () => process.env["SENDGRID_TEMPLATE_FORGOT_PASS_ID"] || "",
  subscriptionCreated: () => process.env["SENDGRID_TEMPLATE_CREATE_ID"] || "",
  subscriptionPaused: () => process.env["SENDGRID_TEMPLATE_PAUSE_ID"] || "",
  subscriptionResumed: () => process.env["SENDGRID_TEMPLATE_RESUME_ID"] || "",
  subscriptionWillEnd: () => process.env["SENDGRID_TEMPLATE_WILLEND_ID"] || "",
  stripeInvoice: () => process.env["SENDGRID_TEMPLATE_STRIPE_INVOICE_ID"] || "",
  careerReceived: () => process.env["SENDGRID_TEMPLATE_CAREER_APPLICATION_ID"] || "",
  careerConfirmation: () => process.env["SENDGRID_TEMPLATE_CAREER_CONFIRMATION_ID"] || "",
};

export async function sendWelcomeEmail(email: string, name: string): Promise<void> {
  const tid = templates.signup();
  if (!tid) return;
  await sendTemplateEmail({ to: email, templateId: tid, dynamicTemplateData: { name } });
}

export async function sendForgotPasswordEmail(email: string, resetUrl: string): Promise<void> {
  const tid = templates.forgotPassword();
  if (!tid) return;
  await sendTemplateEmail({ to: email, templateId: tid, dynamicTemplateData: { resetUrl } });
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

export async function sendCareerApplicationEmails(
  applicantEmail: string,
  applicantName: string,
  adminEmail: string
): Promise<void> {
  const tidReceived = templates.careerReceived();
  const tidConfirm = templates.careerConfirmation();

  await Promise.allSettled([
    tidReceived
      ? sendTemplateEmail({
          to: adminEmail,
          templateId: tidReceived,
          dynamicTemplateData: { applicantName, applicantEmail },
        })
      : Promise.resolve(),
    tidConfirm
      ? sendTemplateEmail({
          to: applicantEmail,
          templateId: tidConfirm,
          dynamicTemplateData: { name: applicantName },
        })
      : Promise.resolve(),
  ]);
}
