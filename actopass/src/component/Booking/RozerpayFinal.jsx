import React, { useEffect, useState } from "react";
import {
  CircularProgress,
  Typography,
  Stack,
  Button,
  Dialog,
  DialogContent,
  Box,
} from "@mui/material";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import successAnim from "../../images/Paymentsuccess.json";
import ErrorIcon from "@mui/icons-material/Error";
import { useNavigate, useLocation } from "react-router-dom";
import { images } from "../image";
import { trackEvent } from "../../utils/facebook";
import { useSelector } from "react-redux";
const RozerpayFinal = () => {
  const [status, setStatus] = useState("loading");
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const statusParam = query.get("status");
    const amount = query.get("amount");
    const txnId = query.get("txnId");
    if (statusParam === "success") {
      setStatus("success");
      //  Fire FB Purchase Pixel
      trackEvent("Purchase", {
        content_category: "Event Purchase",
        value: Number(amount) || 0,
        currency: "INR",
        transaction_id: txnId || undefined,
        ...(user?.FullName && { user_name: user.FullName }),
        ...(user?.Email && { email: user.Email }),
        ...(user?.MobileNo && { mobile: user.MobileNo }),
      });
      setTimeout(() => navigate("/your-orders", { replace: true }), 5000);
    } else if (statusParam === "failed") {
      setStatus("failed");
      setTimeout(() => navigate("/", { replace: true }), 3000);
    } else {
      setStatus("failed");
      setTimeout(() => navigate("/", { replace: true }), 3000);
    }
  }, [location.search, navigate]);

  const getStatusUI = () => {
    switch (status) {
      case "success":
        return {
          icon: (
            <Box sx={{ width: 150, height: 150 }}>
              <Lottie animationData={successAnim} loop={false} />
            </Box>
          ),
          text: "Payment Successful",
          subText: "Your payment has been processed successfully.",
        };
      case "failed":
        return {
          icon: <ErrorIcon sx={{ fontSize: 64, color: "#f44336" }} />,
          text: "Payment Failed!",
          subText: "Something went wrong. Please try again.",
        };
      default:
        return {
          icon: <CircularProgress size={40} />,
          text: "Processing...",
          subText: "Please wait while we verify your payment.",
        };
    }
  };

  const { icon, text, subText } = getStatusUI();

  return (
    <Dialog
      open={open}
      onClose={() => {
        setOpen(false);
        navigate("/");
      }}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        component: motion.div,
        initial: { scale: 0.9, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        transition: { duration: 0.3, type: "spring", stiffness: 120 },
        sx: { borderRadius: 4, bgcolor: "#ffffff", boxShadow: 3 },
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
        <Box component="img" src={images.logo} alt="Logo" sx={{ height: 40 }} />
      </Box>

      {/* Content */}
      <DialogContent
        sx={{
          p: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {icon}
        <Typography variant="h6" fontWeight="bold" mt={2}>
          {text}
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={1} mb={3}>
          {subText}
        </Typography>

        {status === "success" && (
          <Stack direction="column" spacing={2} mt={2} width="100%">
            <Button
              variant="contained"
              fullWidth
              onClick={() => navigate("/your-orders")}
            >
              View Tickets
            </Button>
            <Button variant="outlined" fullWidth onClick={() => navigate("/")}>
              Continue Exploring
            </Button>
          </Stack>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default RozerpayFinal;
