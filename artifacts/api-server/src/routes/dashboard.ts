import { Router, type IRouter, type Response } from "express";
import { ObjectId } from "mongodb";
import { requireAuth, type AuthRequest } from "../middlewares/auth.js";
import { getCollection } from "../lib/mongo.js";
import { logger } from "../lib/logger.js";
import {
  ensureUserCredits, getUserCredits,
  canGenerate, consumeCredit, releaseCredit,
} from "../lib/credits.js";
import { generateContent } from "../lib/contentGeneration.js";
import { publishToPlatform } from "../lib/socialPublishers.js";

const router: IRouter = Router();

// ── Types ─────────────────────────────────────────────────────────────────────

interface BusinessProfileDoc {
  userId: string;
  businessName: string;
  websiteUrl: string;
  destinationUrl: string;
  category: string;
  description: string;
  targetAudience: string;
  location: string;
  mainOffer: string;
  brandTone: string;
  logoUrl?: string;
  brandColors?: string;
  socialLinks?: Record<string, string>;
  phone?: string;
  email?: string;
  bookingUrl?: string;
  googleMapsUrl?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface GeneratedContentDoc {
  _id?: ObjectId;
  userId: string;
  businessProfileId?: string;
  contentType: string;
  platforms: string[];
  campaignGoal: string;
  promptInput: Record<string, unknown>;
  generatedCaption: string;
  shortCaption: string;
  longCaption: string;
  hashtags: string[];
  cta: string;
  destinationUrl: string;
  imagePrompt: string;
  imageUrl?: string;
  reelScript: string;
  shotList: string[];
  platformVersions: Record<string, string>;
  suggestedPostingTime: string;
  title: string;
  status: "draft" | "approved" | "queued" | "published" | "failed";
  createdAt: Date;
  updatedAt: Date;
}

interface PublishingJobDoc {
  _id?: ObjectId;
  userId: string;
  generatedContentId: string;
  platforms: string[];
  caption: string;
  mediaUrls?: string[];
  destinationUrl: string;
  customerBusinessName: string;
  scheduledFor?: Date;
  status: "queued" | "publishing" | "published" | "failed" | "cancelled";
  platformResults?: Record<string, unknown>;
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface UserDoc {
  _id: ObjectId;
  email: string;
  name: string;
  phone?: string;
  role: "user" | "admin";
  subscriptionStatus: "none" | "active" | "paused" | "cancelled";
  stripeCustomerId?: string;
  stripePriceId?: string;
  subscriptionPlan?: string;
  subscriptionCurrentPeriodEnd?: Date;
  createdAt: Date;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

async function getUser(userId: string): Promise<UserDoc | null> {
  const col = getCollection<UserDoc>("users");
  return col.findOne({ _id: new ObjectId(userId) } as Parameters<typeof col.findOne>[0]);
}

function packageIdFromUser(user: UserDoc): string {
  if (user.subscriptionStatus !== "active") return "free";
  if (user.stripePriceId?.includes("all")) return "all-monthly";
  if (user.stripePriceId) return user.stripePriceId;
  return "snapchat-monthly";
}

// ── ACCOUNT ───────────────────────────────────────────────────────────────────

router.get("/v1/dashboard/account", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const user = await getUser(req.user!.userId);
    if (!user) { res.status(404).json({ message: "User not found" }); return; }
    res.json({
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      phone: user.phone || null,
      role: user.role,
      subscriptionStatus: user.subscriptionStatus,
      subscriptionPlan: user.subscriptionPlan || null,
      stripeCustomerId: user.stripeCustomerId ? "connected" : null,
      createdAt: user.createdAt,
    });
  } catch (err) {
    logger.error({ err }, "GET /dashboard/account error");
    res.status(500).json({ message: "Failed to fetch account" });
  }
});

router.put("/v1/dashboard/account", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { name, phone } = req.body ?? {};
    const updates: Record<string, unknown> = { updatedAt: new Date() };
    if (name?.trim()) updates["name"] = name.trim();
    if (phone !== undefined) updates["phone"] = phone?.trim() || null;

    await getCollection<UserDoc>("users").updateOne(
      { _id: new ObjectId(req.user!.userId) } as Parameters<ReturnType<typeof getCollection<UserDoc>>["updateOne"]>[0],
      { $set: updates }
    );
    res.json({ message: "Account updated" });
  } catch (err) {
    logger.error({ err }, "PUT /dashboard/account error");
    res.status(500).json({ message: "Failed to update account" });
  }
});

// ── BUSINESS PROFILE ──────────────────────────────────────────────────────────

router.get("/v1/dashboard/business", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const col = getCollection<BusinessProfileDoc>("businessProfiles");
    const profile = await col.findOne({ userId: req.user!.userId });
    res.json(profile || null);
  } catch (err) {
    logger.error({ err }, "GET /dashboard/business error");
    res.status(500).json({ message: "Failed to fetch business profile" });
  }
});

router.put("/v1/dashboard/business", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const body = req.body ?? {};

    if (!body.businessName?.trim()) {
      res.status(400).json({ message: "Business name is required" });
      return;
    }
    if (!body.destinationUrl?.trim() && !body.websiteUrl?.trim()) {
      res.status(400).json({ message: "Website URL or destination URL is required" });
      return;
    }

    const now = new Date();
    const col = getCollection<BusinessProfileDoc>("businessProfiles");
    const existing = await col.findOne({ userId });

    const profileData: Omit<BusinessProfileDoc, "createdAt"> = {
      userId,
      businessName: body.businessName.trim(),
      websiteUrl: body.websiteUrl?.trim() || "",
      destinationUrl: body.destinationUrl?.trim() || body.websiteUrl?.trim() || "",
      category: body.category?.trim() || "",
      description: body.description?.trim() || "",
      targetAudience: body.targetAudience?.trim() || "",
      location: body.location?.trim() || "",
      mainOffer: body.mainOffer?.trim() || "",
      brandTone: body.brandTone?.trim() || "",
      logoUrl: body.logoUrl || undefined,
      brandColors: body.brandColors?.trim() || undefined,
      socialLinks: body.socialLinks || undefined,
      phone: body.phone?.trim() || undefined,
      email: body.email?.trim() || undefined,
      bookingUrl: body.bookingUrl?.trim() || undefined,
      googleMapsUrl: body.googleMapsUrl?.trim() || undefined,
      notes: body.notes?.trim() || undefined,
      updatedAt: now,
    };

    if (existing) {
      await col.updateOne({ userId }, { $set: profileData });
    } else {
      await col.insertOne({ ...profileData, createdAt: now });
    }

    res.json({ message: "Business profile saved", profile: profileData });
  } catch (err) {
    logger.error({ err }, "PUT /dashboard/business error");
    res.status(500).json({ message: "Failed to save business profile" });
  }
});

// ── USAGE / CREDITS ───────────────────────────────────────────────────────────

router.get("/v1/dashboard/usage", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const user = await getUser(req.user!.userId);
    if (!user) { res.status(404).json({ message: "User not found" }); return; }
    const packageId = packageIdFromUser(user);
    const credits = await ensureUserCredits(req.user!.userId, packageId);
    res.json(credits);
  } catch (err) {
    logger.error({ err }, "GET /dashboard/usage error");
    res.status(500).json({ message: "Failed to fetch usage" });
  }
});

// ── CONTENT GENERATION ────────────────────────────────────────────────────────

router.post("/v1/dashboard/content/generate", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { contentType, platforms, campaignGoal, offer, tone, audience, extraInstructions, businessProfileId } = req.body ?? {};

    if (!contentType || !campaignGoal || !offer) {
      res.status(400).json({ message: "contentType, campaignGoal, and offer are required" });
      return;
    }

    const col = getCollection<BusinessProfileDoc>("businessProfiles");
    const profile = await col.findOne({ userId });
    if (!profile) {
      res.status(400).json({ message: "Please complete your business profile first" });
      return;
    }

    const canGen = await canGenerate(userId, "caption");
    if (!canGen) {
      res.status(403).json({ message: "Caption generation limit reached. Upgrade to generate more content.", code: "LIMIT_REACHED" });
      return;
    }

    const generated = await generateContent({
      contentType,
      platforms: platforms || ["instagram"],
      campaignGoal,
      offer,
      tone: tone || profile.brandTone || "professional",
      audience: audience || profile.targetAudience || "general audience",
      extraInstructions,
      businessProfile: {
        businessName: profile.businessName,
        websiteUrl: profile.websiteUrl,
        destinationUrl: profile.destinationUrl,
        category: profile.category,
        description: profile.description,
        targetAudience: profile.targetAudience,
        location: profile.location,
        mainOffer: profile.mainOffer,
        brandTone: profile.brandTone,
      },
    });

    const creditConsumed = await consumeCredit(userId, "caption");
    if (!creditConsumed) {
      res.status(403).json({ message: "Caption generation limit reached.", code: "LIMIT_REACHED" });
      return;
    }

    const now = new Date();
    const contentDoc: GeneratedContentDoc = {
      userId,
      businessProfileId: businessProfileId || undefined,
      contentType,
      platforms: platforms || ["instagram"],
      campaignGoal,
      promptInput: { contentType, platforms, campaignGoal, offer, tone, audience, extraInstructions },
      generatedCaption: generated.caption,
      shortCaption: generated.shortCaption,
      longCaption: generated.longCaption,
      hashtags: generated.hashtags,
      cta: generated.cta,
      destinationUrl: generated.destinationUrl,
      imagePrompt: generated.imagePrompt,
      reelScript: generated.reelScript,
      shotList: generated.shotList,
      platformVersions: generated.platformVersions,
      suggestedPostingTime: generated.suggestedPostingTime,
      title: generated.title,
      status: "draft",
      createdAt: now,
      updatedAt: now,
    };

    const result = await getCollection<GeneratedContentDoc>("generatedContent").insertOne(contentDoc);

    res.json({
      id: result.insertedId.toString(),
      ...contentDoc,
      aiAvailable: !!process.env["OPENAI_API_KEY"],
    });
  } catch (err) {
    logger.error({ err }, "POST /dashboard/content/generate error");
    await releaseCredit(req.user!.userId, "caption").catch(() => {});
    res.status(500).json({ message: "Content generation failed. Please try again." });
  }
});

// ── CONTENT LIBRARY ───────────────────────────────────────────────────────────

router.get("/v1/dashboard/content", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { status, platform, limit = "50", skip = "0" } = req.query as Record<string, string>;

    const filter: Record<string, unknown> = { userId };
    if (status) filter["status"] = status;
    if (platform) filter["platforms"] = platform;

    const col = getCollection<GeneratedContentDoc>("generatedContent");
    const items = await col
      .find(filter as Parameters<typeof col.find>[0])
      .sort({ createdAt: -1 })
      .skip(Number(skip))
      .limit(Math.min(Number(limit), 100))
      .toArray();

    const total = await col.countDocuments(filter as Parameters<typeof col.countDocuments>[0]);

    res.json({
      items: items.map((i) => ({ ...i, id: i._id!.toString() })),
      total,
    });
  } catch (err) {
    logger.error({ err }, "GET /dashboard/content error");
    res.status(500).json({ message: "Failed to fetch content" });
  }
});

router.get("/v1/dashboard/content/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const col = getCollection<GeneratedContentDoc>("generatedContent");
    const item = await col.findOne({
      _id: new ObjectId(req.params["id"]),
      userId: req.user!.userId,
    } as Parameters<typeof col.findOne>[0]);
    if (!item) { res.status(404).json({ message: "Content not found" }); return; }
    res.json({ ...item, id: item._id!.toString() });
  } catch (err) {
    logger.error({ err }, "GET /dashboard/content/:id error");
    res.status(500).json({ message: "Failed to fetch content item" });
  }
});

router.put("/v1/dashboard/content/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { status, generatedCaption, shortCaption, longCaption, hashtags, cta, imageUrl } = req.body ?? {};
    const col = getCollection<GeneratedContentDoc>("generatedContent");

    const updates: Record<string, unknown> = { updatedAt: new Date() };
    if (status) updates["status"] = status;
    if (generatedCaption !== undefined) updates["generatedCaption"] = generatedCaption;
    if (shortCaption !== undefined) updates["shortCaption"] = shortCaption;
    if (longCaption !== undefined) updates["longCaption"] = longCaption;
    if (hashtags !== undefined) updates["hashtags"] = hashtags;
    if (cta !== undefined) updates["cta"] = cta;
    if (imageUrl !== undefined) updates["imageUrl"] = imageUrl;

    const result = await col.updateOne(
      { _id: new ObjectId(req.params["id"]), userId: req.user!.userId } as Parameters<typeof col.updateOne>[0],
      { $set: updates }
    );

    if (result.matchedCount === 0) { res.status(404).json({ message: "Content not found" }); return; }
    res.json({ message: "Content updated" });
  } catch (err) {
    logger.error({ err }, "PUT /dashboard/content/:id error");
    res.status(500).json({ message: "Failed to update content" });
  }
});

router.delete("/v1/dashboard/content/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const col = getCollection<GeneratedContentDoc>("generatedContent");
    const result = await col.deleteOne({
      _id: new ObjectId(req.params["id"]),
      userId: req.user!.userId,
    } as Parameters<typeof col.deleteOne>[0]);
    if (result.deletedCount === 0) { res.status(404).json({ message: "Content not found" }); return; }
    res.json({ message: "Content deleted" });
  } catch (err) {
    logger.error({ err }, "DELETE /dashboard/content/:id error");
    res.status(500).json({ message: "Failed to delete content" });
  }
});

// ── PUBLISHING QUEUE ──────────────────────────────────────────────────────────

router.get("/v1/dashboard/publishing", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.query as Record<string, string>;
    const filter: Record<string, unknown> = { userId: req.user!.userId };
    if (status) filter["status"] = status;

    const col = getCollection<PublishingJobDoc>("publishingJobs");
    const jobs = await col
      .find(filter as Parameters<typeof col.find>[0])
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    res.json({ jobs: jobs.map((j) => ({ ...j, id: j._id!.toString() })) });
  } catch (err) {
    logger.error({ err }, "GET /dashboard/publishing error");
    res.status(500).json({ message: "Failed to fetch publishing queue" });
  }
});

router.post("/v1/dashboard/publishing", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { generatedContentId, platforms, scheduledFor } = req.body ?? {};

    if (!generatedContentId || !platforms?.length) {
      res.status(400).json({ message: "generatedContentId and platforms are required" });
      return;
    }

    const contentCol = getCollection<GeneratedContentDoc>("generatedContent");
    const content = await contentCol.findOne({
      _id: new ObjectId(generatedContentId),
      userId,
    } as Parameters<typeof contentCol.findOne>[0]);

    if (!content) { res.status(404).json({ message: "Content not found" }); return; }
    if (content.status !== "approved") {
      res.status(400).json({ message: "Content must be approved before queuing for publishing" });
      return;
    }

    const profile = await getCollection<BusinessProfileDoc>("businessProfiles").findOne({ userId });
    if (!profile?.destinationUrl) {
      res.status(400).json({ message: "Business profile with destination URL required before publishing" });
      return;
    }

    const now = new Date();
    const job: PublishingJobDoc = {
      userId,
      generatedContentId,
      platforms,
      caption: content.generatedCaption,
      mediaUrls: content.imageUrl ? [content.imageUrl] : [],
      destinationUrl: content.destinationUrl || profile.destinationUrl,
      customerBusinessName: profile.businessName,
      scheduledFor: scheduledFor ? new Date(scheduledFor) : undefined,
      status: "queued",
      createdAt: now,
      updatedAt: now,
    };

    const result = await getCollection<PublishingJobDoc>("publishingJobs").insertOne(job);

    await contentCol.updateOne(
      { _id: new ObjectId(generatedContentId) } as Parameters<typeof contentCol.updateOne>[0],
      { $set: { status: "queued", updatedAt: now } }
    );

    res.json({ id: result.insertedId.toString(), message: "Added to publishing queue" });
  } catch (err) {
    logger.error({ err }, "POST /dashboard/publishing error");
    res.status(500).json({ message: "Failed to create publishing job" });
  }
});

router.post("/v1/dashboard/publishing/:id/publish", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const jobCol = getCollection<PublishingJobDoc>("publishingJobs");

    const job = await jobCol.findOne({
      _id: new ObjectId(req.params["id"]),
      userId,
    } as Parameters<typeof jobCol.findOne>[0]);

    if (!job) { res.status(404).json({ message: "Publishing job not found" }); return; }
    if (job.status === "published") { res.status(400).json({ message: "Already published" }); return; }

    const canPub = await canGenerate(userId, "socialPost");
    if (!canPub) {
      res.status(403).json({ message: "Publishing limit reached. Upgrade to publish more posts.", code: "LIMIT_REACHED" });
      return;
    }

    await jobCol.updateOne(
      { _id: new ObjectId(req.params["id"]) } as Parameters<typeof jobCol.updateOne>[0],
      { $set: { status: "publishing", updatedAt: new Date() } }
    );

    const results: Record<string, unknown> = {};
    let anySuccess = false;

    for (const platform of job.platforms) {
      const result = await publishToPlatform(platform, {
        caption: job.caption,
        mediaUrls: job.mediaUrls,
        destinationUrl: job.destinationUrl,
        platform,
        scheduledFor: job.scheduledFor,
        customerBusinessName: job.customerBusinessName,
      });
      results[platform] = result;
      if (result.success) anySuccess = true;
    }

    const finalStatus = anySuccess ? "published" : "failed";

    if (anySuccess) {
      await consumeCredit(userId, "socialPost");
    }

    await jobCol.updateOne(
      { _id: new ObjectId(req.params["id"]) } as Parameters<typeof jobCol.updateOne>[0],
      { $set: { status: finalStatus, platformResults: results, updatedAt: new Date() } }
    );

    if (anySuccess) {
      await getCollection<GeneratedContentDoc>("generatedContent").updateOne(
        { _id: new ObjectId(job.generatedContentId) } as Parameters<ReturnType<typeof getCollection<GeneratedContentDoc>>["updateOne"]>[0],
        { $set: { status: "published", updatedAt: new Date() } }
      );
    }

    res.json({ status: finalStatus, platformResults: results });
  } catch (err) {
    logger.error({ err }, "POST /dashboard/publishing/:id/publish error");
    res.status(500).json({ message: "Publishing failed" });
  }
});

router.post("/v1/dashboard/publishing/:id/cancel", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const jobCol = getCollection<PublishingJobDoc>("publishingJobs");
    const result = await jobCol.updateOne(
      { _id: new ObjectId(req.params["id"]), userId: req.user!.userId, status: "queued" } as Parameters<typeof jobCol.updateOne>[0],
      { $set: { status: "cancelled", updatedAt: new Date() } }
    );
    if (result.matchedCount === 0) { res.status(404).json({ message: "Job not found or cannot be cancelled" }); return; }
    res.json({ message: "Publishing job cancelled" });
  } catch (err) {
    logger.error({ err }, "POST /dashboard/publishing/:id/cancel error");
    res.status(500).json({ message: "Failed to cancel job" });
  }
});

// ── ANALYTICS ─────────────────────────────────────────────────────────────────

router.get("/v1/dashboard/analytics", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const contentCol = getCollection<GeneratedContentDoc>("generatedContent");
    const jobCol = getCollection<PublishingJobDoc>("publishingJobs");

    const [totalContent, published, drafts, approved, queued] = await Promise.all([
      contentCol.countDocuments({ userId } as Parameters<typeof contentCol.countDocuments>[0]),
      contentCol.countDocuments({ userId, status: "published" } as Parameters<typeof contentCol.countDocuments>[0]),
      contentCol.countDocuments({ userId, status: "draft" } as Parameters<typeof contentCol.countDocuments>[0]),
      contentCol.countDocuments({ userId, status: "approved" } as Parameters<typeof contentCol.countDocuments>[0]),
      contentCol.countDocuments({ userId, status: "queued" } as Parameters<typeof contentCol.countDocuments>[0]),
    ]);

    const publishedJobs = await jobCol
      .find({ userId, status: "published" } as Parameters<typeof jobCol.find>[0])
      .toArray();

    const platformCounts: Record<string, number> = {};
    for (const job of publishedJobs) {
      for (const p of job.platforms) {
        platformCounts[p] = (platformCounts[p] || 0) + 1;
      }
    }

    const recentContent = await contentCol
      .find({ userId } as Parameters<typeof contentCol.find>[0])
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray();

    res.json({
      overview: { totalContent, published, drafts, approved, queued },
      platformCounts,
      recentContent: recentContent.map((c) => ({ ...c, id: c._id!.toString() })),
      aiAvailable: !!process.env["OPENAI_API_KEY"],
      socialPlatformsConfigured: {
        meta: !!(process.env["META_PAGE_ACCESS_TOKEN"] && process.env["META_PAGE_ID"]),
        instagram: !!(process.env["META_PAGE_ACCESS_TOKEN"] && process.env["INSTAGRAM_BUSINESS_ACCOUNT_ID"]),
        tiktok: !!process.env["TIKTOK_ACCESS_TOKEN"],
        linkedin: !!(process.env["LINKEDIN_ACCESS_TOKEN"] && process.env["LINKEDIN_ORGANIZATION_ID"]),
        x: !!(process.env["X_API_KEY"] && process.env["X_ACCESS_TOKEN"]),
        youtube: !!(process.env["YOUTUBE_REFRESH_TOKEN"] && process.env["YOUTUBE_CHANNEL_ID"]),
        snapchat: !!process.env["SNAP_ACCESS_TOKEN"],
      },
    });
  } catch (err) {
    logger.error({ err }, "GET /dashboard/analytics error");
    res.status(500).json({ message: "Failed to fetch analytics" });
  }
});

export default router;
