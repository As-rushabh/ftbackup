const { sha256 } = require("js-sha256");

const generateXVerify = (payloadBase64, path, salt, saltIndex) => {
  const toHash = payloadBase64 + path + salt;
  return sha256(toHash) + "###" + saltIndex;
};

module.exports = { generateXVerify };
