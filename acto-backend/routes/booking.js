const express = require("express");
const authenticateUser = require("../middlewares/authMiddleware");
const {
  generateUniqueKey,
  generateCustomerUniqueId,
} = require("../utils/keyUtils");
const { generateXVerify } = require("../utils/verifyUtils");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));
const router = express.Router();

router.post("/start-payment", async (req, res) => {
  // if (process.env.NODE_ENV !== "production") {
  //   console.log("🔐 ENV DEBUG:", {
  //     MERCHANT_ID: process.env.MERCHANT_ID,
  //     BASE_URL: process.env.BASE_URL,
  //     PHONE_PE_PAY_URL: process.env.PHONE_PE_PAY_URL,
  //   });
  // }
  const {
    mobileNumber,
    name,
    eventName,
    paymentAmount,
    bookingData,
    email,
    discountPayload,

    VisitorsTrackingId,
    DeviceUniqueId,
    DeviceType,
    IpAddress,
    Mobile_LoginId,
  } = req.body;

  try {
    const {
      EventMasterid,
      SubDeatils,
      TotalTicketQty,
      total,
      BookingDate,
      passType,
    } = bookingData;

    const merchantTransactionId = generateUniqueKey(
      mobileNumber,
      name,
      paymentAmount
    );
    const merchantUserId = generateCustomerUniqueId(
      name,
      mobileNumber,
      eventName
    );

    const redirectUrl = `${process.env.BASE_URL}/phonepe-redirect?transactionId=${merchantTransactionId}&redirect=/your-orders`;

    const paymentData = {
      merchantId: process.env.MERCHANT_ID,
      merchantTransactionId,
      merchantUserId,
      amount: paymentAmount * 100,
      mobileNumber,
      callbackUrl: "",
      redirectUrl,
      paymentInstrument: { type: "PAY_PAGE" },
    };

    const payloadBase64 = Buffer.from(JSON.stringify(paymentData)).toString(
      "base64"
    );
    const xVerify = generateXVerify(
      payloadBase64,
      "/pg/v1/pay",
      process.env.SALT,
      process.env.SALT_INDEX
    );

    const phonePeResponse = await fetch(process.env.PHONE_PE_PAY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-VERIFY": xVerify,
      },
      body: JSON.stringify({ request: payloadBase64 }),
    });

    const result = await phonePeResponse.json();
    console.log("phonepay result", result);

    if (!result?.success) {
      return res.status(400).json({
        success: false,
        message: "PhonePe payment failed",
        result,
      });
    }

    const {
      instrumentResponse: { redirectInfo },
      merchantTransactionId: txnId,
      // merchantOrderId,
      transactionDate,
    } = result.data;

    global.tempStore = global.tempStore || {};
    global.tempStore[txnId] = {
      bookingData,
      mobileNumber,
      name,
      email,
      paymentAmount,
      discountPayload,

      VisitorsTrackingId,
      DeviceUniqueId,
      DeviceType,
      IpAddress,
      Mobile_LoginId,
    };

    return res.json({
      success: true,
      redirectUrl: redirectInfo?.url,
      merchantTransactionId: txnId,
      transactionDate,
    });
  } catch (err) {
    console.error("❌ Start payment error:", err.message);
    return res.status(500).json({
      success: false,
      message: "Server error while initiating payment",
    });
  }
});

module.exports = router;
