const { redisClient } = require("../config/redisConnection");
const create_log = require("./generateLogs");

async function sAdd(key, values, expiresIn) {
  try {
    if (redisClient.isConnect) {
      const temp = await redisClient.sAdd(key, values);
      if (expiresIn) {
        redisClient.expireAt(key, expiresIn);
      }
      return temp;
    }
    return false;
  } catch (error) {
    create_log("general_logs", {
      log: "REDIS: " + error.stack,
    });
    return 0;
  }
}

async function sIsMember(key, value) {
  try {
    if (redisClient.isConnect) {
      const temp = await redisClient.sIsMember(key, value);
      return temp;
    }
    return false;
  } catch (error) {
    create_log("general_logs", {
      log: "REDIS: " + error.stack,
    });
    return false;
  }
}

async function keys(keyRegex) {
  try {
    if (redisClient.isConnect) {
      const temp = await redisClient.keys(keyRegex);
      return temp;
    }
    return [];
  } catch (error) {
    create_log("general_logs", {
      log: "REDIS: " + error.stack,
    });
    return [];
  }
}

async function set(key, value) {
  try {
    if (redisClient.isConnect) {
      const temp = await redisClient.set(key, JSON.stringify(value));
      return temp;
    }
    return false;
  } catch (error) {
    create_log("general_logs", {
      log: "REDIS: " + error.stack,
    });
    return false;
  }
}

async function get(key) {
  try {
    if (redisClient.isConnect) {
      const temp = await redisClient.get(key);
      if (temp) {
        return JSON.parse(temp);
      }
      return false;
    }
    return false;
  } catch (error) {
    create_log("general_logs", {
      log: "REDIS: " + error.stack,
    });
    return false;
  }
}

async function deleteRedisData(key) {
  try {
    if (Array.isArray(key)) {
      const temp = await redisClient.del(key);
      return temp;
    } else {
      const temp = await redisClient.del(key);
      return temp;
    }
  } catch (error) {
    create_log("general_logs", {
      log: "REDIS: " + error.stack,
    });
    return 0;
  }
}

module.exports = {
  sAdd,
  sIsMember,
  keys,
  set,
  get,
  deleteRedisData,
};

