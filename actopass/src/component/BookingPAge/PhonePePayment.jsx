import { sha256 } from "js-sha256";
import {
  generateCustomerUniqueId,
  generateUniqueKey,
} from "../../utils/Function";

export const initiatePhonePePayment = async ({
  mobileNumber,
  name,
  eventName,
  paymentAmount,
}) => {
  try {

    const merchantId = "TEST-M22TURVQQ6MY4_25041";
    // const salt_Key = "b80c575a-a6b6-4c42-8e6b-9b22d35d894c";
    const salt_Key = "172d78ca-4987-4394-b098-86225a290cfa";
    const saltIndex = 1;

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

    const paymentData = {
      merchantId,
      merchantTransactionId,
      merchantUserId,
      amount: paymentAmount * 100,
      mobileNumber,
      callbackUrl: `http://localhost:5173/phonepe-redirect?transactionId=${merchantTransactionId}`,
      paymentInstrument: {
        type: "PAY_PAGE",
      },
    };

    const payload = JSON.stringify(paymentData);
    const payloadBase64 = btoa(payload);
    const toHash = payloadBase64 + "/pg/v1/pay" + salt_Key;
    const xVerify = sha256(toHash) + "###" + saltIndex;
    const response = await fetch(
      "https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/pay",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-VERIFY": xVerify,
        },
        body: JSON.stringify({
          request: payloadBase64,
        }),
      }
    );

    const result = await response.json();
    if (
   
      result?.success &&
      result?.data?.instrumentResponse?.redirectInfo?.url
    ) {
      window.location.href = result.data.instrumentResponse.redirectInfo.url;
    } else {
      alert("Payment initiation failed.");
      console.error(result);
    }
  } catch (error) {
    console.error("PhonePe payment error:", error);
    alert("Something went wrong!");
  }
};
