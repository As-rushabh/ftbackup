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
import { useSelector } from "react-redux";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";
import { useSnackbar } from "notistack";
import { sha256 } from "js-sha256";
import { images } from "../image";
import CONFIG from "../../config";
import { useTrackVisitorMutation } from "../../Redux/Apislice/visitorsTracking";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";

const PhonePeRedirectHandler = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [status, setStatus] = useState("loading");
  const [isFinalizing, setIsFinalizing] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const hasNotifiedRef = useRef(false);
  const hasFinalizedRef = useRef(false);
  const hasCheckedStatusRef = useRef(false);
  const hasCelebratedRef = useRef(false);
  const [trackVisitor] = useTrackVisitorMutation();
  const { DeviceUniqueId, DeviceType, IpAddress, Mobile_LoginId } = useSelector(
    (state) => state.tracking
  );
  const merchantTransactionId = params.get("transactionId");
  const redirectPath = params.get("redirect") || "/your-orders";

  const finalizeBackendBooking = async () => {
    if (hasFinalizedRef.current || !merchantTransactionId) return;
    hasFinalizedRef.current = true;

    setIsFinalizing(true);
    const token =
      localStorage.getItem("AuthorizationKey") || user?.AuthorizationKey;
    try {
      const response = await fetch("/gateway/finalize/verify-and-finalize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ transactionId: merchantTransactionId }),
      });

      const result = await response.json();
      if (result?.success) {
        enqueueSnackbar("Thank you! Your ticket booking is confirmed.", {
          variant: "success",
        });

        const { finalizeResult, additionalFormData } = result;
        const bookTicketId = finalizeResult?.bookticketid;
        const userMobile = user?.MobileNo || localStorage.getItem("MobileNo");

        // TRACK VISITOR FOR FINAL BOOKING
        trackVisitor({
          ...result.trackingInfo,
          DeviceUniqueId,
          DeviceType,
          IpAddress,
          Mobile_LoginId,
          IsFinalBooking: true,
          IsClickOnEvent: false,
          IsClickOnVenues: false,
          IsClickOnDateTime: false,
          IsClickOnTicketType: false,
        });

        if (additionalFormData?.length && bookTicketId) {
          const answerList = Object.entries(additionalFormData[0]).map(
            ([questionId, value]) => {
              let answer = "";

              if (Array.isArray(value)) {
                answer = value.join(", ");
              } else if (typeof value === "object" && value?.ImageName) {
                answer = value.ImageName;
              } else {
                answer = value;
              }
              return {
                EventMaster_Questionid: parseInt(questionId),
                Answer: answer,
              };
            }
          );

          const submitAnswersPayload = [
            {
              BookTicketid: bookTicketId,
              User: userMobile,
              AnswerDetailsList: answerList,
            },
          ];

          await fetch("/gateway/event/submit-answers", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(submitAnswersPayload),
          });
        }
      } else {
        enqueueSnackbar("Booking failed: " + result.message, {
          variant: "error",
        });
      }
    } catch (error) {
      console.error("Finalize booking error:", error);
      enqueueSnackbar("Server error finalizing booking", { variant: "error" });
    } finally {
      setIsFinalizing(false);
    }
  };

  useEffect(() => {
    const checkPaymentStatus = async () => {
      if (!merchantTransactionId || hasCheckedStatusRef.current) return;
      hasCheckedStatusRef.current = true;

      const { MERCHANT_ID, SALT, SALT_INDEX, PHONE_PE_BASE_URL } = CONFIG;
      const urlPath = `/pg/v1/status/${MERCHANT_ID}/${merchantTransactionId}`;
      const xVerify = sha256(urlPath + SALT) + "###" + SALT_INDEX;

      try {
        const res = await fetch(`${PHONE_PE_BASE_URL}${urlPath}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "X-VERIFY": xVerify,
            "X-MERCHANT-ID": MERCHANT_ID,
          },
        });

        const result = await res.json();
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
          // 🎉 Confetti only once
          if (!hasCelebratedRef.current) {
            confetti({
              particleCount: 150,
              spread: 100,
              origin: { y: 0.6 },
            });
            hasCelebratedRef.current = true;
          }
          await finalizeBackendBooking();

          setTimeout(() => {
            navigate(redirectPath, { replace: true });
          }, 5000);
        } else if (paymentStatus === "PENDING") {
          setStatus("pending");
          setTimeout(() => {
            navigate("/", { replace: true });
          }, 3000);
        } else {
          setStatus("failed");
          setTimeout(() => {
            navigate("/", { replace: true });
          }, 3000);
        }
      } catch (error) {
        console.error("Error verifying payment status:", error);
        setStatus("failed");
        enqueueSnackbar("Error verifying payment!", { variant: "error" });
        setTimeout(() => navigate("/"), 3000);
      }
    };

    checkPaymentStatus();
  }, [merchantTransactionId, redirectPath, navigate, enqueueSnackbar]);
  useEffect(() => {
    if (status === "success") {
      const redirectTimer = setTimeout(() => {
        navigate(redirectPath || "/your-orders", { replace: true });
      }, 5000);

      return () => clearTimeout(redirectTimer);
    }
  }, [status, navigate, redirectPath]);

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
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 4,
          width: "100%",
          maxWidth: 480,
          textAlign: "center",
          bgcolor: "#ffffff",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
        }}
      >
        <Stack spacing={3} alignItems="center">
          {/* Logo */}
          <Box
            component="img"
            src={images.logo}
            alt="Actopass Logo"
            sx={{ height: "auto" }}
          />

          {/* Status Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
          >
            {icon}
          </motion.div>

          {/* Title */}
          <Typography variant="h6" fontWeight={600}>
            {text}
          </Typography>

          {/* Finalizing Text */}
          {isFinalizing && (
            <Typography variant="caption" color="text.secondary">
              Finalizing your booking…
            </Typography>
          )}

          {/* Buttons */}
          {showConfirmationButtons && (
            <Stack direction="row" spacing={2} mt={1}>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#27ae60",
                  color: "#fff",
                  fontWeight: 600,
                  "&:hover": {
                    backgroundColor: "#219653",
                  },
                }}
                onClick={() => navigate("/your-orders")}
              >
                VIEW TICKETS
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#c084fc",
                  color: "#a855f7",
                  fontWeight: 600,
                  "&:hover": {
                    backgroundColor: "#f3e8ff",
                    borderColor: "#a855f7",
                  },
                }}
                onClick={() => navigate("/")}
              >
                CONTINUE
              </Button>
            </Stack>
          )}

          {/* Redirecting Note */}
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
