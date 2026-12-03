import redis from "redis";

const redisClient = redis.createClient({
  url: process.env.REDIS_URL,
});

redisClient.on("error", (err) => {
  console.log("Redis client error", err);
});

const connectRedis = async () => {
  await redisClient.connect();
  console.log("Redis client connected");
};

export { connectRedis, redisClient };
