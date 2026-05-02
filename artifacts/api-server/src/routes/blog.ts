import { Router, type Request, type Response } from "express";
import { getCollection } from "../lib/mongo.js";
import { logger } from "../lib/logger.js";

const router = Router();

// GET /v1/blog — published posts only
router.get("/v1/blog", async (_req: Request, res: Response) => {
  try {
    const posts = await getCollection("blogPosts")
      .find({ status: "published" })
      .sort({ publishedAt: -1 })
      .project({ content: 0 }) // exclude heavy content field from list
      .toArray();
    res.json(posts);
  } catch (err) {
    logger.error({ err }, "blog list error");
    res.status(500).json({ message: "Failed to load posts" });
  }
});

// GET /v1/blog/:slug — single published post
router.get("/v1/blog/:slug", async (req: Request, res: Response) => {
  try {
    const post = await getCollection("blogPosts").findOne({
      slug: req.params.slug,
      status: "published",
    });
    if (!post) { res.status(404).json({ message: "Post not found" }); return; }
    res.json(post);
  } catch (err) {
    logger.error({ err }, "blog single post error");
    res.status(500).json({ message: "Failed to load post" });
  }
});

export default router;
