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
  if (fs.existsSync(ORDER_FILE)) {
    const data = fs.readFileSync(ORDER_FILE);
    return JSON.parse(data);
  }
  return [];
};

// Write order data
const writeOrders = (orders) => {
  fs.writeFileSync(ORDER_FILE, JSON.stringify(orders, null, 2));
};

// Init file if not exists
if (!fs.existsSync(ORDER_FILE)) {
  writeOrders([]);
}

const trackVisitors = async (payload) => {
  try {
    const res = await fetch(
      `${process.env.API_BASE_URL}/api/VisitorsTracking/update-visitors-tracking-aftereventclick`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );
    return await res.json();
  } catch (err) {
    console.error("Tracking API failed:", err);
    return null;
  }
};

// Create Order Route
router.post("/create-order", async (req, res) => {
  try {
    const {
      amount,
      currency = "INR",
      receipt,
      notes = {},
      bookingData,
      discountPayload,
    } = req.body;

    const options = {
      amount,
      currency,
      receipt,
    };
    console.log("✅ Order:", options);

    const order = await razorpay.orders.create(options);
    console.log("✅ Razorpay Order:", order);

    // Save to file
    // const orders = readOrders();
    // orders.push({
    //   order_id: order.id,
    //   amount: order.amount,
    //   currency: order.currency,
    //   receipt: order.receipt,
    //   status: "created",
    //   notes,
    //   bookingData,
    //   discountPayload,
    //   created_at: new Date().toISOString(),
    // });
    // writeOrders(orders);
    res.status(200).json(order);
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ error: "Failed to create order" });
  }
});

// Verify Payment Route
router.post("/verify-payment", async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      bookingData,
      discountPayload,
      email,
      mobileNumber,
      DeviceType,
      DeviceUniqueId,
      IpAddress,
      Mobile_LoginId,
      VisitorsTrackingId,
    } = req.body;

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", razorpay.key_secret)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res
        .status(400)
        .json({ status: "fail", message: "Invalid signature" });
    }

    // const orders = readOrders();
    // const order = orders.find((o) => o.order_id === razorpay_order_id);

    // if (!order) {
    //   return res
    //     .status(404)
    //     .json({ status: "fail", message: "Order not found" });
    // }

    // //  Mark order as paid
    // order.status = "paid";
    // order.payment_id = razorpay_payment_id;
    // order.paid_at = new Date().toISOString();
    // writeOrders(orders);
    const {
      EventMasterid,
      SubDeatils,
      TotalTicketQty,
      total,
      BookingDate,
      passType,
      OrganizerLoginId,
      additionalFormData,
      ticketDetails = [],
    } = bookingData;

    const isCombo = passType === "Combo Pass";
    const transactionId = razorpay_payment_id;
    const paymentAmount = order.amount / 100;

    const paymentPayload = {
      EventMasterid,
      [isCombo ? "BookDate" : "BookingDate"]: BookingDate,
      MobileNo: mobileNumber,
      TotalTicketQty,
      SubDeatils: SubDeatils.map((ticket) => ({
        EventMasterid,
        BookingQty: ticket.quantity,
        TicketTypeid: ticket.TicketTypeid,
        EventPriceSchedularId: ticket.EventPriceSchedularId || 0,
        TicketAmount: ticket.ticketPrice ?? 0,
        GSTPercentage: ticket.GSTPercentage || 0,
        GstPrice: ticket.GstPrice || 0,
        WithoutGstPrice: ticket.WithoutGstPrice || 0,
        EventMaster_Seatins: ticket.EventMaster_Seatins || "",
        EventMaster_ComoboTypeid: ticket.EventMaster_ComoboTypeid || 0,
        EventMaster_SessionTypeid: ticket.EventMaster_SessionTypeid || 0,
        TicketType: ticket.TicketType,
      })),
      TranscationId: transactionId,
      Transcation_OrderId: transactionId,
      TranscationDate: new Date().toISOString(),
      TotalBookingAmount: total || 0,
      FinalAmount: paymentAmount,
      Payment: paymentAmount,
      EmailId: email || "",
      PassCreate: true,
      DeviceType: DeviceType || "shopify",
      ...discountPayload,
    };

    const apiUrl =
      passType === "Combo Pass"
        ? `${process.env.API_BASE_URL}/api/Payment/comboProcessTransaction`
        : passType === "Session Pass"
        ? `${process.env.API_BASE_URL}/api/Payment/sessionProcessTransaction`
        : `${process.env.API_BASE_URL}/api/Payment`;

    const token = req.headers["authorization"] || "";

    const finalizeRes = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify(paymentPayload),
    });

    const finalizeResult = await finalizeRes.json();

    // ✅ Track Visitor
    const Details = ticketDetails.map((ticket) => ({
      EventMaster_TicketTypeId: ticket?.TicketTypeid,
      TicketType:
        passType === "Combo Pass"
          ? "combo"
          : passType === "Session Pass"
          ? "season"
          : "single",
      BookingTicketQty: ticket?.quantity,
      PerTicketAmt: ticket?.ticketPrice,
    }));

    const trackingRes = await trackVisitors({
      VisitorsTrackingId,
      DeviceUniqueId,
      DeviceType,
      IpAddress,
      Mobile_LoginId,
      EventMasterId: EventMasterid,
      OrganizerLoginId,
      IsFinalBooking: true,
      IsClickOnEvent: true,
      IsClickOnVenues: true,
      IsClickOnDateTime: true,
      IsClickOnTicketType: true,
      IsClickOnCheckout: true,
      Details,
    });

    let additionalFormResult = null;

    if (additionalFormData?.length && bookTicketId) {
      const answerList = Object.entries(additionalFormData[0]).map(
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
      const submitRes = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitAnswersPayload),
      });

      additionalFormResult = await submitRes.json();
    }

    return res.json({
      success: true,
      message: "Payment verified and booking completed.",
      finalizeResult,
      trackingInfo: {
        EventMasterId: EventMasterid,
        OrganizerLoginId,
      },
      minimalBookingData: {
        passType,
        ticketDetails,
      },
      additionalFormResult,
      // additionalFormData: bookingData?.additionalFormData || [],
      trackingRes,
    });
  } catch (error) {
    console.error("❌ Error in /verify-payment:", error);
    return res
      .status(500)
      .json({ status: "fail", message: "Internal Server Error" });
  }
});

module.exports = router;
