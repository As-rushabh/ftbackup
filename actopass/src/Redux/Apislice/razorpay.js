// import { useRazorpay, RazorpayOrderOptions } from "react-razorpay";

// const CREATE_ORDER_ID = "https://api.razorpay.com/v1/orders";
// const initiateRazorpayPayment = async (
//   paymentPayload,
//   finalizeBooking,
//   setClicked
// ) => {
//   const { TotalBookingAmount, EventMasterid, MobileNo, EmailId } =
//     paymentPayload;

//   try {
//     const response = await fetch(`${CREATE_ORDER_ID}`, {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `Basic cnpwX2xpdmVfNDNWZHVKalJFTWlFakk6b0pYVlVHTFRjV1pJMkVrS3h6UGI3T3c0`,
//       },
//       body: JSON.stringify({
//         amount: TotalBookingAmount * 100,
//         currency: "INR",
//         receipt: `actopass-${Date.now()}`,
//         partial_payment: false,
//         first_payment_min_amount: TotalBookingAmount * 100,
//         notes: {
//           eventMasterId: EventMasterid,
//           mobileNumber: MobileNo,
//         },
//       }),
//     });

//     const data = await response.json();

//     if (!data.id) {
//       throw new Error("Failed to create Razorpay order");
//     }

//     const options = {
//       key: "rzp_live_43VduJjREMiEjI",
//       amount: TotalBookingAmount * 100,
//       currency: "INR",
//       name: "Actopass",
//       description: "Event Booking",
//       image:
//         "https://actopassdev.actoscript.com/Content/Image/ActoPasslogo.png",
//       order_id: data.id,
//       handler: function (response) {
//         paymentPayload.TranscationId = response.razorpay_payment_id;
//         paymentPayload.Transcation_OrderId = response.razorpay_order_id;
//         finalizeBooking(paymentPayload);
//       },
//       prefill: {
//         name: localStorage.getItem("FirstName") || "",
//         contact: MobileNo,
//         email:
//           EmailId || localStorage.getItem("EmailId") || "noreply@actopass.com",
//       },
//       theme: {
//         color: "#9C27B0",
//       },
//     };

//     const razorpay = new window.Razorpay(options);
//     razorpay.open();

//     razorpay.on("payment.failed", function () {
//       alert("Payment was cancelled. Please try again.");
//       setClicked(false);
//     });
//   } catch (err) {
//     console.error("Razorpay init error:", err);
//     alert("Something went wrong while initiating payment.");
//     setClicked(false);
//   }
// };

// export default initiateRazorpayPayment;
