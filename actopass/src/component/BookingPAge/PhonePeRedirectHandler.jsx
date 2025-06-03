import { useEffect } from "react";
import { sha256 } from "js-sha256";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useSnackbar } from "notistack";

const PhonePeRedirectHandler = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    const checkPaymentStatus = async () => {
      const merchantTransactionId = params.get("transactionId");
      const merchantId = "TESTPGPAYUATX";
      const salt_Key = "b80c575a-a6b6-4c42-8e6b-9b22d35d894c";
      const saltIndex = 1;

      const urlPath = `/pg/v1/status/${merchantId}/${merchantTransactionId}`;
      const toHash = urlPath + salt_Key;
      const xVerify = sha256(toHash) + "###" + saltIndex;

      try {
        const res = await fetch(
          `https://api-preprod.phonepe.com/apis/pg-sandbox${urlPath}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "X-VERIFY": xVerify,
              "X-MERCHANT-ID": merchantId,
            },
          }
        );
        const result = await res.json();
        const status = result?.data?.state;

        if (status === "COMPLETED") {
          enqueueSnackbar("Payment Successful!", { variant: "success" });
        } else if (status === "PENDING") {
          enqueueSnackbar("Payment is Pending!", { variant: "info" });
          navigate("/");
        } else {
          enqueueSnackbar("Payment Failed!", { variant: "error" });
          navigate("/");
        }
      } catch (error) {
        console.error("Error verifying payment status:", error);
        enqueueSnackbar("Error verifying payment!", { variant: "error" });
      }
    };

    checkPaymentStatus();
  }, [params, enqueueSnackbar]);

  return (
    <p style={{ textAlign: "center", marginTop: 80 }}>
      Verifying your payment...
    </p>
  );
};

export default PhonePeRedirectHandler;
