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
} from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  closeLoginModal,
  logout,
  openLoginModal,
  setUser,
} from "../../Redux/Slice/Authslice";
import { useUpdateMobileNumberMutation } from "../../Redux/Apislice/Auth";
import { useSnackbar } from "notistack";
import { useGetCityQuery } from "../../Redux/Apislice/City";

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const user = useSelector((state) => state.auth.user);
  const [isEditing, setIsEditing] = useState(false);
  const [editableUser, setEditableUser] = useState({});
  const [updateMobileNumber] = useUpdateMobileNumberMutation();
  const { data: cities = [] } = useGetCityQuery();
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const parsedUser = storedUser ? JSON.parse(storedUser) : null;

    if (parsedUser?.MobileNo) {
      setTimeout(() => {
        dispatch(setUser(parsedUser));

        const fullName =
          parsedUser?.FullName ||
          `${parsedUser?.FirstName || ""} ${parsedUser?.LastName || ""}`.trim();

        const cityName =
          cities.find((city) => city.CityId === parsedUser?.CityId)?.CityName ||
          "";

        setEditableUser({
          ...parsedUser,
          Mobile_Loginid: parsedUser?.Mobile_Loginid || "",
          FullName: fullName,
          Gender: parsedUser?.Gender || "",
          DOB: parsedUser?.DOB || "",
          CityId: parsedUser?.CityId || "",
          CityName: parsedUser?.CityName || cityName,
        });
      }, 0);
    }
  }, [dispatch, cities]);
  

  const handleEditToggle = () => {
    setIsEditing((prev) => !prev);
  };
  const handleChange = (field, value) => {
    setEditableUser((prev) => ({ ...prev, [field]: value }));
  };
  const handleSave = async () => {
    if (
      !user?.Mobile_Loginid ||
      user.Mobile_Loginid !== editableUser.Mobile_Loginid
    ) {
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
      gender: editableUser?.Gender ?? "",
      dob: editableUser?.DOB ?? "",
      cityId: editableUser?.CityId ?? "",
      profileImageBase64: editableUser?.Profile_Image_Base64 ?? "",
    };

    // Check if at least one field is updated
    const isModified =
      firstName !== (user?.FirstName || "") ||
      lastName !== (user?.LastName || "") ||
      payload.gender !== (user?.Gender || "") ||
      payload.dob !== (user?.DOB || "") ||
      payload.cityId !== (user?.CityId || "") ||
      payload.profileImageBase64 !== (user?.Profile_Image_Base64 || "");

    if (!isModified) {
      enqueueSnackbar("No changes detected to update.", { variant: "info" });
      return;
    }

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
      setIsEditing(false);
      enqueueSnackbar("Profile updated successfully!", { variant: "success" });
    } catch (error) {
      enqueueSnackbar("Failed to update profile. Please try again.", {
        variant: "error",
      });
    }
  };

  const getCityNameById = (id) => {
    const found = cities.find((city) => city.CityId === id);
    return found ? found.CityName : "";
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditableUser((prev) => ({
          ...prev,
          Profile_Image_Base64: reader.result.split(",")[1],
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (!user?.MobileNo) {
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
          }}
        >
          <Typography variant="h6" align="center" gutterBottom>
            Please log in or register to view your profile.
          </Typography>

          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={() => dispatch(openLoginModal())}
          >
            Login / Register
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          position: "relative",
          maxWidth: 600,
          mx: "auto",
        }}
      >
        <Tooltip title={isEditing ? "Save Profile" : "Edit Profile"}>
          <IconButton
            onClick={isEditing ? handleSave : handleEditToggle}
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              zIndex: 1,
              backgroundColor: "#ffffff",
              border: "1px solid #ccc",
              boxShadow: 3,
              "&:hover": {
                backgroundColor: "#f0f0f0",
              },
            }}
          >
            {isEditing ? <SaveIcon /> : <EditIcon />}
          </IconButton>
        </Tooltip>

        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 6,
            background: "linear-gradient(to bottom, #f9fafc, #ffffff)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
          }}
        >
          <Box
            display="flex"
            justifyContent="center"
            position="relative"
            mb={2}
          >
            <Avatar
              alt={editableUser?.FullName}
              src={
                editableUser?.Profile_Image_Base64
                  ? `data:image/${
                      editableUser?.Profile_Image_Type || "jpeg"
                    };base64,${editableUser?.Profile_Image_Base64}`
                  : user?.Profile_Image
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
                variant="contained"
                component="label"
                size="small"
                sx={{
                  position: "absolute",
                  bottom: 0,
                  right: "calc(50% - 60px)",
                  backgroundColor: "#ffffff",
                  color: "#000",
                  fontSize: "0.75rem",
                  px: 2,
                  py: 0.5,
                  boxShadow: 2,
                }}
              >
                Upload
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </Button>
            )}
          </Box>

          <Divider sx={{ my: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                Full name
              </Typography>
              <TextField
                value={editableUser?.FullName || ""}
                disabled={!isEditing}
                fullWidth
                variant="outlined"
                size="small"
                onChange={(e) => handleChange("FullName", e.target.value)}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                Mobile Number
              </Typography>
              <TextField
                value={editableUser?.MobileNo || ""}
                disabled
                fullWidth
                variant="outlined"
                size="small"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                Gender
              </Typography>
              <TextField
                select
                value={
                  editableUser?.Gender?.charAt(0).toUpperCase() +
                    editableUser?.Gender?.slice(1).toLowerCase() || ""
                }
                disabled={!isEditing}
                fullWidth
                variant="outlined"
                size="small"
                onChange={(e) => handleChange("Gender", e.target.value)}
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                Date of Birth
              </Typography>
              <TextField
                type="date"
                value={editableUser?.DOB || ""}
                disabled={!isEditing}
                onChange={(e) => handleChange("DOB", e.target.value)}
                fullWidth
                variant="outlined"
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                City
              </Typography>
              {isEditing ? (
                <>
                  <Autocomplete
                    options={[...cities].sort((a, b) =>
                      a.CityName.localeCompare(b.CityName)
                    )}
                    getOptionLabel={(option) => option.CityName}
                    value={
                      cities.find(
                        (city) =>
                          String(city.CityId) == String(editableUser?.CityId)
                      ) || null
                    }
                    onChange={(e, newValue) => {
                      handleChange("CityId", newValue?.CityId || "");
                      handleChange("CityName", newValue?.CityName || "");
                    }}
                    renderInput={(params) => (
                      <TextField {...params} variant="outlined" size="small" />
                    )}
                    fullWidth
                    disableClearable
                  />
                </>
              ) : (
                <TextField
                  value={getCityNameById(editableUser?.CityId)}
                  disabled
                  fullWidth
                  variant="outlined"
                  size="small"
                />
              )}
            </Grid>
          </Grid>

          <Box mt={4} textAlign="center">
            <Button
              variant="outlined"
              color="error"
              onClick={() => {
                localStorage.removeItem("user");
                dispatch(logout());
                dispatch(openLoginModal());
                navigate("/home");
              }}
            >
              Logout
            </Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
