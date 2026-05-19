import { Router, type IRouter, type Response } from "express";
import multer from "multer";
import { uploadToS3, validateFile, type S3Folder } from "../lib/s3.js";
import { requireAuth, type AuthRequest } from "../middlewares/auth.js";
import { uploadLimiter } from "../middlewares/rateLimit.js";
import { logger } from "../lib/logger.js";

const router: IRouter = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

function buildUploadHandler(folder: S3Folder) {
  return [
    requireAuth,
    uploadLimiter,
    upload.single("file"),
    async (req: AuthRequest, res: Response) => {
      if (!req.file) {
        res.status(400).json({ message: "No file provided" });
        return;
      }

      const { valid, error } = validateFile(folder, req.file.mimetype, req.file.size);
      if (!valid) {
        res.status(400).json({ message: error });
        return;
      }

      try {
        const result = await uploadToS3(folder, req.file.buffer, req.file.mimetype, req.file.originalname);
        logger.info({ userId: req.user!.userId, folder, key: result.key }, "File uploaded");
        res.json({ url: result.url, key: result.key });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Upload failed";
        logger.error({ err, folder }, "S3 upload error");
        res.status(500).json({ message });
      }
    },
  ] as const;
}

// Logo upload — uses S3 when configured, falls back to base64 data URL when not
router.post(
  "/v1/upload/logo",
  requireAuth,
  uploadLimiter,
  upload.single("file"),
  async (req: AuthRequest, res: Response) => {
    if (!req.file) {
      res.status(400).json({ message: "No file provided" });
      return;
    }

    const { valid, error } = validateFile("logos", req.file.mimetype, req.file.size);
    if (!valid) {
      res.status(400).json({ message: error });
      return;
    }

    const s3Ready = !!(
      process.env["AWS_ACCESS_KEY_ID"] &&
      process.env["AWS_SECRET_ACCESS_KEY"] &&
      process.env["S3_BUCKET_NAME"]
    );

    try {
      if (s3Ready) {
        try {
          const result = await uploadToS3("logos", req.file.buffer, req.file.mimetype, req.file.originalname);
          logger.info({ userId: req.user!.userId, key: result.key }, "Logo uploaded to S3");
          res.json({ url: result.url, key: result.key });
          return;
        } catch (s3Err: unknown) {
          logger.warn({ s3Err }, "S3 upload failed — falling back to base64");
        }
      }
      // S3 not configured or failed — store as base64 data URL directly in MongoDB
      const b64 = req.file.buffer.toString("base64");
      const url = `data:${req.file.mimetype};base64,${b64}`;
      logger.info({ userId: req.user!.userId }, "Logo stored as base64");
      res.json({ url, key: "base64" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Upload failed";
      logger.error({ err }, "Logo upload error");
      res.status(500).json({ message });
    }
  }
);

router.post("/v1/upload/resume", ...buildUploadHandler("resumes"));
router.post("/v1/upload/cover-letter", ...buildUploadHandler("cover-letters"));

export default router;
