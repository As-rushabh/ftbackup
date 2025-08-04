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

// Create Order Route
router.post("/create-order", async (req, res) => {
  try {
    const { amount, currency = "INR", receipt, notes = {} } = req.body;

    const options = {
      amount: req.body.amount,
      currency: req.body.currency,
      receipt: req.body.receipt,
    };
    console.log("✅ Order:", options);

    const order = await razorpay.orders.create(options);
    console.log("✅ Razorpay Order:", order);

    // Save to file
    const orders = readOrders();
    orders.push({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      status: "created",
      created_at: new Date().toISOString(),
    });
    writeOrders(orders);

    res.status(200).json(order);
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ error: "Failed to create order" });
  }
});

// Verify Payment Route
router.post("/verify-payment", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  const body = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expectedSignature = crypto
    .createHmac("sha256", razorpay.key_secret)
    .update(body)
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    const orders = readOrders();
    const order = orders.find((o) => o.order_id === razorpay_order_id);

    if (order) {
      order.status = "paid";
      order.payment_id = razorpay_payment_id;
      order.paid_at = new Date().toISOString();
      writeOrders(orders);
      console.log("Expected Signature:", expectedSignature);
      console.log("Received Signature:", razorpay_signature);
      console.log("✅ Payment verified for:", razorpay_order_id);
      // After payment verified successfully
      // global.tempStore = global.tempStore || {};
      // global.tempStore[razorpay_payment_id] = {
      //   bookingData: req.body.bookingData,
      //   discountPayload: req.body.discountPayload || {},
      //   mobileNumber: req.body.mobileNumber,
      //   email: req.body.email,
      //   VisitorsTrackingId: req.body.VisitorsTrackingId,
      //   DeviceUniqueId: req.body.DeviceUniqueId,
      //   DeviceType: req.body.DeviceType,
      //   IpAddress: req.body.IpAddress,
      //   Mobile_LoginId: req.body.Mobile_LoginId,
      // };

      res.status(200).json({
        status: "success",
        message: "Payment verified",
        payment_id: razorpay_payment_id,
      });
    } else {
      console.warn("⚠️ Order not found in file for verification");
      res.status(404).json({ status: "fail", message: "Order not found" });
    }
  } else {
    console.warn("❌ Invalid payment signature");
    res.status(400).json({ status: "fail", message: "Invalid signature" });
  }
});

module.exports = router;
