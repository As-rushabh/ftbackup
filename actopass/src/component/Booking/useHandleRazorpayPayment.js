import CONFIG from "../../config";

export const useHandleRazorpayPayment = () => {
  const handleRazorpayPayment = async ({
    amount,
    mobile,
    name,
    email,
    bookingData,
    discountPayload,
    enqueueSnackbar,
    VisitorsTrackingId,
    DeviceUniqueId,
    DeviceType,
    IpAddress,
    Mobile_LoginId,
    setIsVerifying,
  }) => {
    try {
      const receipt = `receipt_${Date.now()}`;
      const response = await fetch("/gateway/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, currency: "INR", receipt }),
      });

      const order = await response.json();
      if (!response.ok) throw new Error(order.error || "Order creation failed");

      const options = {
        key: CONFIG.RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Fast Ticket",
        description: "Fast Ticket Transaction",
        order_id: order.id,
        prefill: { name, email, contact: mobile },
        theme: { color: "#6e2bc9" },
        handler: async (response) => {
          try {
            // sessionStorage.setItem(
            //   "bookingData",
            //   JSON.stringify({
            //     ...bookingData,
            //     mobileNumber: mobile,
            //     email: email,
            //   })
            // );
            // sessionStorage.setItem(
            //   "discountPayload",
            //   JSON.stringify(discountPayload)
            // );
            setIsVerifying(true);
            const verifyRes = await fetch("/gateway/razorpay/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                bookingData,
                discountPayload,
                VisitorsTrackingId,
                mobileNumber: mobile,
                email,
                DeviceUniqueId,
                DeviceType,
                IpAddress,
                Mobile_LoginId,
              }),
            });

            const data = await verifyRes.json();
            setIsVerifying(false);
            if (!verifyRes.ok) {
              enqueueSnackbar(data.message || "Payment verification failed", {
                variant: "error",
              });
              return;
            }
            console.log("✅ Payment Verification Response:", data);
            if (data.success) {
              sessionStorage.setItem(
                "verifiedPaymentData",
                JSON.stringify(data)
              );
              window.location.href = `/payment-success?razorpay_payment_id=${response.razorpay_payment_id}`;
            } else {
              enqueueSnackbar("Payment verification failed", {
                variant: "error",
              });
            }
          } catch (err) {
            enqueueSnackbar("Handler error: " + err.message, {
              variant: "error",
            });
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
