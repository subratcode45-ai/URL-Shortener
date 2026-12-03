import express from "express";
import { createShortUrl, redirectToOriginalUrl } from "../Controllers/urlController.js";
import createRateLimiter from "../Middlewares/rateLimiter.js";

const router = express.Router();

router.post("/", createRateLimiter, createShortUrl);
router.get("/:shortCode", redirectToOriginalUrl);

export default router;