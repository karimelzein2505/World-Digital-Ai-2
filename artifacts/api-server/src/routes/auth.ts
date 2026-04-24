import { Router, type IRouter, type Request, type Response } from "express";
import bcrypt from "bcryptjs";
import { ObjectId } from "mongodb";
import { getCollection } from "../lib/mongo.js";
import { signToken, verifyToken, extractTokenFromHeader } from "../lib/jwt.js";
import { verifyRecaptcha } from "../lib/recaptcha.js";
import { sendWelcomeEmail } from "../lib/email.js";
import { logger } from "../lib/logger.js";
import type { AuthRequest } from "../middlewares/auth.js";

const router: IRouter = Router();

interface UserDoc {
  _id: ObjectId;
  email: string;
  passwordHash: string;
  name: string;
  role: "user" | "admin";
  subscriptionStatus: "none" | "active" | "paused" | "cancelled";
  stripeCustomerId?: string;
  createdAt: Date;
}

router.get("/v1/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "worlddigitalai-api",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

router.post("/v1/auth/signup", async (req: Request, res: Response) => {
  const { email, password, name, recaptchaToken } = req.body ?? {};

  if (!email || !password || !name) {
    res.status(400).json({ message: "email, password, and name are required" });
    return;
  }

  if (password.length < 8) {
    res.status(400).json({ message: "Password must be at least 8 characters" });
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
    const users = getCollection<UserDoc>("users");
    const existing = await users.findOne({ email: email.toLowerCase() });
    if (existing) {
      res.status(409).json({ message: "An account with this email already exists" });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const now = new Date();
    const result = await users.insertOne({
      _id: new ObjectId(),
      email: email.toLowerCase(),
      passwordHash,
      name,
      role: "user",
      subscriptionStatus: "none",
      createdAt: now,
    });

    const userId = result.insertedId.toHexString();
    const token = signToken({ userId, email: email.toLowerCase(), role: "user" });

    sendWelcomeEmail(email.toLowerCase(), name).catch(() => {});

    logger.info({ userId }, "User signed up");
    res.status(201).json({
      token,
      user: { id: userId, email: email.toLowerCase(), name, role: "user", subscriptionStatus: "none" },
    });
  } catch (err) {
    logger.error({ err }, "Signup error");
    res.status(500).json({ message: "Signup failed. Please try again." });
  }
});

router.post("/v1/auth/login", async (req: Request, res: Response) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    res.status(400).json({ message: "email and password are required" });
    return;
  }

  try {
    const users = getCollection<UserDoc>("users");
    const user = await users.findOne({ email: email.toLowerCase() });
    if (!user) {
      res.status(401).json({ message: "Invalid email or password" });
      return;
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      res.status(401).json({ message: "Invalid email or password" });
      return;
    }

    const token = signToken({ userId: user._id.toHexString(), email: user.email, role: user.role });
    logger.info({ userId: user._id.toHexString() }, "User logged in");
    res.json({
      token,
      user: {
        id: user._id.toHexString(),
        email: user.email,
        name: user.name,
        role: user.role,
        subscriptionStatus: user.subscriptionStatus,
      },
    });
  } catch (err) {
    logger.error({ err }, "Login error");
    res.status(500).json({ message: "Login failed. Please try again." });
  }
});

router.post("/v1/auth/logout", (_req: Request, res: Response) => {
  res.json({ message: "Logged out successfully" });
});

router.post("/v1/auth/refresh", (req: Request, res: Response) => {
  const token = extractTokenFromHeader(req.headers["authorization"]);
  if (!token) {
    res.status(401).json({ message: "Token required" });
    return;
  }
  try {
    const payload = verifyToken(token);
    const newToken = signToken({ userId: payload.userId, email: payload.email, role: payload.role });
    res.json({ token: newToken });
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
});

router.get("/v1/auth/me", async (req: AuthRequest, res: Response) => {
  const token = extractTokenFromHeader(req.headers["authorization"]);
  if (!token) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }
  try {
    const payload = verifyToken(token);
    const users = getCollection<UserDoc>("users");
    const user = await users.findOne({ _id: new ObjectId(payload.userId) });
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.json({
      id: user._id.toHexString(),
      email: user.email,
      name: user.name,
      role: user.role,
      subscriptionStatus: user.subscriptionStatus,
    });
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
});

router.post("/v1/auth/forgot-password", async (req: Request, res: Response) => {
  const { email } = req.body ?? {};
  if (!email) {
    res.status(400).json({ message: "email is required" });
    return;
  }
  res.json({ message: "If an account with that email exists, a reset link has been sent." });
});

export default router;
