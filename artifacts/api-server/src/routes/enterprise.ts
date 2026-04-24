import { Router } from "express";
import type { Request, Response } from "express";

const router = Router();

router.post("/api/v1/enterprise/contact", async (req: Request, res: Response) => {
  try {
    const { company, name, email, phone, budget, platforms, message } = req.body;

    if (!email || !name) {
      return res.status(400).json({ error: "Name and email are required." });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid email address." });
    }

    const leadData = {
      company: company || "",
      name,
      email,
      phone: phone || "",
      budget: budget || "",
      platforms: platforms || "",
      message: message || "",
      submittedAt: new Date().toISOString(),
    };

    console.log("[Enterprise Lead]", JSON.stringify(leadData, null, 2));

    if (process.env.SENDGRID_API_KEY && process.env.FROM_EMAIL) {
      try {
        const sgMail = await import("@sendgrid/mail");
        sgMail.default.setApiKey(process.env.SENDGRID_API_KEY);
        await sgMail.default.send({
          to: process.env.ENTERPRISE_CONTACT_EMAIL || process.env.FROM_EMAIL,
          from: process.env.FROM_EMAIL,
          subject: `[Enterprise Lead] ${company || name} — ${budget || "Budget TBD"}`,
          text: [
            `Company: ${company}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone}`,
            `Monthly Budget: ${budget}`,
            `Platforms: ${platforms}`,
            `Message: ${message}`,
            `Submitted: ${leadData.submittedAt}`,
          ].join("\n"),
          html: `
            <h2>New Enterprise Lead</h2>
            <table style="border-collapse:collapse;width:100%">
              <tr><td style="padding:8px;font-weight:bold">Company</td><td style="padding:8px">${company || "—"}</td></tr>
              <tr><td style="padding:8px;font-weight:bold">Name</td><td style="padding:8px">${name}</td></tr>
              <tr><td style="padding:8px;font-weight:bold">Email</td><td style="padding:8px">${email}</td></tr>
              <tr><td style="padding:8px;font-weight:bold">Phone</td><td style="padding:8px">${phone || "—"}</td></tr>
              <tr><td style="padding:8px;font-weight:bold">Monthly Budget</td><td style="padding:8px">${budget || "—"}</td></tr>
              <tr><td style="padding:8px;font-weight:bold">Platforms</td><td style="padding:8px">${platforms || "—"}</td></tr>
              <tr><td style="padding:8px;font-weight:bold">Message</td><td style="padding:8px">${message || "—"}</td></tr>
            </table>
          `,
        });
        console.log("[Enterprise Lead] Email notification sent.");
      } catch (emailErr) {
        console.error("[Enterprise Lead] Failed to send email notification:", emailErr);
      }
    }

    return res.status(200).json({ ok: true, message: "Lead received. We will be in touch within 24 hours." });
  } catch (err) {
    console.error("[Enterprise Lead] Error:", err);
    return res.status(500).json({ error: "Internal server error. Please try again." });
  }
});

export default router;
