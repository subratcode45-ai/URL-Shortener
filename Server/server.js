import dotenv from "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./src/Config/db.js";
import urlRoutes from "./src/Routes/urlRoute.js";
import { connectRedis, redisClient } from "./src/Config/redis.js";

const app = express();

connectDB();
connectRedis();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

app.use("/api/url", urlRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
