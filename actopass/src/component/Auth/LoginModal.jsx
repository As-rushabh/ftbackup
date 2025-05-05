import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { images } from "../image";
import { login, closeLoginModal } from "../../Redux/Slice/Authslice";
import {
  useCheckMobileExistsMutation,
  useCreateMobilenumberMutation,
} from "../../Redux/Apislice/Auth";

export default function LoginModal({ onClose }) {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.auth.showLoginModal);
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState("login"); // login | otp | register
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [registerError, setRegisterError] = useState("");

  const [checkMobileExists] = useCheckMobileExistsMutation();
  const [createMobilenumber] = useCreateMobilenumberMutation();

  const handleClose = () => {
    dispatch(closeLoginModal());
  };

  const handleLogin = async () => {
    setError("");
    if (!/^\d{10}$/.test(mobile)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await checkMobileExists(mobile);
      const status = response?.data?.[0]?.Status;
      console.log(status);

      if (status === "Exists") {
        setStep("otp");
      } else {
        setStep("register");
      }
    } catch (err) {
      console.error("Error checking mobile number", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = () => {
    if (otp === "123456") {
      dispatch(login({ phone: mobile, name: "User" }));
      dispatch(closeLoginModal());
    } else {
      setError("Invalid OTP. Try again.");
    }
  };

  const handleRegister = async () => {
    if (!name) {
      setRegisterError("Please enter your full name.");
      return;
    }

    setIsLoading(true);
    setRegisterError("");

    try {
      const response = await createMobilenumber({
        MobileNo: mobile,
        FirstName: name.split(" ")[0] || "",
        LastName: name.split(" ")[1] || "",
        Profile_Image_Base64: "",
        Gender: "Other",
        CityId: 1,
        UserCode: "U001",
        FullName: name,
        DOB: "1990-01-01",
      });

      if (response?.data) {
        dispatch(login({ phone: mobile, name }));
        dispatch(closeLoginModal());
      } else {
        setRegisterError("Registration failed. Please try again.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      setRegisterError("Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} maxWidth="xs" fullWidth>
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pr: 2,
        }}
      >
        <Box component="img" src={images.logo} alt="Logo" sx={{ height: 40 }} />
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ padding: { xs: 3, sm: 4 } }}>
        {step === "login" && (
          <>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Sign In or Create Account
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={1}>
              Enter your WhatsApp Mobile Number
            </Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
              inputProps={{ maxLength: 10 }}
              type="tel"
              error={!!error}
              helperText={error}
            />
            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3, borderRadius: 2, py: 1.5 }}
              onClick={handleLogin}
              disabled={mobile.length !== 10 || isLoading}
            >
              {isLoading ? (
                <CircularProgress size={24} sx={{ color: "white" }} />
              ) : (
                "Continue"
              )}
            </Button>
          </>
        )}

        {step === "otp" && (
          <>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Enter OTP
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={1}>
              OTP sent to +91 {mobile}
            </Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              inputProps={{ maxLength: 6 }}
              error={!!error}
              helperText={error}
            />
            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3, borderRadius: 2, py: 1.5 }}
              onClick={handleVerifyOtp}
              disabled={otp.length !== 6}
            >
              Verify OTP
            </Button>
          </>
        )}

        {step === "register" && (
          <>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Register
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={1}>
              Please enter your name to register
            </Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={!!registerError}
              helperText={registerError}
            />
            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3, borderRadius: 2, py: 1.5 }}
              onClick={handleRegister}
              disabled={!name || isLoading}
            >
              {isLoading ? (
                <CircularProgress size={24} sx={{ color: "white" }} />
              ) : (
                "Register"
              )}
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
