import React, { useState, useEffect } from "react";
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
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  FormHelperText,
  Autocomplete,
  InputAdornment,
  Stack,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import CitySelector from "../CityBox/CityBox";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  login,
  closeLoginModal,
  setUser,
  logout,
} from "../../Redux/Slice/Authslice";
import { useSnackbar } from "notistack";
import {
  useCheckMobileExistsMutation,
  useCreateMobilenumberMutation,
} from "../../Redux/Apislice/Auth";
import { images } from "../image";
import { useGetCityQuery } from "../../Redux/Apislice/City";
import CitySelect from "./CitySelect";
import { verifyOtp } from "./verifyOtp";

export default function LoginModal() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isOpen = useSelector((state) => state.auth.showLoginModal);
  const { enqueueSnackbar } = useSnackbar();
  const [params] = useSearchParams();
  // const redirectPath = params.get("redirect") || "/";

  // const handleLoginSuccess = () => {
  //   navigate(redirectPath);
  // };
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [serverOtp, setServerOtp] = useState("");
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);
  const [profileImageBase64, setProfileImageBase64] = useState("");
  const [loginData, setLoginData] = useState(null);
  const [cityId, setCityId] = useState("");
  const [error, setError] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [step, setStep] = useState("login");
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [checkMobileExists] = useCheckMobileExistsMutation();
  const [createMobilenumber] = useCreateMobilenumberMutation();
  const { data: cityData, isLoading: citiesLoading } = useGetCityQuery();

  const cities = cityData ?? [];
  const formatCityName = (value) => {
    if (!value) return "";
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  };

  const storeUserToLocal = (payload) => {
    localStorage.setItem("user", JSON.stringify(payload));
    localStorage.setItem("MobileNo", payload.MobileNo);
    localStorage.setItem("AuthorizationKey", payload.AuthorizationKey);
  };
  const clearForm = () => {
    setMobile("");
    setOtp("");
    setName("");
    setGender("other");
    setDob(null);
    setError("");
    setRegisterError("");
    setProfileImageBase64("");
    setCityId("");
    setStep("login");
  };
  const validateForm = () => {
    if (!cityId) {
      setRegisterError("Please select your city.");
      return false;
    }
    setRegisterError("");
    return true;
  };

  const handleClose = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("MobileNo");
    localStorage.removeItem("AuthorizationKey");

    dispatch(logout());
    clearForm();
    dispatch(closeLoginModal());
  };

  const handleLogin = async () => {
    setError("");
    if (!/^\d{10}$/.test(mobile)) {
      setError("Enter a valid 10-digit number.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await checkMobileExists(mobile);
      const data = res?.data;
      if (data?.AuthorizationKey) {
        localStorage.setItem("AuthorizationKey", data.AuthorizationKey);
        dispatch(login(data));
      }

      if (data?.hasOtp) {
        setLoginData({ ...data, MobileNo: mobile });
        setStep("otp");
      } else {
        enqueueSnackbar("OTP not received. Try again.", { variant: "warning" });
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Try again.");
    } finally {
      setIsLoading(false);
    }
  };
  const handleVerifyOtp = async () => {
    if (otp.length !== 4) {
      setError("Please enter a valid 4-digit OTP.");
      return;
    }

    try {
      const res = await verifyOtp(loginData?.MobileNo, otp);

      if (!res.success) {
        setError(res.message || "Invalid OTP");
        return;
      }

      if (res.isExistingUser) {
        // ✅ Store user data and token securely
        storeUserToLocal(res.user);
        if (res.token) {
          localStorage.setItem("AuthorizationToken", res.token);
        }

        dispatch(setUser(res.user));
        dispatch(login(res.user));
        dispatch(closeLoginModal());
        enqueueSnackbar("Login successful!", { variant: "success" });
        clearForm();
      } else {
        enqueueSnackbar("OTP verified! Please complete registration.", {
          variant: "success",
        });
        setStep("register");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
      console.error("OTP verify error:", err);
    }
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    const firstName = name.trim().split(" ")[0] || "";
    const lastName = name.trim().split(" ").slice(1).join(" ");

    const formattedDOB = dob ? new Date(dob).toISOString().split("T")[0] : "";
    const pureBase64 = profileImageBase64?.split(",")[1] || "";

    if (!selectedCity) {
      setRegisterError("Invalid city selected.");
      setIsLoading(false);
      return;
    }

    const userData = {
      mobileNo: mobile,
      firstName,
      lastName,
      profileImageBase64: pureBase64,
      gender,
      cityId: selectedCity.CityId,
      userCode: selectedCity.UserCode || "",
      fullName: name,
      dob: formattedDOB || null,
    };

    try {
      const res = await createMobilenumber(userData).unwrap();

      if (
        res?.response === "New record" ||
        res?.response === "Existing record"
      ) {
        const fullName = `${firstName} ${lastName}`.trim();

        const payload = {
          MobileNo: res?.MobileNo,
          Mobile_Loginid: res?.Mobile_Loginid || "",
          FirstName: firstName || "",
          LastName: lastName || "",
          CityId: selectedCity.CityId || "",
          FullName: fullName,
          Gender: gender,
          DOB: formattedDOB,
          CityName: selectedCity.CityName,
          Profile_Image: res?.Profile_Image || "",
          Profile_Image_Base64: pureBase64,
          AuthorizationKey: res?.AuthorizationKey || "",
        };

        storeUserToLocal(payload);
        dispatch(setUser(payload));
        dispatch(closeLoginModal());

        enqueueSnackbar("Registration successful!", { variant: "success" });
        clearForm();
      } else {
        setRegisterError("Registration failed.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      setRegisterError(err?.data?.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 8,
        },
      }}
    >
      <DialogTitle
        sx={{
          p: 0,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            bgcolor: "primary.main",
            py: 4,
            textAlign: "center",
            color: "#fff",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, letterSpacing: 1, fontSize: "3rem" }}
          >
            <Box component="img" src={images.logo} alt="Logo" />
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 500, opacity: 0.9, mt: 1 }}
          >
            Experience the best in Movies, and Events.
          </Typography>

          <IconButton
            onClick={handleClose}
            sx={{ position: "absolute", top: 10, right: 10, color: "#fff" }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <Box sx={{ px: 10, py: 3 }}>
        {step === "login" && (
          <>
            <Typography variant="h6" fontWeight={600} mb={1}>
              {" "}
              Enter your WhatsApp number
            </Typography>
            <Typography component="h6" color="text.secondary" mb={1}>
              If you don’t have an account yet, we’ll create one for you
            </Typography>
            <Box display="flex" gap={1}>
              <TextField sx={{ width: "15%" }} value="+91" disabled />
              <TextField
                fullWidth
                placeholder="Enter Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                inputProps={{ maxLength: 10 }}
                error={!!error}
                helperText={error}
                type="tel"
              />
            </Box>

            <Button
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                fontWeight: 600,
                py: 1.3,
                borderRadius: 2,
                fontSize: "1rem",
              }}
              onClick={handleLogin}
              disabled={mobile.length !== 10 || isLoading}
            >
              {isLoading ? <CircularProgress size={24} /> : "Continue"}
            </Button>
          </>
        )}

        {step === "otp" && (
          <>
            <Typography variant="h6" fontWeight={600} mb={1}>
              Enter OTP
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                alignItems: "center",
                mb: 1,
              }}
            >
              <Typography
                variant="body2"
                component="span"
                color="text.secondary"
              >
                We’ve sent a verification code to +91 {mobile}
              </Typography>

              <Typography
                variant="body2"
                component="span"
                color="success.main"
                sx={{
                  cursor: "pointer",
                  ml: 1,
                  fontWeight: 500,
                  display: "inline-flex",
                  alignItems: "center",
                }}
                onClick={() => setStep("login")}
              >
                <EditIcon sx={{ fontSize: 16, mr: 0.5 }} />
                Edit
              </Typography>
            </Box>

            <TextField
              fullWidth
              type="tel"
              autoFocus
              inputMode="numeric"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              inputProps={{
                maxLength: 4,
                inputMode: "numeric",
                pattern: "\\d*",
              }}
              error={!!error}
              helperText={error}
            />

            <Button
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
              onClick={handleVerifyOtp}
              disabled={otp.length !== 4}
            >
              Verify
            </Button>
            <Typography
              variant="body2"
              component="span"
              sx={{
                cursor: "pointer",
                color: "primary.dark",
                "&:hover": { textDecoration: "underline" },
                size: "small",
                textAlign: "left",
              }}
              onClick={handleLogin}
              color="primary"
              style={{ cursor: "pointer" }}
            >
              Didn’t get the OTP? Resend
            </Typography>
          </>
        )}

        {step === "register" && (
          <>
            <Typography variant="h5" fontWeight={700} mb={2}>
              Complete your profile
            </Typography>

            <Stack spacing={2}>
              {/* Full Name */}
              <TextField
                fullWidth
                label="Full Name"
                value={name || ""}
                onChange={(e) => setName(e.target.value)}
                error={!name && !!registerError}
                helperText={!name && registerError ? registerError : ""}
              />

              {/* DOB */}
              {/* <TextField
                fullWidth
                label="Date of Birth"
                type="date"
                value={dob || ""}
                onChange={(e) => setDob(e.target.value)}
                InputLabelProps={{ shrink: true }}
              /> */}
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Date of Birth"
                  value={dob || null}
                  onChange={(newValue) => setDob(newValue)}
                  maxDate={new Date()}
                  disableFuture
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error: !!registerError && !dob,
                      helperText: !dob && registerError ? registerError : "",
                    },
                  }}
                />
              </LocalizationProvider>
              {/* Gender */}
              <FormControl fullWidth error={!gender && !!registerError}>
                <InputLabel>Gender</InputLabel>
                <Select
                  value={gender || ""}
                  label="Gender"
                  onChange={(e) => setGender(e.target.value)}
                >
                  <MenuItem value="male">Male</MenuItem>
                  <MenuItem value="female">Female</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
                {!gender && registerError && (
                  <FormHelperText>{registerError}</FormHelperText>
                )}
              </FormControl>

              {/* City Autocomplete */}
              <Autocomplete
                freeSolo
                options={
                  cities?.map((city) => formatCityName(city.CityName)) || []
                }
                loading={!cities?.length}
                inputValue={search}
                onInputChange={(event, newInputValue) => {
                  setSearch(newInputValue);

                  const matchedCity = cities.find(
                    (c) =>
                      c.CityName.toLowerCase() === newInputValue.toLowerCase()
                  );

                  if (matchedCity) {
                    if (cityId !== matchedCity.CityId) {
                      setCityId(matchedCity.CityId);
                    }
                    if (selectedCity?.CityId !== matchedCity.CityId) {
                      setSelectedCity(matchedCity);
                    }
                  } else {
                    if (cityId !== "") setCityId("");
                    if (selectedCity !== null) setSelectedCity(null);
                  }
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Search for your city"
                    variant="outlined"
                    error={!cityId && !!registerError}
                    helperText={!cityId && registerError ? registerError : ""}
                    InputProps={{
                      ...params.InputProps,
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon color="action" />
                        </InputAdornment>
                      ),
                      style: {
                        textTransform: "none",
                      },
                    }}
                    sx={{ textTransform: "none" }}
                  />
                )}
              />

              {/* Image Upload */}
              <Button
                variant="outlined"
                component="label"
                fullWidth
                sx={{ fontWeight: 600, py: 1 }}
              >
                Upload Profile Image
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (!file) return;

                    if (!file.type.match("image.*")) {
                      setRegisterError("Please select an image file");
                      return;
                    }

                    if (file.size > 1024 * 1024) {
                      setRegisterError("Image must be less than 1MB");
                      return;
                    }

                    const reader = new FileReader();
                    reader.onload = () => {
                      setProfileImageBase64(reader.result);
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </Button>

              {/* Image Preview */}
              {profileImageBase64 && (
                <Box textAlign="center">
                  <img
                    src={profileImageBase64}
                    alt="Profile Preview"
                    style={{
                      maxWidth: "100%",
                      maxHeight: 200,
                      borderRadius: 8,
                      marginTop: 8,
                    }}
                  />
                </Box>
              )}

              {/* Error */}
              {registerError && (
                <Typography variant="caption" color="error">
                  {registerError}
                </Typography>
              )}

              {/* Submit Button */}
              <Button
                fullWidth
                variant="contained"
                onClick={handleRegister}
                disabled={!cityId || isLoading}
                sx={{
                  fontWeight: 700,
                  fontSize: "1rem",
                  py: 1.2,
                  borderRadius: 2,
                  mt: 1,
                }}
              >
                {isLoading ? <CircularProgress size={24} /> : "Register"}
              </Button>
            </Stack>
          </>
        )}
      </Box>
    </Dialog>
  );
}
