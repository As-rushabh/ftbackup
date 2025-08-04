router.post("/verify-and-finalize", async (req, res) => {
  const { transactionId } = req.body;
  const token = req.headers["authorization"];
  const savedData = global.tempStore?.[transactionId];

  if (!transactionId || !savedData || !savedData.bookingData) {
    return res
      .status(400)
      .json({ success: false, message: "Missing or invalid transaction data" });
  }

  try {
    let status = "FAILED";
    let paymentAmount = 0;

    // ✅ Check if it's Razorpay by checking if it exists in local orders file
    const orders = readOrders();
    const order = orders.find((o) => o.payment_id === transactionId);

    if (order) {
      console.log("🧾 Razorpay payment found");
      status = order.status === "paid" ? "COMPLETED" : "FAILED";
      paymentAmount = order.amount / 100; // Convert from paise to ₹
    } else {
      // 🔁 Fallback to PhonePe verification
      const verifyUrl = `${process.env.PHONE_PE_VERIFY_URL}/${process.env.MERCHANT_ID}/${transactionId}`;
      const urlPath = `/pg/v1/status/${process.env.MERCHANT_ID}/${transactionId}`;

      const xVerify = generateXVerify(
        "",
        urlPath,
        process.env.SALT,
        process.env.SALT_INDEX
      );

      const verifyRes = await fetch(verifyUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-VERIFY": xVerify,
          "X-MERCHANT-ID": process.env.MERCHANT_ID,
        },
      });

      const verifyResult = await verifyRes.json();
      status = verifyResult?.data?.state;
      paymentAmount = Number(verifyResult?.data?.amount || 0) / 100;
    }

    if (status === "COMPLETED") {
      // 🧩 Use existing ticket generation logic
      const {
        bookingData,
        discountPayload,
        mobileNumber,
        email,
        VisitorsTrackingId,
        DeviceUniqueId,
        DeviceType,
        IpAddress,
        Mobile_LoginId,
      } = savedData;

      // ... (rest of your existing logic for generating ticket)
      // Just reuse what you've already written for PhonePe – it's working

      delete global.tempStore[transactionId];
      return res.json({
        success: true,
        message: "Payment and booking verified successfully.",
        // include result, tracking etc.
      });
    } else {
      return res
        .status(400)
        .json({ success: false, message: "Payment not completed" });
    }
  } catch (err) {
    console.error("❌ verify-and-finalize error", err);
    return res
      .status(500)
      .json({ success: false, message: "Error verifying payment" });
  }
});
