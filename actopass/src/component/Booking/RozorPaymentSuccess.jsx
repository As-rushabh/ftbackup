import React, { useEffect, useState, useRef } from "react";
import {
  CircularProgress,
  Typography,
  Stack,
  Button,
  Dialog,
  DialogContent,
  Box,
  IconButton,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import { motion } from "framer-motion";
import CloseIcon from "@mui/icons-material/Close";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import confetti from "canvas-confetti";
import {
  useComboPassMutation,
  useSessionPassMutation,
  useSinglePassMutation,
} from "../../Redux/Apislice/paymentApi";
import { useLastTrackingMutation } from "../../Redux/Apislice/paymentSlice";
import Lottie from "lottie-react";
import successAnim from "../../images/Paymentsuccess.json";
import { images } from "../image";
const RozorPaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);
  const [status, setStatus] = useState("loading");
  const [isFinalizing, setIsFinalizing] = useState(false);
  const hasCelebratedRef = useRef(false);

  const [comboPass] = useComboPassMutation();
  const [sessionPass] = useSessionPassMutation();
  const [singlePass] = useSinglePassMutation();
  const [lastTracking] = useLastTrackingMutation();

  const razorpay_payment_id = new URLSearchParams(location.search).get(
    "razorpay_payment_id"
  );
  const searchParams = new URLSearchParams(location.search);
  const visitorsTrackingId = searchParams.get("VisitorsTrackingId");
  // const bookingData = JSON.parse(sessionStorage.getItem("bookingData") || "{}");
  // const discountPayload = JSON.parse(
  //   sessionStorage.getItem("discountPayload") || "{}"
  // );
  const { DeviceUniqueId, DeviceType, IpAddress, Mobile_LoginId } = useSelector(
    (state) => state.tracking
  );

  // useEffect(() => {
  //   const finalizeBooking = async () => {
  //     if (!razorpay_payment_id || !bookingData?.SubDeatils) return;

  //     try {
  //       setIsFinalizing(true);
  //       const {
  //         EventMasterid,
  //         SubDeatils,
  //         TotalTicketQty,
  //         total,
  //         BookingDate,
  //         passType,
  //         OrganizerLoginId,
  //         email,
  //         mobileNumber,
  //         ticketDetails = [],
  //       } = bookingData;

  //       const paymentPayload = {
  //         EventMasterid,
  //         [passType === "Combo Pass" ? "BookDate" : "BookingDate"]: BookingDate,
  //         MobileNo: mobileNumber,
  //         TotalTicketQty,
  //         SubDeatils: SubDeatils.map((ticket) => ({
  //           EventMasterid,
  //           BookingQty: ticket.quantity,
  //           TicketTypeid: ticket.TicketTypeid,
  //           EventPriceSchedularId: ticket.EventPriceSchedularId || 0,
  //           TicketAmount: ticket.ticketPrice ?? 0,
  //           GSTPercentage: ticket.GSTPercentage || 0,
  //           GstPrice: ticket.GstPrice || 0,
  //           WithoutGstPrice: ticket.WithoutGstPrice || 0,
  //           EventMaster_Seatins: ticket.EventMaster_Seatins || "",
  //           EventMaster_ComoboTypeid: ticket.EventMaster_ComoboTypeid || 0,
  //           EventMaster_SessionTypeid: ticket.EventMaster_SessionTypeid || 0,
  //           TicketType: ticket.TicketType,
  //         })),
  //         TranscationId: razorpay_payment_id,
  //         Transcation_OrderId: razorpay_payment_id,
  //         TranscationDate: new Date().toISOString(),
  //         TotalBookingAmount: total || 0,
  //         FinalAmount: total,
  //         Payment: total,
  //         EmailId: email || "",
  //         PassCreate: true,
  //         DeviceType: "shopify",
  //         ...discountPayload,
  //       };

  //       const Details = ticketDetails.map((ticket) => ({
  //         EventMaster_TicketTypeId: ticket?.TicketTypeid,
  //         TicketType:
  //           passType === "Combo Pass"
  //             ? "combo"
  //             : passType === "Session Pass"
  //             ? "season"
  //             : "single",
  //         BookingTicketQty: ticket?.quantity,
  //         PerTicketAmt: ticket?.ticketPrice,
  //       }));

  //       let result;
  //       if (passType === "Combo Pass") {
  //         result = await comboPass(paymentPayload).unwrap();
  //       } else if (passType === "Session Pass") {
  //         result = await sessionPass(paymentPayload).unwrap();
  //       } else {
  //         result = await singlePass(paymentPayload).unwrap();
  //       }

  //       if (result?.responsecode === "0") {
  //         setStatus("success");

  //         if (!hasCelebratedRef.current) {
  //           confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
  //           hasCelebratedRef.current = true;
  //         }

  //         if (IpAddress) {
  //           await lastTracking({
  //             VisitorsTrackingId: visitorsTrackingId,
  //             DeviceUniqueId,
  //             DeviceType,
  //             IpAddress,
  //             Mobile_LoginId,
  //             EventMasterId: EventMasterid,
  //             OrganizerLoginId,
  //             IsFinalBooking: true,
  //             IsClickOnEvent: true,
  //             IsClickOnVenues: true,
  //             IsClickOnDateTime: true,
  //             IsClickOnTicketType: true,
  //             IsClickOnCheckout: true,
  //             Details,
  //           });
  //         }

  //         setTimeout(() => {
  //           navigate("/your-orders", { replace: true });
  //         }, 5000);
  //       } else {
  //         setStatus("failed");
  //       }
  //     } catch (err) {
  //       console.error("Booking finalization error:", err);
  //       setStatus("failed");
  //     } finally {
  //       setIsFinalizing(false);
  //     }
  //   };

  //   finalizeBooking();
  // }, []);
  useEffect(() => {
    const finalizeBooking = async () => {
      const data = JSON.parse(
        sessionStorage.getItem("verifiedPaymentData") || "{}"
      );
      if (!data || typeof data !== "object" || !data?.success) {
        navigate("/404", { replace: true });
        return;
      }
      const success = data?.success;

      try {
        setIsFinalizing(true);

        if (success) {
          setStatus("success");

          // Auto redirect after 5 seconds
          setTimeout(() => {
            sessionStorage.removeItem("verifiedPaymentData");
            navigate("/your-orders", { replace: true });
          }, 3000);
        } else {
          setStatus("failed");
        }
      } catch (err) {
        setStatus("failed");
      } finally {
        setIsFinalizing(false);
      }
    };

    finalizeBooking();
  }, []);
  useEffect(() => {
    window.history.replaceState(null, "", "/payment-success");
  }, []);
  useEffect(() => {
    const handleBack = (e) => {
      e.preventDefault();
      window.history.pushState(null, "", window.location.href);
    };

    window.addEventListener("popstate", handleBack);
    return () => window.removeEventListener("popstate", handleBack);
  }, []);
  useEffect(() => {
    if (status === "success" && !hasCelebratedRef.current) {
      confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
      hasCelebratedRef.current = true;
    }
    if (status === "failed") {
      setTimeout(() => {
        sessionStorage.removeItem("verifiedPaymentData");
        navigate("/404", { replace: true });
      }, 5000);
    }
  }, [status, navigate]);
  useEffect(() => {
    if (status === "loading") {
      const timer = setTimeout(() => {
        setStatus("failed");
      }, 10000); // Set timeout to 10 seconds
      return () => clearTimeout(timer);
    }
  }, [status]);
  useEffect(() => {
    return () => {
      sessionStorage.removeItem("verifiedPaymentData");
    };
  }, []);
  const getStatusUI = () => {
    switch (status) {
      case "success":
        return {
          icon: (
            <Box sx={{ width: 150, height: 150 }}>
              <Lottie animationData={successAnim} loop={false} />
            </Box>
          ),
          text: "Booking Successful!",
          subText: "Your ticket is confirmed.",
        };
      case "failed":
        return {
          icon: <ErrorIcon sx={{ fontSize: 64, color: "#f44336" }} />,
          text: "Booking Failed!",
          subText: "Something went wrong. Please try again.",
        };
      default:
        return {
          icon: (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CircularProgress size={32} />
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 500,
                  animation: "dots 1.5s steps(3, end) infinite",
                }}
              >
                Finalizing your booking<span>.</span>
                <span>.</span>
                <span>.</span>
              </Typography>
            </Box>
          ),
          text: "Please wait",
          subText: "Do not refresh or press back.",
        };
    }
  };

  const { icon, text, subText } = getStatusUI();

  return (
    <Dialog
      open={open}
      onClose={() => {
        if (status !== "loading") {
          sessionStorage.removeItem("verifiedPaymentData");
          setOpen(false);
          navigate("/");
        }
      }}
      maxWidth="xs"
      fullWidth
      BackdropProps={{
        sx: {
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          backdropFilter: "blur(6px)",
        },
      }}
      PaperProps={{
        component: motion.div,
        initial: { scale: 0.9, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        transition: { duration: 0.3, type: "spring", stiffness: 120 },
        sx: {
          borderRadius: 4,
          bgcolor: "#ffffff",
          boxShadow: 3,
          overflow: "hidden",
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          bgcolor:
            status === "success"
              ? "linear-gradient(90deg, #00c853, #b2ff59)"
              : status === "failed"
              ? "linear-gradient(90deg, #ff5252, #ff8a80)"
              : "linear-gradient(90deg, #2196f3, #64b5f6)",
          py: 2,
          textAlign: "center",
        }}
      >
        <Box
          component="img"
          src={images.logo}
          alt="FastTicket Logo"
          sx={{ height: 40 }}
        />
      </Box>

      {/* Centered Content */}
      <DialogContent
        sx={{
          p: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {icon}
        </motion.div>

        <Typography variant="h6" fontWeight="bold" mt={2}>
          {text}
        </Typography>

        {subText && (
          <Typography
            variant="body2"
            color="text.secondary"
            mt={1}
            mb={3}
            sx={{ maxWidth: "90%" }}
          >
            {subText}
          </Typography>
        )}

        {status === "success" && (
          <Stack direction="column" spacing={2} mt={2} width="100%">
            <Button
              variant="contained"
              fullWidth
              onClick={() => {
                sessionStorage.removeItem("verifiedPaymentData");
                navigate("/your-orders");
              }}
              startIcon={<CheckCircleIcon />}
            >
              View Tickets
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => {
                sessionStorage.removeItem("verifiedPaymentData");
                navigate("/");
              }}
              startIcon={<CloseIcon />}
            >
              Continue Exploring
            </Button>
          </Stack>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default RozorPaymentSuccess;
