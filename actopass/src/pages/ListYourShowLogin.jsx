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
} from "@mui/material";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import InsightsIcon from "@mui/icons-material/Insights";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { images } from "../component/image";
import { useSnackbar } from "notistack";
import {
  useCheckMobileExistsMutation,
  useVerifyOtpMutation,
} from "../Redux/Apislice/Auth";
import { theme } from "../utils/Fonts";

import {
  setUser,
  setOtpData,
  clearOtpData,
} from "../Redux/Slice/listyourshowSlice";

// ---------------- Benefits Section ----------------
const BenefitsSection = () => (
  <Box m="0 auto" sx={{ maxWidth: { xs: "100%", md: "70%" } }}>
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

    <Box mt={4} display="flex" alignItems="flex-start" gap={2}>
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

    <Box mt={4} display="flex" alignItems="flex-start" gap={2}>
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

    <Box mt={4} display="flex" alignItems="flex-start" gap={2}>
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
);

// ---------------- Main Component ----------------
export default function ListYourShowLogin() {
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [step, setStep] = useState("mobile");
  const [resending, setResending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [checkMobile, { isLoading }] = useCheckMobileExistsMutation();

  const otpData = useSelector((state) => state.list.otpData);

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

  const formik = useFormik({
    initialValues: { mobile: "", otp: "" },
    validationSchema,
    onSubmit: async (values) => {
      try {
        if (step === "mobile") {
          const res = await checkMobile(values.mobile).unwrap();
          if (res?.otp) {
            dispatch(
              setOtpData({
                otp: res.otp?.toString(),
                mobile: values.mobile.toString(),
                user: res,
                isExistingUser: !res.IsNewCustomer,
              })
            );

            if (res?.AuthorizationKey) {
              localStorage.setItem("AuthorizationKey", res.AuthorizationKey);
            }

            setStep("otp");
            enqueueSnackbar(`OTP sent to your mobile`, {
              variant: "success",
            });
          } else {
            enqueueSnackbar("OTP not sent. Try again.", { variant: "warning" });
          }
        } else if (step === "otp") {
          if (!otpData) {
            enqueueSnackbar("OTP expired. Please try again.", {
              variant: "error",
            });
            setStep("mobile");
            return;
          }

          if (formik.values.otp !== otpData.otp?.toString()) {
            enqueueSnackbar("Invalid OTP", { variant: "error" });
            return;
          }

          dispatch(setUser({ user: otpData.user, source: "listYourShow" }));
          enqueueSnackbar("Login successful!", { variant: "success" });
          dispatch(clearOtpData());
          navigate("/pages/list-your-show/registerform");
        }
      } catch (err) {
        console.error("Login error:", err);
        enqueueSnackbar("Login failed. Please try again.", {
          variant: "error",
        });
      }
    },
  });

  const handleResendOtp = async () => {
    if (resending) return;
    setResending(true);
    try {
      const res = await checkMobile(formik.values.mobile).unwrap();
      if (res?.otp) {
        dispatch(
          setOtpData({
            otp: res.otp?.toString(),
            mobile: formik.values.mobile.toString(),
            user: res,
            isExistingUser: !res.IsNewCustomer,
          })
        );

        formik.setFieldValue("otp", "");
        enqueueSnackbar(`Resent OTP`, { variant: "success" });
      }
    } catch (err) {
      enqueueSnackbar("Failed to resend OTP. Please try again.", {
        variant: "error",
      });
    } finally {
      setResending(false);
    }
  };

  return (
    <Grid container sx={{ minHeight: "90vh" }}>
      {/* LEFT SIDE */}
      <Grid
        size={{ xs: 12, md: 6 }}
        sx={{
          bgcolor: "background.paper",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 3, sm: 6 },
        }}
      >
        <BenefitsSection />
      </Grid>

      {/* RIGHT SIDE */}
      <Grid
        size={{ xs: 12, md: 6 }}
        sx={{
          position: "relative",
          backgroundImage: `url(${images.listyourshowimage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 4, md: 6 },
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(3px)",
            zIndex: 1,
          },
        }}
      >
        <Paper
          elevation={6}
          sx={{
            p: { xs: 3, sm: 5 },
            width: "100%",
            maxWidth: 400,
            borderRadius: 4,
            textAlign: "center",
            zIndex: 2,
            boxShadow: `0px 8px 24px ${theme.palette.primary.light}80`,
          }}
        >
          <Box mb={2}>
            <img
              src={images.logo}
              alt="FastTicket"
              style={{ maxWidth: 120 }}
              loading="lazy"
            />
          </Box>

          <Typography variant="h6" fontWeight="bold" mb={3}>
            Do It Yourself
          </Typography>

          {/* FORM */}
          <form onSubmit={formik.handleSubmit}>
            {step === "mobile" ? (
              <>
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  sx={{ textAlign: "left", mb: 1 }}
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
                  sx={{ textAlign: "left", mb: 1 }}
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
                mt: 3,
                py: 1.2,
                fontWeight: 600,
                fontSize: 15,
                backgroundColor: theme.palette.primary.main,
                "&:hover": { backgroundColor: theme.palette.primary.dark },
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
              <Box mt={1}>
                <Button
                  variant="text"
                  size="small"
                  disabled={resending}
                  onClick={handleResendOtp}
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: theme.palette.primary.main,
                    "&:hover": { color: theme.palette.primary.dark },
                  }}
                >
                  {resending ? "Resending..." : "Resend OTP"}
                </Button>
              </Box>
            )}
          </form>

          <Box mt={3}>
            <Typography variant="body2" color="text.secondary">
              In case of any query, please write to <br />
              <Link href="mailto:info@fastticket.live" underline="hover">
                info@fastticket.live
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
}
