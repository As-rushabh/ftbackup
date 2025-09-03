import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  FormHelperText,
  Typography,
  Autocomplete,
  IconButton,
  Box,
} from "@mui/material";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  closeLoginModal,
  login,
  setUser,
  setOtpData,
  clearOtpData,
} from "../../Redux/Slice/Authslice";
import {
  useCheckMobileExistsMutation,
  useCreateMobilenumberMutation,
  useVerifyOtpMutation,
} from "../../Redux/Apislice/Auth";
import { useGetCityQuery } from "../../Redux/Apislice/City";

import { useSnackbar } from "notistack";
import { images } from "../image";

export default function LoginModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.auth.showLoginModal);
  const { enqueueSnackbar } = useSnackbar();
  const [resendTimer, setResendTimer] = useState(0);
  const [step, setStep] = useState("login");
  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState(null);
  const [profilePreview, setProfilePreview] = useState("");
  const otpData = useSelector((state) => state.auth.otpData);
  const { data: cityData = [] } = useGetCityQuery();
  const [checkMobileExists] = useCheckMobileExistsMutation();
  const [createMobilenumber] = useCreateMobilenumberMutation();
  const [verifyOtp] = useVerifyOtpMutation();
  const validationSchemas = {
    login: Yup.object({
      mobile: Yup.string()
        .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit number")
        .required("Mobile number is required"),
    }),
    otp: Yup.object({
      otp: Yup.string()
        .matches(/^\d{4}$/, "Enter a 4-digit OTP")
        .required("OTP is required"),
    }),
    register: Yup.object({
      name: Yup.string().required("Name is required"),
      dob: Yup.date().required("DOB is required"),
      gender: Yup.string().required("Gender is required"),
      city: Yup.object().nullable().required("Select a valid city"),
    }),
  };

  const formik = useFormik({
    initialValues: {
      mobile: "",
      otp: "",
      name: "",
      dob: null,
      gender: "",
      city: null,
      profileImage: "",
    },
    validationSchema: validationSchemas[step],
    onSubmit: async (values) => {
      if (step === "login") await handleLogin(values.mobile);
      if (step === "otp") await handleOtp(values.otp);
      if (step === "register") await handleRegister(values);
    },
  });

  const handleLogin = async (mobile) => {
    try {
      setIsLoading(true);
      const res = await checkMobileExists(mobile).unwrap();

      if (res?.otp) {
        // 🔹 Save OTP data in Redux
        dispatch(
          setOtpData({
            otp: res.otp?.toString(),
            mobile: mobile.toString(),
            user: res,
            isExistingUser: !res.IsNewCustomer,
          })
        );

        // 🔹 Save loginData locally → Resend ma use thase
        setLoginData({ MobileNo: mobile });

        if (res?.AuthorizationKey) {
          localStorage.setItem("AuthorizationKey", res.AuthorizationKey);
        }

        setStep("otp");
      } else {
        enqueueSnackbar("OTP not sent. Try again.", { variant: "warning" });
      }
    } catch (err) {
      enqueueSnackbar("Login error. Try again.", { variant: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtp = (otp) => {
    if (!otpData) {
      enqueueSnackbar("OTP expired. Please try again.", { variant: "error" });
      setStep("login");
      return;
    }

    if (otpData.otp !== otp.toString()) {
      enqueueSnackbar("Invalid OTP", { variant: "error" });
      return;
    }

    storeUser(otpData.userData || otpData.user);
    enqueueSnackbar("Login successful!", { variant: "success" });
    dispatch(clearOtpData());
    handleClose();
  };

  const handleRegister = async (values) => {
    const [firstName, ...rest] = values.name.trim().split(" ");
    const lastName = rest.join(" ") || "";
    const base64 = values.profileImage?.split(",")[1] || "";

    const payload = {
      mobileNo: values.mobile,
      firstName,
      lastName,
      fullName: values.name,
      dob: values.dob?.toISOString().split("T")[0],
      gender: values.gender,
      cityId: values.city?.CityId,
      userCode: values.city?.UserCode || "",
      profileImageBase64: base64,
    };

    try {
      setIsLoading(true);
      const res = await createMobilenumber(payload).unwrap();

      if (res?.AuthorizationKey) {
        const user = {
          MobileNo: res.MobileNo,
          AuthorizationKey: res.AuthorizationKey,
          FullName: `${firstName} ${lastName}`,
          FirstName: firstName,
          LastName: lastName,
          CityId: values.city?.CityId,
          CityName: values.city?.CityName,
          Gender: values.gender,
          DOB: payload.dob,
          Profile_Image: res?.Profile_Image || "",
          Profile_Image_Base64: base64,
        };

        storeUser(user);
        enqueueSnackbar("Registration successful!", { variant: "success" });
        handleClose();
      } else {
        enqueueSnackbar("Registration failed!", { variant: "error" });
      }
    } catch (err) {
      enqueueSnackbar("Something went wrong. Try again.", { variant: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const storeUser = (user) => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("MobileNo", user.MobileNo);
    localStorage.setItem("AuthorizationKey", user.AuthorizationKey);
    dispatch(setUser(user));
    dispatch(login(user));
  };

  const handleClose = () => {
    dispatch(closeLoginModal());
    setStep("login");
    formik.resetForm();
    setProfilePreview("");
    setResendTimer(0);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      formik.setFieldValue("profileImage", reader.result);
      setProfilePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const formatCityName = (name) => {
    if (!name) return "";
    return name
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const validateAndUploadImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      enqueueSnackbar("Invalid file type. Please upload JPG/PNG/WebP.", {
        variant: "error",
      });
      return;
    }

    // Optional size check (if required later)
    const maxSizeInMB = 2;
    if (file.size > maxSizeInMB * 1024 * 1024) {
      enqueueSnackbar("Image is too large. Max size is 2MB.", {
        variant: "error",
      });
      return;
    }

    handleImageUpload(e);
  };

  const handleResend = () => {
    if (resendTimer > 0) return;

    const mobile = loginData?.MobileNo || otpData?.mobile;
    if (!mobile) {
      enqueueSnackbar("Something went wrong. Please login again.", {
        variant: "error",
      });
      setStep("login");
      return;
    }

    handleLogin(mobile);
    setResendTimer(30);
  };

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);
  return (
    <Dialog open={isOpen} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ p: 0 }}>
        <Box
          sx={{
            position: "relative",
            textAlign: "center",
            color: "#fff",
            height: 260,
            overflow: "hidden",
            background: "linear-gradient(135deg, #4e54c8, #8f94fb)",
          }}
        >
          {/* === Animated Wave Background === */}
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 0,
            }}
          >
            <svg
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                width: "100%",
                height: "100%",
              }}
            >
              <path
                fill="#fff"
                fillOpacity="0.3"
                d="M0,160 C480,240 960,80 1440,160 L1440,320 L0,320 Z"
              >
                <animate
                  attributeName="d"
                  dur="4s"
                  repeatCount="indefinite"
                  values="
            M0,160 C480,240 960,80 1440,160 L1440,320 L0,320 Z;
            M0,180 C480,140 960,200 1440,180 L1440,320 L0,320 Z;
            M0,160 C480,240 960,80 1440,160 L1440,320 L0,320 Z"
                />
              </path>
              <path
                fill="#fff"
                fillOpacity="0.2"
                d="M0,200 C600,120 840,280 1440,200 L1440,320 L0,320 Z"
              >
                <animate
                  attributeName="d"
                  dur="5s"
                  repeatCount="indefinite"
                  values="
            M0,200 C600,120 840,280 1440,200 L1440,320 L0,320 Z;
            M0,220 C600,200 840,100 1440,220 L1440,320 L0,320 Z;
            M0,200 C600,120 840,280 1440,200 L1440,320 L0,320 Z"
                />
              </path>
              <path
                fill="#fff"
                fillOpacity="0.1"
                d="M0,240 C400,160 1040,200 1440,240 L1440,320 L0,320 Z"
              >
                <animate
                  attributeName="d"
                  dur="6s"
                  repeatCount="indefinite"
                  values="
            M0,240 C400,160 1040,200 1440,240 L1440,320 L0,320 Z;
            M0,260 C400,200 1040,180 1440,260 L1440,320 L0,320 Z;
            M0,240 C400,160 1040,200 1440,240 L1440,320 L0,320 Z"
                />
              </path>
            </svg>
          </Box>

          {/* === Logo and Tagline === */}
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              py: 6,
              px: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Box
              component="img"
              src={images.logowhite}
              alt="Logo"
              sx={{
                width: 130,
                height: "auto",
                mb: 1,
                animation: "fadeInZoom 1s ease-in-out",
              }}
            />
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                letterSpacing: 1,
                color: "#fff",
                mb: 1,
              }}
            >
              Welcome to FastTicket
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontWeight: 500, color: "primary.primary" }}
            >
              Experience the best in Movies and Events
            </Typography>
          </Box>

          {/* === Close Button === */}
          <IconButton
            onClick={handleClose}
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              color: "#fff",
              zIndex: 2,
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ position: "relative", overflowY: "visible" }}>
        {/* === Profile Image with Edit Icon === */}
        {profilePreview && (
          <Box
            sx={{
              position: "absolute",
              top: -40,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 5,
            }}
          >
            <Box
              sx={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                overflow: "hidden",
                border: "4px solid #fff",
                boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
                bgcolor: "#fff",
              }}
            >
              <img
                src={profilePreview}
                alt="Profile"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <IconButton
                component="label"
                sx={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  bgcolor: "secondary.dark",
                  width: 26,
                  height: 26,
                  border: "2px solid white",
                  p: 0.5,
                  borderRadius: "50%",
                  color: "#fff",
                  boxShadow: 1,
                  "&:hover": { bgcolor: "primary.dark" },
                }}
              >
                <EditIcon sx={{ fontSize: 16 }} />
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={validateAndUploadImage}
                />
              </IconButton>
            </Box>
          </Box>
        )}
        <form onSubmit={formik.handleSubmit}>
          {step === "login" && (
            <>
              <Box
                sx={{
                  py: 4,
                  px: { xs: 0, sm: 2, md: 5 },
                  textAlign: "left",
                  color: "#fff",
                }}
              >
                <Typography variant="h6" fontWeight={600} color="primary.dark">
                  Enter your number
                </Typography>
                <Typography
                  variant="body2"
                  component="span"
                  color="text.secondary"
                >
                  If you don’t have an account yet, we’ll create one for you
                </Typography>
                <Box display="flex" gap={1} mt={2}>
                  <TextField
                    sx={{ width: { xs: "30%", md: "15%" } }}
                    value="+91"
                    disabled
                  />
                  <TextField
                    fullWidth
                    name="mobile"
                    label="Mobile"
                    value={formik.values.mobile}
                    inputProps={{ maxLength: 10 }}
                    onChange={formik.handleChange}
                    error={
                      formik.touched.mobile && Boolean(formik.errors.mobile)
                    }
                    helperText={formik.touched.mobile && formik.errors.mobile}
                  />
                </Box>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 3,
                    fontWeight: 600,
                    py: 1.3,
                    borderRadius: 2,
                    fontSize: "1rem",
                  }}
                >
                  {isLoading ? (
                    <CircularProgress size={20} sx={{ color: "#fff" }} />
                  ) : (
                    "Continue"
                  )}
                </Button>
              </Box>
            </>
          )}

          {step === "otp" && (
            <>
              <Box
                sx={{
                  py: { xs: 2, md: 4 },
                  px: { xs: 2, md: 4 },
                  textAlign: "left",
                  color: "#fff",
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight={600}
                  mb={1}
                  color="primary.dark"
                >
                  Enter OTP
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1,
                    mt: 1,
                    mb: 2,
                    textAlign: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ display: "inline" }}
                  >
                    We’ve sent a verification code to&nbsp;
                    <Box
                      component="span"
                      fontWeight={600}
                      color="text.primary"
                      display="inline"
                    >
                      +91 {loginData?.MobileNo}
                    </Box>
                  </Typography>

                  <Typography
                    variant="body2"
                    component="span"
                    onClick={() => setStep("login")}
                    sx={{
                      cursor: "pointer",
                      fontWeight: 500,
                      display: "inline-flex",
                      alignItems: "center",
                      color: "success.main",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    <EditIcon sx={{ fontSize: 16, mr: 0.5 }} />
                    Edit
                  </Typography>
                </Box>

                <Box
                  display="flex"
                  gap={2}
                  justifyContent="center"
                  mt={2}
                  mb={1}
                >
                  {[0, 1, 2, 3].map((index) => (
                    <TextField
                      key={index}
                      autoFocus={index === 0}
                      inputProps={{
                        maxLength: 1,
                        inputMode: "numeric",
                        style: {
                          textAlign: "center",
                          fontSize: "1.2rem",
                          width: "3rem",
                          height: "3.5rem",
                          borderRadius: "8px",
                          backgroundColor: "#F3F4F6",
                          color: "#1E293B",
                          border: "1px solid #CBD5E1",
                          transition: "all 0.3s ease",
                        },
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "&.Mui-focused": {
                            backgroundColor: "#E0F2FE",
                            boxShadow: "0 0 0 2px #38BDF8",
                            borderRadius: "8px",
                          },
                          "& input": {
                            padding: 0,
                          },
                        },
                      }}
                      name={`otp-${index}`}
                      value={formik.values.otp?.[index] || ""}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        const otp = formik.values.otp.split("");
                        otp[index] = val;
                        formik.setFieldValue("otp", otp.join(""));

                        // ✅ validation sirf 4 chars pachi trigger
                        if (otp.join("").length === 4) {
                          formik.validateField("otp");
                        }

                        if (val && index < 3) {
                          const nextInput = document.querySelector(
                            `input[name=otp-${index + 1}]`
                          );
                          nextInput?.focus();
                        }
                      }}
                      onKeyDown={(e) => {
                        if (
                          e.key === "Backspace" &&
                          !formik.values.otp?.[index] &&
                          index > 0
                        ) {
                          const prevInput = document.querySelector(
                            `input[name=otp-${index - 1}]`
                          );
                          prevInput?.focus();
                        }
                      }}
                    />
                  ))}
                </Box>

                {formik.errors.otp && formik.values.otp.length === 4 && (
                  <Typography
                    color="error"
                    variant="caption"
                    textAlign="center"
                  >
                    {formik.errors.otp}
                  </Typography>
                )}

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 1,
                    mb: 0.8,
                    fontWeight: 600,
                    py: 1.3,
                    borderRadius: 2,
                    fontSize: "1rem",
                  }}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <CircularProgress size={20} sx={{ color: "#fff" }} />
                  ) : (
                    "Verify"
                  )}
                </Button>
                <Typography
                  variant="body2"
                  component="span"
                  sx={{
                    cursor: resendTimer === 0 ? "pointer" : "default",
                    color: "primary.dark",
                  }}
                  onClick={handleResend}
                >
                  {resendTimer > 0
                    ? `Resend in ${resendTimer}s`
                    : "Didn’t get the OTP? Resend"}
                </Typography>
              </Box>
            </>
          )}

          {step === "register" && (
            <>
              <Box
                sx={{
                  pt: 6,
                  pb: 0,
                  px: 5,
                  textAlign: "left",
                  color: "#fff",
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight={600}
                  mb={1}
                  color="primary.dark"
                >
                  Complete your profile
                </Typography>

                <TextField
                  name="name"
                  label="Full Name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  error={formik.touched.name && Boolean(formik.errors.name)}
                  helperText={formik.touched.name && formik.errors.name}
                  fullWidth
                  sx={{ mb: 2 }}
                />
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    label="DOB"
                    value={formik.values.dob}
                    onChange={(val) => formik.setFieldValue("dob", val)}
                    maxDate={new Date()}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        error: !!formik.errors.dob,
                        helperText: formik.errors.dob,
                      },
                    }}
                  />
                </LocalizationProvider>
                <FormControl
                  fullWidth
                  sx={{ mt: 2 }}
                  error={formik.touched.gender && Boolean(formik.errors.gender)}
                >
                  <InputLabel id="gender-label">Gender</InputLabel>
                  <Select
                    labelId="gender-label"
                    id="gender"
                    name="gender"
                    value={formik.values.gender}
                    label="Gender"
                    onChange={formik.handleChange}
                    onBlur={() => formik.setFieldTouched("gender", true)}
                  >
                    <MenuItem value="">
                      <em>Select Gender</em>
                    </MenuItem>
                    <MenuItem value="male">Male</MenuItem>
                    <MenuItem value="female">Female</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </Select>
                  {formik.touched.gender && formik.errors.gender && (
                    <FormHelperText>{formik.errors.gender}</FormHelperText>
                  )}
                </FormControl>

                <Autocomplete
                  options={cityData}
                  getOptionLabel={(option) => formatCityName(option.CityName)}
                  onChange={(e, val) => formik.setFieldValue("city", val)}
                  onBlur={() => formik.setFieldTouched("city", true)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="City"
                      error={formik.touched.city && Boolean(formik.errors.city)}
                      helperText={formik.touched.city && formik.errors.city}
                      fullWidth
                      sx={{ mt: 2 }}
                    />
                  )}
                />
                <Button
                  variant="outlined"
                  component="label"
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  Upload Profile Image
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={validateAndUploadImage}
                  />
                </Button>

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 3,
                    mb: 0.8,
                    fontWeight: 600,
                    py: 1.3,
                    borderRadius: 2,
                    fontSize: "1rem",
                  }}
                  disabled={isLoading}
                >
                  {isLoading ? <CircularProgress size={20} /> : "Register"}
                </Button>
              </Box>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
