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
      const success = data?.success;

      try {
        setIsFinalizing(true);

        if (success) {
          setStatus("success");

          // Auto redirect after 5 seconds
          setTimeout(() => {
            navigate("/your-orders", { replace: true });
          }, 5000);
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
          setOpen(false);
          navigate("/");
        }
      }}
      BackdropProps={{
        sx: {
          backgroundColor: "transparent",
        },
      }}
      PaperProps={{
        component: motion.div,
        initial: { scale: 0.8, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        transition: { duration: 0.3, type: "spring", stiffness: 100 },
        sx: {
          borderRadius: 4,
          p: 3,
          textAlign: "center",
          bgcolor: "#ffffff",
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Box
            component="img"
            src={images.logo}
            alt="Actopass Logo"
            sx={{ height: "auto" }}
          />

          <motion.div
            initial={{ scale: 0, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
          >
            {icon}
          </motion.div>

          <Typography variant="h6" fontWeight={600}>
            {text}
          </Typography>

          {subText && (
            <Typography variant="body2" color="text.secondary">
              {subText}
            </Typography>
          )}

          {status === "success" && (
            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                onClick={() => navigate("/your-orders")}
              >
                View Tickets
              </Button>
              <Button variant="outlined" onClick={() => navigate("/")}>
                Continue
              </Button>
            </Stack>
          )}
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

export default RozorPaymentSuccess;
