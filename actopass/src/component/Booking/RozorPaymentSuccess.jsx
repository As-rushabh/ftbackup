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
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import confetti from "canvas-confetti";
import {
  useComboPassMutation,
  useSessionPassMutation,
  useSinglePassMutation,
} from "../../Redux/Apislice/paymentApi";
import {
  useLastTrackingMutation,
  useSubmitAnswersMutation,
} from "../../Redux/Apislice/paymentSlice";
import { images } from "../image";

const RozorPaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [status, setStatus] = useState("loading");
  const [isFinalizing, setIsFinalizing] = useState(false);
  const hasCelebratedRef = useRef(false);

  const [comboPass] = useComboPassMutation();
  const [sessionPass] = useSessionPassMutation();
  const [singlePass] = useSinglePassMutation();
  const [submitAnswers] = useSubmitAnswersMutation();
  const [lastTracking] = useLastTrackingMutation();

  const razorpay_payment_id = new URLSearchParams(location.search).get(
    "razorpay_payment_id"
  );
  const searchParams = new URLSearchParams(location.search);
  const visitorsTrackingId = searchParams.get("VisitorsTrackingId");
  const bookingData = JSON.parse(sessionStorage.getItem("bookingData") || "{}");
  const discountPayload = JSON.parse(
    sessionStorage.getItem("discountPayload") || "{}"
  );
  const { DeviceUniqueId, DeviceType, IpAddress, Mobile_LoginId } = useSelector(
    (state) => state.tracking
  );

  useEffect(() => {
    const finalizeBooking = async () => {
      if (!razorpay_payment_id || !bookingData?.SubDeatils) return;

      try {
        setIsFinalizing(true);

        const {
          EventMasterid,
          SubDeatils,
          TotalTicketQty,
          total,
          BookingDate,
          passType,
          OrganizerLoginId,
          email,
          mobileNumber,
        } = bookingData;

        const paymentPayload = {
          EventMasterid,
          [passType === "Combo Pass" ? "BookDate" : "BookingDate"]: BookingDate,
          MobileNo: mobileNumber,
          TotalTicketQty,
          SubDeatils: SubDeatils.map((ticket) => ({
            EventMasterid,
            BookingQty: ticket.quantity,
            TicketTypeid: ticket.TicketTypeid,
            EventPriceSchedularId: ticket.EventPriceSchedularId || 0,
            TicketAmount: ticket.ticketPrice ?? 0,
            GSTPercentage: ticket.GSTPercentage || 0,
            GstPrice: ticket.GstPrice || 0,
            WithoutGstPrice: ticket.WithoutGstPrice || 0,
            EventMaster_Seatins: ticket.EventMaster_Seatins || "",
            EventMaster_ComoboTypeid: ticket.EventMaster_ComoboTypeid || 0,
            EventMaster_SessionTypeid: ticket.EventMaster_SessionTypeid || 0,
            TicketType: ticket.TicketType,
          })),
          TranscationId: razorpay_payment_id,
          Transcation_OrderId: razorpay_payment_id,
          TranscationDate: new Date().toISOString(),
          TotalBookingAmount: total || 0,
          FinalAmount: total,
          Payment: total,
          EmailId: email || "",
          PassCreate: true,
          DeviceType: "shopify",
          ...discountPayload,
        };
        const ticketDetails = bookingData?.ticketDetails || [];

        const Details = ticketDetails.map((ticket) => ({
          EventMaster_TicketTypeId: ticket?.TicketTypeid,
          TicketType:
            passType === "Combo Pass"
              ? "combo"
              : passType === "Session Pass"
              ? "season"
              : "single",
          BookingTicketQty: ticket?.quantity,
          PerTicketAmt: ticket?.ticketPrice,
        }));
        let result;
        if (passType === "Combo Pass") {
          result = await comboPass(paymentPayload).unwrap();
        } else if (passType === "Session Pass") {
          result = await sessionPass(paymentPayload).unwrap();
        } else {
          result = await singlePass(paymentPayload).unwrap();
        }

        if (result?.responsecode === "0") {
          setStatus("success");

          if (!hasCelebratedRef.current) {
            confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
            hasCelebratedRef.current = true;
          }

          if (IpAddress) {
            await lastTracking({
              VisitorsTrackingId: visitorsTrackingId,
              DeviceUniqueId,
              DeviceType,
              IpAddress,
              Mobile_LoginId,
              EventMasterId: EventMasterid,
              OrganizerLoginId,
              IsFinalBooking: true,
              IsClickOnEvent: true,
              IsClickOnVenues: true,
              IsClickOnDateTime: true,
              IsClickOnTicketType: true,
              IsClickOnCheckout: true,
              Details,
            });
          }
          setTimeout(() => {
            navigate("/your-orders", { replace: true });
          }, 6000);
          // Add answer submission here if needed
        } else {
          setStatus("failed");
        }
      } catch (err) {
        console.error("Booking finalization error:", err);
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
          icon: <CheckCircleIcon sx={{ fontSize: 64, color: "#4caf50" }} />,
          text: "booking Successful!",
        };
      case "failed":
        return {
          icon: <ErrorIcon sx={{ fontSize: 64, color: "#f44336" }} />,
          text: "booking Failed!",
        };
      default:
        return {
          icon: <CircularProgress size={64} />,
          text: "Finalizing your booking… Please wait",
        };
    }
  };

  const { icon, text } = getStatusUI();

  useEffect(() => {
    const handlePopState = () => {
      navigate("/", { replace: true });
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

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
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Box
            component="img"
            src={images.logo}
            alt="FastTicket Logo"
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

          {isFinalizing && (
            <Typography variant="caption" color="text.secondary">
              Do not refresh or press back…
            </Typography>
          )}

          {status === "success" && (
            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#4caf50",
                  color: "#fff",
                  fontWeight: 600,
                }}
                onClick={() => navigate("/your-orders")}
              >
                VIEW TICKETS
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#a855f7",
                  color: "#a855f7",
                  fontWeight: 600,
                  "&:hover": { backgroundColor: "#f3e8ff" },
                }}
                onClick={() => navigate("/")}
              >
                CONTINUE
              </Button>
            </Stack>
          )}
        </Stack>
      </Paper>
    </Container>
  );
};

export default RozorPaymentSuccess;
