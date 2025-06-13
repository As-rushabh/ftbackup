import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  CircularProgress,
  Typography,
  Paper,
  Stack,
  Button,
  Container,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";
import { sha256 } from "js-sha256";
import { images } from "../image";
import { useSelector, useDispatch } from "react-redux";
import {
  clearPaymentInitResponse,
  setPaymentInitResponse,
} from "../../Redux/Slice/bookingSlice";
import { useCreatePaymentMutation } from "../../Redux/Apislice/paymentSlice";
import { useSubmitEventAnswersMutation } from "../../Redux/Apislice/QuestionForm";

const PhonePeRedirectHandler = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [createPayment] = useCreatePaymentMutation();
  const [submitEventAnswers] = useSubmitEventAnswersMutation();
  const dispatch = useDispatch();
  const [bookingInitData, setBookingInitData] = useState(null);
  const [status, setStatus] = useState("loading");
  const hasNotifiedRef = useRef(false);
  const bookingFinalizedRef = useRef(false);
  // const { paymentPayload, passType, phonePeRes, bookingData } = useSelector(
  //   (state) => state.booking
  // );

  // 🔁 Try restoring from sessionStorage if Redux is empty
  // useEffect(() => {
  //   if (!paymentPayload || !passType || !bookingData) {
  //     const saved = sessionStorage.getItem("bookingInitData");
  //     if (saved) {
  //       const { paymentPayload, passType, phonePeRes, bookingData } =
  //         JSON.parse(saved);
  //       console.log(
  //         "session data",
  //         paymentPayload,
  //         passType,
  //         phonePeRes,
  //         bookingData
  //       );
  //     }
  //   }
  // }, [paymentPayload, passType, phonePeRes, bookingData]);

  useEffect(() => {
    const saved = sessionStorage.getItem("bookingInitData");
    const parsed = JSON.parse(saved);
    if (saved) {
      setBookingInitData(parsed);
    }

    const checkPaymentStatus = async () => {
      const merchantTransactionId = params.get("transactionId");
      const redirectPath = params.get("redirect") || "/your-orders";

      if (!merchantTransactionId) {
        enqueueSnackbar("Missing transaction ID!", { variant: "error" });
        navigate("/");
        return;
      }

      const cacheKey = `paymentStatus_${merchantTransactionId}`;
      const merchantId = "TESTPGPAYUATX";
      const saltKey = "b80c575a-a6b6-4c42-8e6b-9b22d35d894c";
      const saltIndex = 1;
      const urlPath = `/pg/v1/status/${merchantId}/${merchantTransactionId}`;
      const xVerify = sha256(urlPath + saltKey) + "###" + saltIndex;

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
        console.log("Payment status result:", result);

        const paymentStatus = result?.data?.state;

        if (!hasNotifiedRef.current) {
          const messageMap = {
            COMPLETED: ["Payment Successful!", "success"],
            PENDING: ["Payment is Pending!", "info"],
            FAILED: ["Payment Failed!", "error"],
          };

          const [msg, variant] = messageMap[paymentStatus] || [
            "Unknown Payment Status",
            "warning",
          ];

          enqueueSnackbar(msg, { variant });
          hasNotifiedRef.current = true;
        }

        if (paymentStatus === "COMPLETED") {
          setStatus("success");
          sessionStorage.setItem(cacheKey, "success");
          finalizeBooking(parsed);
          setTimeout(() => navigate("/your-orders"), 6000);
        } else if (paymentStatus === "PENDING") {
          setStatus("pending");
          sessionStorage.setItem(cacheKey, "pending");
          setTimeout(() => navigate("/"), 3000);
        } else {
          setStatus("failed");
          sessionStorage.setItem(cacheKey, "failed");
          setTimeout(() => navigate("/"), 3000);
        }
      } catch (error) {
        console.error("Error verifying payment status:", error);
        setStatus("failed");
        enqueueSnackbar("Error verifying payment!", { variant: "error" });
        setTimeout(() => navigate("/"), 3000);
      }
    };

    checkPaymentStatus();
  }, []);

  const finalizeBooking = async (initData) => {
    if (bookingFinalizedRef.current) return; 
    bookingFinalizedRef.current = true;
    const { paymentPayload, passType, bookingData } = initData || {};

    console.log("Finalizing booking with data:", {
      paymentPayload,
      passType,
      bookingData,
    });

    try {
      const response = await createPayment({
        type: bookingData?.passType || passType,
        payload: paymentPayload,
      }).unwrap();

      const isSuccess =
        response?.responsecode === "0" &&
        response?.responsemessage?.toLowerCase() === "success";

      console.log(
        "booking form data",
        response,
        isSuccess,
        bookingData?.additionalFormData,
        paymentPayload
      );

      if (isSuccess) {
        enqueueSnackbar("Booking Confirmed!", { variant: "success" });
        sessionStorage.removeItem("bookingInitData");

        if (bookingData?.additionalFormData) {
          const payload = bookingData.additionalFormData.map(
            (userData, index) => {
              const answerList = Object.entries(userData)
                .map(([key, value]) => {
                  const questionId = parseInt(key);
                  if (isNaN(questionId)) return null;
                  let answer = Array.isArray(value)
                    ? value.join(",")
                    : typeof value === "object" && value?.ImageName
                    ? value.ImageName
                    : value;
                  return {
                    EventMaster_Questionid: questionId,
                    Answer: answer,
                  };
                })
                .filter(Boolean);

              return {
                BookTicketid: index + 1,
                User: `user_${index + 1}`,
                AnswerDetailsList: answerList,
              };
            }
          );

          try {
            const submitRes = await submitEventAnswers(payload).unwrap();
          } catch (err) {
            console.error("❌ Error submitting form answers:", err);
            enqueueSnackbar("Failed to submit attendee form data.", {
              variant: "warning",
            }); 
          }
        }
      }
    } catch (err) {
      console.log("❌ createPayment error:", err);
      const errorMsg = err?.data?.message || err?.message || "Payment failed!";
      enqueueSnackbar(`Payment Error: ${errorMsg}`, { variant: "error" });
    }
  };

  const getStatusUI = () => {
    switch (status) {
      case "success":
        return {
          icon: <CheckCircleIcon sx={{ fontSize: 64, color: "#4caf50" }} />,
          text: "Payment Successful!",
        };
      case "failed":
        return {
          icon: <ErrorIcon sx={{ fontSize: 64, color: "#f44336" }} />,
          text: "Payment Failed!",
        };
      case "pending":
        return {
          icon: <HourglassEmptyIcon sx={{ fontSize: 64, color: "#ff9800" }} />,
          text: "Payment Pending…",
        };
      default:
        return {
          icon: <CircularProgress size={64} />,
          text: "Verifying your payment…",
        };
    }
  };

  const { icon, text } = getStatusUI();
  const showConfirmationButtons = status === "success";

  return (
    <Container
      maxWidth="sm"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper
        elevation={2}
        sx={{
          p: 4,
          borderRadius: 4,
          width: "100%",
          textAlign: "center",
          bgcolor: "#fff",
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Box component="img" src={images.logo} alt="Logo" />

          {icon}
          <Typography variant="h6" fontWeight={600}>
            {text}
          </Typography>

          {showConfirmationButtons && (
            <Stack direction="row" spacing={2} mt={2}>
              <Button
                variant="contained"
                color="success"
                onClick={() => navigate("/your-orders")}
              >
                View Tickets
              </Button>
              <Button variant="outlined" onClick={() => navigate("/")}>
                Continue
              </Button>
            </Stack>
          )}

          {status !== "loading" && (
            <Typography variant="body2" color="text.secondary" mt={1}>
              Redirecting you shortly…
            </Typography>
          )}
        </Stack>
      </Paper>
    </Container>
  );
};

export default PhonePeRedirectHandler;
