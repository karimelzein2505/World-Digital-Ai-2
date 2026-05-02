import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import authRouter from "./auth.js";
import oauthRouter from "./oauth.js";
import adGenerateRouter from "./adGenerate.js";
import stripeRouter from "./stripe.js";
import uploadRouter from "./upload.js";
import healthIntegrationsRouter from "./healthIntegrations.js";
import careerRouter from "./career.js";
import enterpriseRouter from "./enterprise.js";
import chatRouter from "./chat.js";
import dashboardRouter from "./dashboard.js";
import adminRouter from "./admin.js";
import blogRouter from "./blog.js";
import demoRouter from "./demo.js";
import aiDebugRouter from "./aiDebug.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(oauthRouter);
router.use(adGenerateRouter);
router.use(stripeRouter);
router.use(uploadRouter);
router.use(healthIntegrationsRouter);
router.use(careerRouter);
router.use(enterpriseRouter);
router.use(chatRouter);
router.use(dashboardRouter);
router.use(adminRouter);
router.use(blogRouter);
router.use(demoRouter);
router.use(aiDebugRouter);

export default router;
