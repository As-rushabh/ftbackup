import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Link,
  Paper,
  CircularProgress,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import InsightsIcon from "@mui/icons-material/Insights";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { images } from "../component/image";
import { useDispatch } from "react-redux";
import { useSnackbar } from "notistack";
import {
  useCheckMobileExistsMutation,
  useVerifyOtpMutation,
} from "../Redux/Apislice/Auth";
import { setUser } from "../Redux/Slice/listyourshowSlice";

import { theme } from "../utils/Fonts";

const validationSchema = Yup.object({
  mobile: Yup.string()
    .matches(/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number")
    .required("Mobile number is required"),
  otp: Yup.string().when("step", {
    is: "otp",
    then: (schema) =>
      schema
        .matches(/^\d{4}$/, "Please enter a 4-digit OTP")
        .required("OTP is required"),
  }),
});

const BenefitsSection = () => (
  <>
    <Box m="0 auto" sx={{ maxWidth: { xs: "100%", md: "70%"} }}>
      <Typography
        variant="h5"
        fontWeight="bold"
        gutterBottom
        sx={{
          background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Take Control of Your Events – Discover the Power of 'Do It Yourself'
      </Typography>
      <Box mb={4} mt={4} display="flex" alignItems="center" gap={2}>
        <LaptopMacIcon fontSize="large" sx={{ color: "#e53935" }} />
        <Box>
          <Typography variant="h6" fontWeight={600}>
            Quick & easy registration
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Complete your registration with just your PAN card and bank details.
          </Typography>
        </Box>
      </Box>

      <Box mb={4} display="flex" alignItems="center" gap={2}>
        <AccessTimeIcon fontSize="large" sx={{ color: "#1e88e5" }} />
        <Box>
          <Typography variant="h6" fontWeight={600}>
            Take your events live superfast!
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Publish your event within 15 minutes! Add event details, dates and
            ticket.
          </Typography>
        </Box>
      </Box>

      <Box display="flex" alignItems="center" gap={2}>
        <InsightsIcon fontSize="large" sx={{ color: "#43a047" }} />
        <Box>
          <Typography variant="h6" fontWeight={600}>
            Monitor analytics & insights
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Track event sales, ticketing, get insights and more in real-time.
          </Typography>
        </Box>
      </Box>
    </Box>
  </>
);

export default function ListYourShowLogin() {
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [step, setStep] = useState("mobile");
  const [resending, setResending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [checkMobile, { isLoading }] = useCheckMobileExistsMutation();
  const [verifyOtp] = useVerifyOtpMutation();
  const formik = useFormik({
    initialValues: {
      mobile: "",
      otp: "",
      step: "mobile",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        if (step === "mobile") {
          const mobilePayload = values.mobile;
          const res = await checkMobile(mobilePayload).unwrap();

          if (res?.response === "0") {
            setStep("otp");
          } else {
            enqueueSnackbar(
              "This mobile number is not registered. Please sign up first.",
              { variant: "warning" }
            );
          }
        } else if (step === "otp") {
          setVerifying(true);
          if (values.otp.length !== 4) {
            enqueueSnackbar("Please enter a valid 4-digit OTP", {
              variant: "error",
            });
            return;
          }

          const otpRes = await verifyOtp({
            mobile: values.mobile,
            otp: values.otp,
          }).unwrap();

          if (otpRes?.success === true) {
            dispatch(setUser({ user: otpRes.user, source: "listYourShow" }));

            navigate("/list-your-show/registerform");
          } else {
            enqueueSnackbar(
              otpRes?.message ||
                "The OTP you entered is incorrect. Please try again.",
              { variant: "error" }
            );
          }
        }
      } catch (err) {
        console.error("Error:", err);
        enqueueSnackbar(
          step === "mobile"
            ? "Failed to verify mobile number. Please try again."
            : "OTP verification failed. Please try again.",
          { variant: "error" }
        );
      } finally {
        setVerifying(false);
      }
    },
  });

  const handleResendOtp = async () => {
    if (resending) return;
    setResending(true);
    try {
      const payload = formik.values.mobile;
      const res = await checkMobile(payload).unwrap();
      if (res?.response === "0") {
        formik.setFieldValue("otp", "");
        formik.setFieldTouched("otp", false);
        enqueueSnackbar("New OTP has been sent to your mobile number", {
          variant: "success",
        });
      }
    } catch (err) {
      console.error("Resend OTP failed", err);
      enqueueSnackbar("Failed to resend OTP. Please try again.", {
        variant: "error",
      });
    } finally {
      setResending(false);
    }
  };

  return (
    <Grid container spacing={0} wrap="wrap-reverse" sx={{ minHeight: "85vh" }}>
      {/* LEFT SIDE */}
      <Grid
        size={{ xs: 12, md: 6 }}
        sx={{
          bgcolor: "primary.contrastText",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          px: { xs: 3, sm: 6 },
          py: { xs: 4, sm: 0 },
        }}
      >
        <BenefitsSection />
      </Grid>

      {/* RIGHT SIDE */}
      <Grid
        container
        justifyContent="center"
        alignItems="center"
        size={{ xs: 12, md: 6 }}
        sx={{
          position: "relative", // Needed for overlay positioning
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: `url(${images.listyourshowimage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          px: { xs: 4, md: 2 },
          py: { xs: 8, md: 4 },
          overflow: "hidden", // Prevents overlay from spilling
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 1,
          },
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: { xs: 3, sm: 5 },
            width: { xs: "100%", sm: 400 },
            borderRadius: 4,
            textAlign: "center",
            // backgroundColor: "#fff",
            zIndex: 2,
            // border: `3px solid ${theme.palette.primary.light}`,
            // border: "3px solid #942FFA",
            boxShadow: `0px 8px 24px ${theme.palette.primary.light}50`,
          }}
        >
          <Box mb={2}>
            <img src={images.logo} alt="FastTicket" style={{ maxWidth: 120 }} />
          </Box>

          <Typography variant="h6" fontWeight="bold" mb={3}>
            Do It Yourself
          </Typography>

          <form onSubmit={formik.handleSubmit}>
            {step === "mobile" ? (
              <>
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  color="black"
                  sx={{ textAlign: "left" }}
                >
                  Enter your number
                </Typography>
                <TextField
                  fullWidth
                  name="mobile"
                  placeholder="Mobile Number"
                  size="small"
                  variant="outlined"
                  inputProps={{ maxLength: 10 }}
                  value={formik.values.mobile}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                  helperText={formik.touched.mobile && formik.errors.mobile}
                />
              </>
            ) : (
              <>
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  color="black"
                  sx={{ textAlign: "left" }}
                >
                  Enter OTP sent to +91 {formik.values.mobile}
                </Typography>
                <TextField
                  fullWidth
                  name="otp"
                  placeholder="Enter 4-digit OTP"
                  size="small"
                  variant="outlined"
                  inputProps={{ maxLength: 4 }}
                  value={formik.values.otp}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.otp && Boolean(formik.errors.otp)}
                  helperText={formik.touched.otp && formik.errors.otp}
                />
              </>
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 2,
                fontWeight: 600,
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                "&:hover": {
                  backgroundColor: theme.palette.primary.dark,
                },
              }}
              disabled={
                isLoading || verifying || (step === "otp" && !formik.values.otp)
              }
            >
              {isLoading || verifying ? (
                <CircularProgress size={20} sx={{ color: "#fff" }} />
              ) : step === "mobile" ? (
                "SEND OTP"
              ) : (
                "VERIFY OTP"
              )}
            </Button>
            {step === "otp" && (
              <>
                <Box mt={0.1}>
                  <Button
                    variant="text"
                    size="small"
                    disabled={resending}
                    onClick={handleResendOtp}
                    sx={{
                      mt: 1,
                      fontSize: 13,
                      fontWeight: 500,
                      color: theme.palette.primary.main,
                      "&:hover": {
                        color: theme.palette.primary.dark,
                      },
                    }}
                  >
                    {resending ? "Resending..." : "Resend OTP"}
                  </Button>
                </Box>
              </>
            )}
          </form>

          <Box mt={2}>
            <Typography variant="body2" color="text.secondary">
              In case of any query, please write to <br />
              <Link href="mailto:info@fastticket.live">
                info@fastticket.live
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
}
