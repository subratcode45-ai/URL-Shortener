import { rateLimit } from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import { redisClient } from "../Config/redis.js";

const createRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs

  standardHeaders: "draft-8",
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers

  store: new RedisStore({
    sendCommand: (...args) => redisClient.sendCommand(args),
  }),

  message: "Too many requests from this IP, please try again after 15 minutes",
});

export default createRateLimiter;
