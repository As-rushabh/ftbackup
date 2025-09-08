const redisFun = require("../utils/redisFunction");

async function deleteData(req, res) {
  try {
    const key = req.query.key;
    const keys = await redisFun.keys(key);
    if (keys.length) {
      const isDeleted = await redisFun.deleteRedisData(keys);
      return res.json({ isDeleted });
    } else {
      return res.json({ isDeleted: "Keys not found!" });
    }
  } catch (error) {
    return res.json({ error })
  }
}

module.exports = deleteData

