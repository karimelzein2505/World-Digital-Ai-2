/**
 * Content Media routes — real image generation for content items.
 * Credits are deducted ONLY after a successful generation.
 */

import { Router, type Response } from "express";
import { ObjectId } from "mongodb";
import { requireAuth, type AuthRequest } from "../middlewares/auth.js";
import { getCollection } from "../lib/mongo.js";
import { canGenerate, consumeCredit } from "../lib/credits.js";
import { deductTokens } from "../services/tokenService.js";
import { generateMarketingImage } from "../services/aiMediaService.js";
import { logger } from "../lib/logger.js";

const router = Router();

interface ContentDoc {
  _id?: ObjectId;
  userId: string;
  imagePrompt: string;
  imageUrl?: string;
  imageModel?: string;
  imageSize?: string;
  imageGeneratedAt?: Date;
  updatedAt?: Date;
}

/**
 * POST /v1/dashboard/content/:id/generate-image
 *
 * Generates a real DALL-E 3 image for a content item.
 * - Returns cached image immediately if already generated (pass forceRegenerate=true to redo)
 * - Checks imagePost credit before calling the API
 * - Deducts credit only on success — never on failure
 * - Stores base64 data-URL in MongoDB so it persists across sessions
 */
router.post(
  "/v1/dashboard/content/:id/generate-image",
  requireAuth,
  async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const contentId = String(req.params["id"] ?? "");
    const { platform, forceRegenerate = false } = (req.body ?? {}) as {
      platform?: string;
      forceRegenerate?: boolean;
    };

    try {
      if (!ObjectId.isValid(contentId)) {
        res.status(400).json({ message: "Invalid content ID." });
        return;
      }

      const col = getCollection<ContentDoc>("generatedContent");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const doc = await col.findOne({ _id: new ObjectId(contentId), userId } as any);

      if (!doc) {
        res.status(404).json({ message: "Content not found." });
        return;
      }

      // Return cached image unless caller explicitly wants a fresh one
      if (doc.imageUrl && !forceRegenerate) {
        res.json({ imageUrl: doc.imageUrl, cached: true, model: doc.imageModel ?? "dall-e-3" });
        return;
      }

      if (!doc.imagePrompt?.trim()) {
        res.status(400).json({ message: "No image prompt found for this content item." });
        return;
      }

      // Check credit before hitting the API
      const hasCredit = await canGenerate(userId, "imagePost");
      if (!hasCredit) {
        res.status(403).json({
          message:
            "Image generation limit reached. Purchase an AI Image Pack to generate more.",
          code: "LIMIT_REACHED",
        });
        return;
      }

      // Generate — no credit deducted yet
      const result = await generateMarketingImage({ prompt: doc.imagePrompt, platform });

      if (!result.success) {
        // Do NOT deduct credit on failure
        res.status(422).json({ message: result.error, code: result.code });
        return;
      }

      // Deduct credit only after confirmed success
      await consumeCredit(userId, "imagePost");
      // Also deduct from the token economy (non-blocking — tokens supplement old credits)
      await deductTokens(userId, "image", "AI Image Generation via Content Studio").catch(() => {});

      // Persist image data URL to DB
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const rawCol = col as any;
      await rawCol.updateOne(
        { _id: new ObjectId(contentId) },
        { $set: { imageUrl: result.imageUrl, imageModel: result.model, imageSize: result.size, imageGeneratedAt: new Date(), updatedAt: new Date() } }
      );

      res.json({
        imageUrl: result.imageUrl,
        cached: false,
        model: result.model,
        size: result.size,
        revisedPrompt: result.revisedPrompt,
      });
    } catch (err) {
      logger.error({ err }, "POST /v1/dashboard/content/:id/generate-image error");
      res.status(500).json({ message: "Image generation failed unexpectedly." });
    }
  }
);

export default router;
