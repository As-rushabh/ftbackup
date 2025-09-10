import CONFIG from "../../config";

export const useHandleRazorpayPayment = () => {
  const handleRazorpayPayment = async ({
    amount,
    mobile,
    name,
    email,
    enqueueSnackbar,
    setIsVerifying,
    Transcation_OrderId,
    BookTicket_Tempid,
    passType,
  }) => {
    try {
      const options = {
        key: CONFIG.RAZORPAY_KEY_ID,
        amount,
        currency: "INR",
        name: "Fast Ticket",
        description: "Fast Ticket Transaction",
        order_id: Transcation_OrderId,
        prefill: { name, email, contact: mobile },
        theme: { color: "#6e2bc9" },
        handler: async (response) => {
          try {
            if (
              !response?.razorpay_order_id ||
              !response?.razorpay_payment_id ||
              !response?.razorpay_signature
            ) {
              enqueueSnackbar("Payment failed or cancelled", {
                variant: "error",
              });
              window.location.href = `/payment-success?status=failed&amount=${amount}&txnId=${Transcation_OrderId}`;
              return;
            }

            setIsVerifying(true);

            setTimeout(() => {
              setIsVerifying(false);
              window.location.href = `/payment-success?status=success&BookTicket_Tempid=${BookTicket_Tempid}&passType=${passType}&amount=${amount}&txnId=${response.razorpay_payment_id}`;
            }, 3000);
          } catch (err) {
            enqueueSnackbar("Handler error: " + err.message, {
              variant: "error",
            });
            window.location.href = `/payment-success?status=failed&amount=${amount}&txnId=${Transcation_OrderId}`;
          }
        },
      };

      const rzp = new Razorpay(options);
      rzp.open();
    } catch (error) {
      enqueueSnackbar(error.message || "Razorpay init failed", {
        variant: "error",
      });
    }
  };

  return { handleRazorpayPayment };
};
