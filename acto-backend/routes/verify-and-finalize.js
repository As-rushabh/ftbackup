const express = require("express");
require("dotenv").config();
const { generateXVerify } = require("../utils/verifyUtils");

const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

const router = express.Router();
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

router.post("/verify-and-finalize", async (req, res) => {
  const { transactionId } = req.body;

  if (!transactionId) {
    return res
      .status(400)
      .json({ success: false, message: "Missing or invalid transaction data" });
  }
  try {
    const verifyUrl = `${process.env.PHONE_PE_VERIFY_URL}/${process.env.MERCHANT_ID}/${transactionId}`;
    const urlPath = `/pg/v1/status/${process.env.MERCHANT_ID}/${transactionId}`;

    const xVerify = generateXVerify(
      "",
      urlPath,
      process.env.SALT,
      process.env.SALT_INDEX
    );

    // const verifyRes = await fetch(verifyUrl, {
    //   method: "GET",
    //   headers: {
    //     "Content-Type": "application/json",
    //     "X-VERIFY": xVerify,
    //     "X-MERCHANT-ID": process.env.MERCHANT_ID,
    //   },
    // });

    // const verifyResult = await verifyRes.json();
    // const status = verifyResult?.data?.state;
    // const paymentAmount = Number(verifyResult?.data?.amount) / 100;
    const verifyRes = await fetch(verifyUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-VERIFY": xVerify,
        "X-MERCHANT-ID": process.env.MERCHANT_ID,
      },
    });

    const rawResponse = await verifyRes.text();
    let verifyResult;

    verifyResult = JSON.parse(rawResponse);
    const status = verifyResult?.data?.state;
    const paymentAmount = Number(verifyResult?.data?.amount) / 100;

    if (status === "COMPLETED") {
      const savedData = global.tempStore?.[transactionId];

      if (!savedData || !savedData.bookingData) {
        return res
          .status(404)
          .json({ success: false, message: "Booking data not found" });
      }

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
      const {
        EventMasterid,
        SubDeatils,
        TotalTicketQty,
        total,
        BookingDate,
        passType,
        OrganizerLoginId,
      } = bookingData;

      const isCombo = passType === "Combo Pass";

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
        DeviceType: "shopify",
        ...discountPayload,
      };
      const apiUrl =
        passType === "Combo Pass"
          ? `${process.env.API_BASE_URL}/api/Payment/comboProcessTransaction`
          : passType === "Session Pass"
          ? `${process.env.API_BASE_URL}/api/Payment/sessionProcessTransaction`
          : `${process.env.API_BASE_URL}/api/Payment`;
      const token = req.headers["authorization"];

      const finalizeRes = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(paymentPayload),
      });

      const finalizeResult = await finalizeRes.json();
      //  Track Visitor Data Here (BEFORE res.json)
      const ticketDetails = bookingData?.ticketDetails || [];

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
      delete global.tempStore[transactionId];
      return res.json({
        success: true,
        message: "Payment and booking verified successfully.",
        finalizeResult,
        additionalFormData: bookingData?.additionalFormData || [],
        trackingInfo: {
          EventMasterId: bookingData?.EventMasterid || 0,
          OrganizerLoginId: bookingData?.OrganizerLoginId || 0,
        },
        minimalBookingData: {
          passType: bookingData?.passType,
          ticketDetails: bookingData?.ticketDetails || [],
        },
        trackingRes,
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

module.exports = router;
