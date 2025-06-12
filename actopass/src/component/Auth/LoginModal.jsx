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
} from "@mui/material";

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
    if (!name.trim()) {
      setRegisterError("Please enter your name.");
      return false;
    }
    if (!dob) {
      setRegisterError("Please enter your date of birth.");
      return false;
    }
    if (!gender) {
      setRegisterError("Please select your gender.");
      return false;
    }
    if (!cityId) {
      setRegisterError("Please select your city.");
      return false;
    }
    if (!profileImageBase64) {
      setRegisterError("Please upload a profile image.");
      return false;
    }
    setRegisterError(""); // clear on success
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

      if (data?.response === "0" || data?.response === "1") {
        setServerOtp(data.otp.toString());
        localStorage.setItem("MobileNo", data.MobileNo);
        localStorage.setItem("AuthorizationKey", data.AuthorizationKey);
        setLoginData(data);
        setStep("otp");
      } else {
        enqueueSnackbar("Something went wrong. Try again.", {
          variant: "warning",
        });
      }
    } catch {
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

    if (otp !== serverOtp) {
      setError("Invalid OTP. Please try again.");
      return;
    }

    const storedMobile = localStorage.getItem("MobileNo");
    const storedAuthKey = localStorage.getItem("AuthorizationKey");

    if (
      !storedMobile ||
      !storedAuthKey ||
      !loginData ||
      !loginData.Mobile_Loginid
    ) {
      setStep("register");
      return;
    }

    const isRegistered = loginData?.response === "0";

    const payload = {
      MobileNo: storedMobile,
      Mobile_Loginid: loginData.Mobile_Loginid || "",
      FullName: loginData.FullName || "",
      Gender: loginData.Gender || "",
      DOB: loginData.DOB || "",
      CityName: loginData.CityName || "",
      Profile_Image: loginData.Profile_Image || "",
      AuthorizationKey: storedAuthKey,
    };

    storeUserToLocal(payload);

    dispatch(login({ phone: storedMobile, name: payload.FullName }));
    dispatch(closeLoginModal());

    enqueueSnackbar(
      isRegistered
        ? "Login successful!"
        : "OTP verified! Please complete registration.",
      { variant: "success" }
    );

    clearForm();
    setStep(isRegistered ? "login" : "register");
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    const firstName = name.trim().split(" ")[0] || "";
    const lastName = name.trim().split(" ").slice(1).join(" ");
    const selectedCity = cities.find((city) => city.CityId === cityId);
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
      dob: formattedDOB,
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
          UserCode: res?.UserCode || "",
          FullName: fullName,
          Gender: gender,
          DOB: formattedDOB,
          CityName: selectedCity.CityName,
          Profile_Image: res?.Profile_Image || "",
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

  useEffect(() => {
    const existingUser = localStorage.getItem("user");
    if (existingUser) {
      const user = JSON.parse(existingUser);
      dispatch(setUser(user));
      dispatch(login({ phone: user.MobileNo, name: user.FullName }));
      dispatch(closeLoginModal());
    }
  }, [dispatch]);

  return (
    <Dialog open={isOpen} onClose={handleClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box component="img" src={images.logo} alt="Logo" sx={{ height: 40 }} />
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ padding: 3 }}>
        {step === "login" && (
          <>
            <Typography variant="h6">Sign In / Create Account</Typography>
            <Typography variant="body2" mb={1}>
              Enter your WhatsApp number
            </Typography>
            <TextField
              fullWidth
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
              inputProps={{ maxLength: 10 }}
              error={!!error}
              helperText={error}
              type="tel"
            />
            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2 }}
              onClick={handleLogin}
              disabled={mobile.length !== 10 || isLoading}
            >
              {isLoading ? <CircularProgress size={24} /> : "Continue"}
            </Button>
          </>
        )}

        {step === "otp" && (
          <>
            <Typography variant="h6">Verify OTP</Typography>
            <Typography variant="body2" mb={1}>
              OTP sent to +91 {mobile}
            </Typography>
            <TextField
              fullWidth
              type="tel"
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
              sx={{ mt: 2 }}
              onClick={handleVerifyOtp}
              disabled={otp.length !== 4}
            >
              Verify
            </Button>
            <Typography
              variant="caption"
              sx={{ mt: 1 }}
              onClick={handleLogin}
              color="primary"
              style={{ cursor: "pointer" }}
            >
              Resend OTP
            </Typography>
          </>
        )}

        {step === "register" && (
          <>
            <Typography variant="h5" fontWeight={600} mb={2}>
              Register
            </Typography>

            <TextField
              fullWidth
              label="Full Name"
              value={name || ""}
              onChange={(e) => setName(e.target.value)}
              error={!name && !!registerError}
              helperText={!name && registerError ? registerError : ""}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Date of Birth"
              type="date"
              value={dob || ""}
              onChange={(e) => setDob(e.target.value)}
              InputLabelProps={{ shrink: true }}
              sx={{ mb: 2 }}
            />

            <FormControl
              fullWidth
              error={!gender && !!registerError}
              sx={{ mb: 2 }}
            >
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

            <Autocomplete
              freeSolo
              options={cities?.map((city) => city.CityName) || []}
              inputValue={search}
              onInputChange={(event, newInputValue) => {
                setSearch(newInputValue);
                const matchedCity = cities.find(
                  (c) =>
                    c.CityName.toLowerCase() === newInputValue.toLowerCase()
                );
                setCityId(matchedCity ? matchedCity.CityId : "");
              }}
              sx={{ mb: 2 }}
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
                  }}
                />
              )}
            />

            <Button
              variant="outlined"
              component="label"
              fullWidth
              sx={{ mb: 2 }}
            >
              Upload Profile Image
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    if (file.size > 1024 * 1024) {
                      setRegisterError("Image must be less than 1MB");
                      return;
                    }

                    const reader = new FileReader();
                    reader.onloadend = () => {
                      const base64 = reader.result;
                      setProfileImageBase64(base64);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </Button>
            {profileImageBase64 && (
              <Box mt={2} textAlign="center">
                <img
                  src={profileImageBase64}
                  alt="Profile Preview"
                  style={{ maxWidth: "100%", maxHeight: 200, borderRadius: 8 }}
                />
              </Box>
            )}

            {registerError && (
              <Typography variant="caption" color="error" sx={{ mb: 1 }}>
                {registerError}
              </Typography>
            )}

            <Button
              fullWidth
              variant="contained"
              onClick={handleRegister}
              disabled={isLoading}
            >
              {isLoading ? <CircularProgress size={24} /> : "Register"}
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
