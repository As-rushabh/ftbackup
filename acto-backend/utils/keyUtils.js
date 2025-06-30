const generateUniqueKey = (mobileNumber, name, paymentAmount) => {
  const prefix = "MT";
  const timestamp = Date.now().toString().slice(-8);
  const shortName = name.replace(/[^a-zA-Z0-9]/g, "").substring(0, 5);
  const amountStr = paymentAmount.toString().replace(".", "");
  const mobileLast4 = mobileNumber.slice(-4);

  let rawKey = `${prefix}-${timestamp}-${shortName}-${amountStr}-${mobileLast4}`;

  while (rawKey.length < 30) {
    rawKey += Math.floor(Math.random() * 10);
  }

  return rawKey.substring(0, 35);
};

const generateCustomerUniqueId = (name, mobileNumber, eventName) => {
  const shortFirstName = name.replace(/[^a-zA-Z0-9]/g, "").substring(0, 5);
  const eventShortName = eventName.replace(/[^a-zA-Z0-9]/g, "").substring(0, 5);
  const phoneLast4 = mobileNumber.slice(-4);
  const shortTimestamp = Date.now().toString().slice(-6);

  let rawKey = `${shortFirstName}-${shortTimestamp}-${phoneLast4}-${eventShortName}`;

  while (rawKey.length < 30) {
    rawKey += Math.floor(Math.random() * 10);
  }

  return rawKey.substring(0, 30);
};

module.exports = { generateUniqueKey, generateCustomerUniqueId };
