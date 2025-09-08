const redis = require("redis");

const redisClient = redis.createClient();

redisClient.on("error", (err) => {
  redisClient.isConnect = false;
  redisClient.quit();
  console.log("Redis connection closed!");
});

redisClient.on("ready", () => {
  redisClient.isConnect = true;
  console.log("Redis connection made!");
});

redisClient.connect();

module.exports = {
  redisClient,
};
