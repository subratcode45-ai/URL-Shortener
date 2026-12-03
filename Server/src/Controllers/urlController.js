import { nanoid } from "nanoid";
import Url from "../Models/Urls.js";
import { redisClient } from "../Config/redis.js";

const createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        message: "Original URL is required",
      });
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(originalUrl);
    } catch (error) {
      return res.status(400).json({ error: "Invalid URL" });
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return res.status(400).json({
        error: "Invalid URL protocol. Only http and https are allowed.",
      });
    }

    const shortCode = nanoid(8);

    const newUrl = new Url({
      originalUrl,
      shortCode,
    });

    await newUrl.save();

    const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

    return res.status(201).json({
      message: "Short URL created successfully",
      originalUrl: newUrl.originalUrl,
      shortCode: newUrl.shortCode,
      shortUrl,
    });
  } catch (error) {
    console.error("Error creating short URL:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const redirectToOriginalUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    let originalUrl = await redisClient.get(shortCode);

    if (!originalUrl) { 
      // Cache miss, fetch from the database
      const url = await Url.findOne({ shortCode });

      if (!url) {
        return res.status(404).json({ error: "Short URL not found" });
      }

      originalUrl = url.originalUrl;

      await redisClient.set(shortCode, url.originalUrl, {
        EX: 3600, // Set expiration time in seconds (1 hour)
      });

      return res.redirect(url.originalUrl);
    }

    await Url.updateOne({ shortCode }, { $inc: { clicks: 1 } });

    return res.redirect(originalUrl);
  } catch (error) {
    console.error("Error redirecting to original URL:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export { createShortUrl, redirectToOriginalUrl };
