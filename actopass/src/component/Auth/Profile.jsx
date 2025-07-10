import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Paper,
  Button,
  Divider,
  TextField,
  IconButton,
  Tooltip,
  MenuItem,
  Autocomplete,
  CircularProgress,
  Grid,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  clearAuth,
  closeLoginModal,
  logout,
  openLoginModal,
  setUser,
} from "../../Redux/Slice/Authslice";
import { useUpdateMobileNumberMutation } from "../../Redux/Apislice/Auth";
import { useSnackbar } from "notistack";
import { useGetCityQuery } from "../../Redux/Apislice/City";
import { styled } from "@mui/material/styles";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [editableUser, setEditableUser] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [updateMobileNumber] = useUpdateMobileNumberMutation();
  const { data: cities = [], isLoading: citiesLoading } = useGetCityQuery();
  const [originalUser, setOriginalUser] = useState({});
  useEffect(() => {
    try {
      if (!user || cities.length === 0) return;

      const storedUser = user || JSON.parse(localStorage.getItem("user")) || {};

      const fullName =
        storedUser?.FullName ||
        `${storedUser?.FirstName || ""} ${storedUser?.LastName || ""}`.trim();

      const cityName =
        cities.find((city) => city.CityId === storedUser?.CityId)?.CityName ||
        storedUser?.CityName ||
        "";
      const populatedUser = {
        ...storedUser,
        Mobile_Loginid: storedUser?.Mobile_Loginid || "",
        FullName: fullName,
        Gender: storedUser?.Gender || "",
        DOB: storedUser?.DOB || "",
        CityId: storedUser?.CityId || "",
        CityName: cityName,
        Profile_Image_Base64: storedUser?.Profile_Image_Base64 || "",
      };

      setEditableUser(populatedUser);
      setOriginalUser(populatedUser);
    } catch (error) {
      console.error("Error user data:", error);
    }
  }, [user, cities]);

  const handleEditToggle = () => {
    if (isEditing) {
      // Reset to original values when canceling edit
      setEditableUser(originalUser);
    }
    setIsEditing((prev) => !prev);
  };

  const handleChange = (field, value) => {
    setEditableUser((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!user?.Mobile_Loginid) {
      enqueueSnackbar("Unauthorized update attempt. Please log in again.", {
        variant: "error",
      });
      return;
    }

    const nameParts = (editableUser?.FullName || "").trim().split(" ");
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || "";

    const payload = {
      mobileLoginId: user.Mobile_Loginid,
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`.trim(),
      gender: editableUser?.Gender || "",
      dob: editableUser?.DOB || "",
      cityId: Number(editableUser?.CityId) || 0,
      profileImageBase64: editableUser?.Profile_Image_Base64 || "",
    };

    // Check if any field is actually modified
    const isModified = Object.keys(payload).some(
      (key) =>
        JSON.stringify(payload[key]) !==
        JSON.stringify(
          {
            mobileLoginId: user.Mobile_Loginid,
            firstName: originalUser?.FirstName || "",
            lastName: originalUser?.LastName || "",
            fullName: originalUser?.FullName || "",
            gender: originalUser?.Gender || "",
            dob: originalUser?.DOB || "",
            cityId: originalUser?.CityId || 0,
            profileImageBase64: originalUser?.Profile_Image_Base64 || "",
          }[key]
        )
    );

    if (!isModified) {
      enqueueSnackbar("No changes detected to update.", { variant: "info" });
      setIsEditing(false);
      return;
    }

    setIsLoading(true);
    try {
      const response = await updateMobileNumber(payload).unwrap();
      const updatedUser = {
        ...editableUser,
        FirstName: firstName,
        LastName: lastName,
        FullName: payload.fullName,
      };

      dispatch(setUser(updatedUser));
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setOriginalUser(updatedUser);
      setIsEditing(false);
      enqueueSnackbar("Profile updated successfully!", { variant: "success" });
    } catch (error) {
      enqueueSnackbar(
        error.data?.message || "Failed to update profile. Please try again.",
        {
          variant: "error",
        }
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type and size
    if (!file.type.match("image.*")) {
      enqueueSnackbar("Please upload an image file", { variant: "error" });
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      enqueueSnackbar("Image size should be less than 2MB", {
        variant: "error",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Image = event.target.result.split(",")[1];
      const updatedUser = {
        ...editableUser,
        Profile_Image_Base64: base64Image,
      };

      setEditableUser(updatedUser);
      enqueueSnackbar("Image uploaded successfully!", {
        variant: "success",
      });
    };
    reader.onerror = () => {
      enqueueSnackbar("Error reading image file", { variant: "error" });
    };
    reader.readAsDataURL(file);
  };

  if (!isAuthenticated || !user) {
    return (
      <Box sx={{ p: 3 }}>
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 4,
            maxWidth: 500,
            mx: "auto",
            backgroundColor: "#fdfdfd",
            textAlign: "center",
          }}
        >
          <Typography variant="h6" gutterBottom>
            Please log in to view your profile
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => dispatch(openLoginModal())}
            sx={{ mt: 2 }}
          >
            Login / Register
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <Box
        sx={{
          position: "relative",
          maxWidth: 800,
          mx: "auto",
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            background: "linear-gradient(to bottom, #f9fafc, #ffffff)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography variant="h5" fontWeight="bold">
              My Profile
            </Typography>
            <Box>
              {isEditing ? (
                <>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={handleEditToggle}
                    startIcon={<CancelIcon />}
                    sx={{ mr: 1 }}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleSave}
                    startIcon={
                      isLoading ? (
                        <CircularProgress size={20} color="inherit" />
                      ) : (
                        <SaveIcon />
                      )
                    }
                    disabled={isLoading}
                  >
                    Save
                  </Button>
                </>
              ) : (
                <Button onClick={handleEditToggle} startIcon={<EditIcon />}>
                  Edit
                </Button>
              )}
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Grid container spacing={3}>
            <Grid
              item
              size={{ xs: 12 }}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: 120,
                  height: 120,
                  marginBottom: 4,
                }}
              >
                <Avatar
                  alt={editableUser?.FullName}
                  src={
                    editableUser?.Profile_Image_Base64
                      ? `data:image/jpeg;base64,${editableUser.Profile_Image_Base64}`
                      : editableUser?.Profile_Image || "/default-avatar.png"
                  }
                  sx={{
                    width: 120,
                    height: 120,
                    border: "4px solid white",
                    boxShadow: 2,
                  }}
                />
                {isEditing && (
                  <Button
                    component="label"
                    variant="contained"
                    color="secondary"
                    size="small"
                    startIcon={<CloudUploadIcon />}
                    sx={{
                      position: "absolute",
                      bottom: "-35px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      whiteSpace: "nowrap",
                      boxShadow: 2,
                    }}
                  >
                    Change
                    <VisuallyHiddenInput
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                  </Button>
                )}
              </Box>
            </Grid>

            <Grid item size={{ xs: 12, md: 6 }}>
              <TextField
                label="Full Name"
                value={editableUser?.FullName || ""}
                disabled={!isEditing}
                fullWidth
                variant="outlined"
                size="small"
                onChange={(e) => handleChange("FullName", e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item size={{ xs: 12, md: 6 }}>
              <TextField
                label="Mobile Number"
                value={editableUser?.MobileNo || ""}
                disabled
                fullWidth
                variant="outlined"
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item size={{ xs: 12, md: 6 }}>
              <TextField
                select
                label="Gender"
                value={editableUser?.Gender || ""}
                disabled={!isEditing}
                fullWidth
                variant="outlined"
                size="small"
                onChange={(e) => handleChange("Gender", e.target.value)}
                InputLabelProps={{ shrink: true }}
              >
                <MenuItem value="">Select Gender</MenuItem>
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </TextField>
            </Grid>

            <Grid item size={{ xs: 12, md: 6 }}>
              <TextField
                type="date"
                label="Date of Birth"
                value={editableUser?.DOB || ""}
                disabled={!isEditing}
                onChange={(e) => handleChange("DOB", e.target.value)}
                fullWidth
                variant="outlined"
                size="small"
                InputLabelProps={{ shrink: true }}
                inputProps={{
                  max: new Date().toISOString().split("T")[0],
                }}
              />
            </Grid>

            <Grid item size={{ xs: 12}}>
              {citiesLoading ? (
                <CircularProgress size={24} />
              ) : (
                <Autocomplete
                  options={[...cities].sort((a, b) =>
                    a.CityName.localeCompare(b.CityName)
                  )}
                  getOptionLabel={(option) =>
                    option?.CityName?.toString() || ""
                  }
                  value={
                    cities.find(
                      (city) => city.CityId === Number(editableUser?.CityId)
                    ) || null
                  }
                  onChange={(e, newValue) => {
                    handleChange("CityId", newValue?.CityId || "");
                    handleChange("CityName", newValue?.CityName || "");
                  }}
                  disabled={!isEditing}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="City"
                      variant="outlined"
                      size="small"
                      InputLabelProps={{ shrink: true }}
                    />
                  )}
                  fullWidth
                />
              )}
            </Grid>
          </Grid>

          <Box sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
            <Button
              variant="outlined"
              color="error"
              onClick={() => {
                dispatch(logout());
                localStorage.removeItem("user");
                dispatch(clearAuth());
                navigate("/");
                enqueueSnackbar("Logged out", {
                  variant: "success",
                });
              }}
              sx={{ px: 4 }}
            >
              Logout
            </Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
