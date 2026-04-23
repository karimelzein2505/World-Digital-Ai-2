import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.post("/v1/auth/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    res.status(400).json({ message: "email and password are required" });
    return;
  }

  // Stub — full auth with JWT + PostgreSQL wired in next phase
  res.status(501).json({
    message: "Authentication service is not yet configured. Subscribe to enable full access.",
    email,
  });
});

router.post("/v1/auth/logout", (_req, res) => {
  res.json({ message: "logged out" });
});

router.get("/v1/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "worlddigitalai-api",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

export default router;
