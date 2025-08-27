const express = require("express");
const router = express.Router();
const Razorpay = require("razorpay");
const fs = require("fs");
const crypto = require("crypto");
require("dotenv").config();

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// File path for order storage
const ORDER_FILE = "orders.json";

// Read order data
const readOrders = () => {
  try {
    if (fs.existsSync(ORDER_FILE)) {
      const data = fs.readFileSync(ORDER_FILE, "utf8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Invalid orders.json, resetting file:", err);
    writeOrders([]);
    return [];
  }
};

// Write order data
const writeOrders = (orders) => {
  fs.writeFileSync(ORDER_FILE, JSON.stringify(orders, null, 2));
};

// Init file if not exists
if (!fs.existsSync(ORDER_FILE)) {
  writeOrders([]);
}

// Verify Payment Route
router.post("/verify-payment", async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      bookingData,
      Transcation_OrderId,
      BookTicket_Tempid,
      BookTicket_Tempids,
      passType,
    } = req.body;
   

    //  Step 3: Handle Additional Form Submission
    let additionalFormResult = null;
    if (bookingData?.additionalFormData?.length) {
      const answerList = Object.entries(bookingData.additionalFormData[0]).map(
        ([questionId, value]) => {
          let answer = "";

          if (Array.isArray(value)) {
            answer = value.join(", ");
          } else if (typeof value === "object" && value?.ImageName) {
            answer = value.ImageName;
          } else {
            answer = value;
          }
          return {
            EventMaster_Questionid: parseInt(questionId),
            Answer: answer,
          };
        }
      );

      const submitAnswersPayload = [
        {
          BookTicketid: bookTicketId,
          User: userMobile,
          AnswerDetailsList: answerList,
        },
      ];

      const url = `${process.env.API_BASE_URL}/api/HomeScreen/EventMaster/Multiple_answer`;
      const authHeader = req.headers["authorization"];
      const submitRes = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify(submitAnswersPayload),
      });

      additionalFormResult = await submitRes.json();
    }

    //  Step 4: Success Tracking
    const successTrackingPayload = {
      BookTicket_Tempid: String(BookTicket_Tempid || BookTicket_Tempids),
      TransactionId: razorpay_order_id,
      TranscationDate: new Date().toISOString(),
      BookTicket_Type: passType,
    };
    const successTrackingUrl = `${process.env.API_BASE_URL}/api/Payment/BookingTicket_Success_tracking`;
    const successTrackingRes = await fetch(successTrackingUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: req.headers["authorization"],
      },
      body: JSON.stringify(successTrackingPayload),
    });

    const successTrackingData = await successTrackingRes.json();
    //  Step 5: Return Success (frontend can redirect now)
    return res.json({
      success: true,
      message: "Payment verified and booking completed.",
      successTrackingData,
      additionalFormResult,
    });
  } catch (error) {
    console.error("❌ Error in /verify-payment:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
});

module.exports = router;
