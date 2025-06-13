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
    const merchantId = "TESTPGPAYUATX";
    const salt_Key = "b80c575a-a6b6-4c42-8e6b-9b22d35d894c";
    const saltIndex = 1;
    const baseUrl = window.location.origin;

    // const baseUrl = "https://actopassweb.actoscript.com";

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
    // Construct the redirect URL
    const redirectUrl = `${baseUrl}/phonepe-redirect?transactionId=${merchantTransactionId}&redirect=/your-orders`;

    const paymentData = {
      merchantId,
      merchantTransactionId,
      merchantUserId,
      amount: paymentAmount * 100,
      mobileNumber,

      callbackUrl: "",
      redirectUrl,
      paymentInstrument: {
        type: "PAY_PAGE",
      },
    };

    const payload = JSON.stringify(paymentData);
    const payloadBase64 = btoa(unescape(encodeURIComponent(payload)));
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
      const {
        data: {
          merchantTransactionId = "",
          merchantOrderId = "",
          transactionDate = new Date().toISOString(),
          instrumentResponse: { redirectInfo: { url: redirectUrl } = {} } = {},
        } = {},
      } = result;

      return {
        success: result?.success,
        merchantTransactionId,
        merchantOrderId: merchantOrderId || merchantTransactionId,
        transactionDate,
        redirectUrl,
      };
    } else {
      console.error("PhonePe response error:", result);
      return { success: false, message: "PhonePe payment initiation failed." };
    }
  } catch (error) {
    console.error("PhonePe exception:", error);
    return { success: false, message: "Error during PhonePe payment." };
  }
};
