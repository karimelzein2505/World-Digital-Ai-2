import { Router, type IRouter, type Request, type Response } from "express";
import { ObjectId } from "mongodb";
import { getCollection } from "../lib/mongo.js";
import { verifyRecaptcha } from "../lib/recaptcha.js";
import { sendCareerApplicationEmails } from "../lib/email.js";
import { logger } from "../lib/logger.js";

const router: IRouter = Router();

interface CareerApplicationDoc {
  _id: ObjectId;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  linkedInUrl?: string;
  portfolioUrl?: string;
  experience: string;
  message: string;
  resumeUrl?: string;
  coverLetterUrl?: string;
  status: "received";
  createdAt: Date;
}

router.post("/v1/career/apply", async (req: Request, res: Response) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    position,
    linkedInUrl,
    portfolioUrl,
    experience,
    message,
    resumeUrl,
    coverLetterUrl,
    recaptchaToken,
  } = req.body ?? {};

  if (!firstName || !lastName || !email || !phone || !position || !experience || !message) {
    res.status(400).json({ message: "All required fields must be filled" });
    return;
  }

  if (recaptchaToken) {
    const valid = await verifyRecaptcha(recaptchaToken);
    if (!valid) {
      res.status(400).json({ message: "reCAPTCHA verification failed" });
      return;
    }
  }

  try {
    const col = getCollection<CareerApplicationDoc>("career_applications");
    const doc: CareerApplicationDoc = {
      _id: new ObjectId(),
      firstName,
      lastName,
      email: email.toLowerCase(),
      phone,
      position,
      linkedInUrl,
      portfolioUrl,
      experience,
      message,
      resumeUrl,
      coverLetterUrl,
      status: "received",
      createdAt: new Date(),
    };

    await col.insertOne(doc);

    const adminEmail = process.env["EMAIL_FROM"] || "hr@worlddigital.ai";
    await sendCareerApplicationEmails(email.toLowerCase(), `${firstName} ${lastName}`, adminEmail);

    logger.info({ applicationId: doc._id.toHexString(), email }, "Career application received");
    res.status(201).json({ message: "Application submitted successfully", id: doc._id.toHexString() });
  } catch (err) {
    logger.error({ err }, "Career application error");
    res.status(500).json({ message: "Failed to submit application. Please try again." });
  }
});

export default router;
