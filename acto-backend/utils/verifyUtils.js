import { sha256 } from "js-sha256";

const generateXVerify = (payloadBase64, path, salt, saltIndex) => {
  const toHash = payloadBase64 + path + salt;
  return sha256(toHash) + "###" + saltIndex;
};

export { generateXVerify };
