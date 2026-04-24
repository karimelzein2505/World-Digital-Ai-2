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

router.post("/v1/upload/logo", ...buildUploadHandler("logos"));
router.post("/v1/upload/resume", ...buildUploadHandler("resumes"));
router.post("/v1/upload/cover-letter", ...buildUploadHandler("cover-letters"));

export default router;
