// import { sha256 } from "js-sha256";
// import {
//   generateCustomerUniqueId,
//   generateUniqueKey,
// } from "../../utils/Function";
// import CONFIG from "../../config";

// export const initiatePhonePePayment = async ({
//   mobileNumber,
//   name,
//   eventName,
//   paymentAmount,
// }) => {
//   try {
//     const { MERCHANT_ID, SALT, SALT_INDEX, BASE_URL, PHONE_PE_PAY_URL } =
//       CONFIG;

//     const merchantTransactionId = generateUniqueKey(
//       mobileNumber,
//       name,
//       paymentAmount
//     );
//     const merchantUserId = generateCustomerUniqueId(
//       name,
//       mobileNumber,
//       eventName
//     );

//     const redirectUrl = `${BASE_URL}/phonepe-redirect?transactionId=${merchantTransactionId}&redirect=/your-orders`;

//     const paymentData = {
//       merchantId: MERCHANT_ID,
//       merchantTransactionId,
//       merchantUserId,
//       amount: paymentAmount * 100,
//       mobileNumber,
//       callbackUrl: "",
//       redirectUrl,
//       paymentInstrument: { type: "PAY_PAGE" },
//     };

//     const payloadJson = JSON.stringify(paymentData);
//     const payloadBase64 = btoa(unescape(encodeURIComponent(payloadJson)));

//     const toHash = payloadBase64 + "/pg/v1/pay" + SALT;
//     const xVerify = sha256(toHash) + "###" + SALT_INDEX;

//     const res = await fetch(PHONE_PE_PAY_URL, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "X-VERIFY": xVerify,
//       },
//       body: JSON.stringify({ request: payloadBase64 }),
//     });

//     const result = await res.json();
//     console.log("phone pay", result);

//     if (result?.success) {
//       const redirect =
//         result.data.instrumentResponse.redirectInfo.url || redirectUrl;
//       return {
//         success: true,
//         merchantTransactionId: result.data.merchantTransactionId,
//         merchantOrderId:
//           result.data.merchantOrderId || result.data.merchantTransactionId,
//         transactionDate: result.data.transactionDate,
//         redirectUrl: redirect,
//       };
//     }

//     console.error("PhonePe failed:", result);
//     return { success: false, message: "Payment initiation failed." };
//   } catch (err) {
//     console.error("PhonePe error:", err);
//     return { success: false, message: "Payment exception." };
//   }
// };
