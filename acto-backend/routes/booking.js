const express = require("express");

const {
  generateUniqueKey,
  generateCustomerUniqueId,
} = require("../utils/keyUtils");
const { generateXVerify } = require("../utils/verifyUtils");

const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

const router = express.Router();
router.post("/start-payment", async (req, res) => {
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
    PhonepeDetails,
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
      merchantId: PhonepeDetails.phonepe_merchantId,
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
      PhonepeDetails.phonepe_salt_Key,
      PhonepeDetails.phonepe_salt_Index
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
      PhonepeDetails,
    };

    return res.json({
      success: true,
      redirectUrl: redirectInfo?.url,
      merchantTransactionId: txnId,
      transactionDate,
      PhonepeDetails,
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
