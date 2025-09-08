const redis = require("redis");

const redisClient = redis.createClient();

redisClient.on("error", (err) => {
  redisClient.isConnect = false;
  console.error("Redis error:", err.message);
});

redisClient.on("ready", () => {
  redisClient.isConnect = true;
  console.log("Redis connection established!");
});

(async () => {
  try {
    await redisClient.connect();
  } catch (err) {
    console.error("Failed to connect to Redis:", err.message);
  }
})();

module.exports = {
  redisClient,
};
