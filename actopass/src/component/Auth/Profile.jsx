import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Avatar,
  Button,
  CircularProgress,
  Grid,
  MenuItem,
  TextField,
  Typography,
  Container,
  IconButton,
  Autocomplete,
  useMediaQuery,
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import EditIcon from "@mui/icons-material/Edit";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useSelector, useDispatch } from "react-redux";
import { logout, setUser } from "../../Redux/Slice/Authslice";
import { useSnackbar } from "notistack";
import {
  useGetUserMutation,
  useUpdateMobileNumberMutation,
} from "../../Redux/Apislice/Auth";
import { useGetCityQuery } from "../../Redux/Apislice/City";
import { useNavigate } from "react-router-dom";
import RequireLoginFallback from "./RequireLoginFallback";
import { images } from "../image";

const VisuallyHiddenInput = styled("input")({
  display: "none",
});

export default function Profile() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [updateMobileNumber] = useUpdateMobileNumberMutation();
  const [getUser] = useGetUserMutation();
  const { data: cities = [] } = useGetCityQuery();
  const [profileImage, setProfileImage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isEditable, setIsEditable] = useState(false);
  const theme = useTheme();

  const isMobileOrTablet = useMediaQuery(theme.breakpoints.down("md"));

  const capitalize = (str) =>
    typeof str === "string" && str.length
      ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
      : "";

  const handleCancel = () => {
    formik.resetForm();
    setIsEditable(false);
    setProfileImage("");
  };
  const buildPayload = (overrides = {}) => {
    const [firstName, ...rest] = (formik.values.FullName || "").split(" ");
    return {
      Mobile_Loginid: user.Mobile_Loginid,
      FirstName: firstName,
      LastName: rest.join(" "),
      FullName: formik.values.FullName,
      Gender: formik.values.Gender,
      DOB: formik.values.DOB,
      CityId: Number(formik.values.CityId),
      Profile_Image_Base64: formik.values.Profile_Image_Base64,
      ...overrides,
    };
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      FullName: user?.FullName || "",
      Gender: capitalize(user?.Gender) || "",
      DOB: user?.DOB || "",
      CityId: user?.CityId || "",
      Profile_Image_Base64: user?.Profile_Image_Base64 || "",
    },
    validationSchema: Yup.object({
      FullName: Yup.string().required("Full name is required"),
      Gender: Yup.string().required("Gender is required"),
      DOB: Yup.date().nullable(),
      CityId: Yup.number().required("City is required"),
    }),
    onSubmit: async (values) => {
      try {
        setIsLoading(true);
        const payload = buildPayload();
        await updateMobileNumber(payload).unwrap();

        // backend mathi fresh user
        const freshUser = await getUser(user.MobileNo).unwrap();
        dispatch(setUser(freshUser));
        localStorage.setItem("user", JSON.stringify(freshUser));

        enqueueSnackbar("Profile updated successfully!", {
          variant: "success",
        });
        setIsEditable(false);
      } catch (err) {
        enqueueSnackbar("Failed to update profile", { variant: "error" });
      } finally {
        setIsLoading(false);
      }
    },
  });
  const autoSaveField = async (field, value) => {
    try {
      setIsLoading(true);
      const payload = buildPayload({ [field]: value });
      await updateMobileNumber(payload).unwrap();

      // fresh user call
      const freshUser = await getUser(user.MobileNo).unwrap();
      dispatch(setUser(freshUser));
      localStorage.setItem("user", JSON.stringify(freshUser));

      enqueueSnackbar(`${field} updated successfully!`, { variant: "success" });
    } catch (err) {
      enqueueSnackbar(`Failed to update ${field}`, { variant: "error" });
    } finally {
      setIsLoading(false);
    }
  };
  // Dependency-free image compressor
  const compressImage = (file) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = URL.createObjectURL(file);

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxWidth = 800;
        const scaleSize = maxWidth / img.width;

        canvas.width = maxWidth;
        canvas.height = img.height * scaleSize;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        canvas.toBlob(
          (blob) => {
            resolve(blob);
          },
          "image/jpeg",
          0.7
        );
      };
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const compressedBlob = await compressImage(file);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Image = event.target.result.split(",")[1];
      setProfileImage(base64Image);
      formik.setFieldValue("Profile_Image_Base64", base64Image);

      await autoSaveField("Profile_Image_Base64", base64Image);
    };
    reader.readAsDataURL(compressedBlob);
  };

  useEffect(() => {
    if (user?.MobileNo) {
      const fetchUser = async () => {
        try {
          const freshUser = await getUser(user.MobileNo).unwrap();
          dispatch(setUser(freshUser));
          localStorage.setItem("user", JSON.stringify(freshUser));
        } catch (err) {
          console.error("Failed to fetch user", err);
        }
      };
      fetchUser();
    }
  }, [user?.MobileNo]);

  if (!isAuthenticated || !user) {
    return <RequireLoginFallback />;
  }

  return (
    <Box sx={{ pb: { xs: 2, sm: 4, md: 6 }, backgroundColor: "#f9f9f9" }}>
      {/* Gradient Header */}
      <Box
        sx={{
          backgroundImage: `
            linear-gradient(to right, rgba(82, 27, 160, 0.75), rgba(255, 255, 255, 0.30)),
            url(${images.listyourshowimage})`,
          backgroundSize: { xs: "fill", sm: "cover" },
          backgroundPosition: "center",
          color: "#fff",
          borderRadius: "0px",
          py: 5,
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "inline-block",
            mx: "auto",
            mb: 2,
          }}
        >
          <Avatar
            src={
              profileImage
                ? `data:image/jpeg;base64,${profileImage}`
                : user?.Profile_Image_Base64
                ? `data:image/jpeg;base64,${user.Profile_Image_Base64}`
                : user?.Profile_Image
                ? user.Profile_Image
                : `${images.nofound}`
            }
            sx={{
              width: 180,
              height: 180,
              mx: "auto",
              border: "3px solid #d6b2e6",
              boxShadow: 2,
              backgroundColor: "#fff",
            }}
          />

          {/* Edit Icon Overlay */}
          <IconButton
            component="label"
            sx={{
              position: "absolute",
              bottom: 5,
              right: 25,
              backgroundColor: "#fff",
              width: 28,
              height: 28,
              border: "2px solid #e0e0e0",
              p: 0.5,
              borderRadius: "50%",
              boxShadow: 1,
              "&:hover": {
                backgroundColor: "#eee",
              },
            }}
          >
            <EditIcon fontSize="small" color="action" />
            <VisuallyHiddenInput
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </IconButton>
        </Box>
        <Typography variant="h6" mt={1} fontWeight={600}>
          Hi, {user.FullName || "Guest"}
        </Typography>
      </Box>

      {/* Form Card */}
      <Container
        maxWidth="sm"
        sx={{
          position: "relative",
          mt: { xs: 0, sm: -2, md: -2 },
          px: { xs: 0, sm: 2, md: 4 },
        }}
      >
        <Paper
          elevation={2}
          sx={{
            p: 4,
            borderRadius: { xs: "0px", sm: "20px", md: "20px" },
            position: "relative",
          }}
        >
          {/* Edit Icon at top-right (desktop only) */}
          {/* {!isEditable && !isMobileOrTablet && ( */}
          {!isEditable && (
            <IconButton
              onClick={() => setIsEditable(true)}
              sx={{
                position: "absolute",
                top: 16,
                right: 16,
                backgroundColor: "#f3f3f3",
                border: "1px solid #ccc",
                "&:hover": {
                  backgroundColor: "#e0e0e0",
                },
              }}
            >
              <EditIcon />
            </IconButton>
          )}

          <form onSubmit={formik.handleSubmit}>
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h6" mb={2}>
                Account Details
              </Typography>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <Typography fontWeight={500} mb={0.5}>
                    Mobile Number
                  </Typography>
                  <Typography variant="body1">
                    {user?.MobileNo || "-"}{" "}
                    <Box
                      component="span"
                      sx={{
                        backgroundColor: "#d4edda",
                        color: "#155724",
                        fontSize: "12px",
                        px: 1,
                        py: 0.3,
                        ml: 1,
                        borderRadius: "4px",
                        display: "inline-block",
                      }}
                    >
                      Verified
                    </Box>
                  </Typography>
                </Grid>
              </Grid>
            </Box>

            <Box mt={4}>
              <Typography variant="subtitle2" fontWeight={600} mb={2}>
                Personal Details
              </Typography>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    id="FullName"
                    name="FullName"
                    label="Full Name"
                    value={formik.values.FullName}
                    // onChange={async (e) => {
                    //   formik.handleChange(e);
                    //   if (isMobileOrTablet)
                    //     await autoSaveField("FullName", e.target.value);
                    // }}
                    onChange={formik.handleChange}
                    error={
                      formik.touched.FullName && Boolean(formik.errors.FullName)
                    }
                    helperText={
                      formik.touched.FullName && formik.errors.FullName
                    }
                    // disabled={!isEditable && !isMobileOrTablet}
                    disabled={!isEditable}
                  />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    id="DOB"
                    type="date"
                    name="DOB"
                    label="Birthday"
                    InputLabelProps={{ shrink: true }}
                    inputProps={{
                      placeholder: "YYYY-MM-DD",
                    }}
                    value={formik.values.DOB}
                    // onChange={async (e) => {
                    //   formik.handleChange(e);
                    //   if (isMobileOrTablet)
                    //     await autoSaveField("DOB", e.target.value);
                    // }}
                    onChange={formik.handleChange}
                    // disabled={!isEditable && !isMobileOrTablet}
                    disabled={!isEditable}
                  />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    select
                    fullWidth
                    id="Gender"
                    name="Gender"
                    label="Gender"
                    value={formik.values.Gender}
                    // onChange={async (e) => {
                    //   formik.handleChange(e);
                    //   if (isMobileOrTablet)
                    //     await autoSaveField("Gender", e.target.value);
                    // }}
                    onChange={formik.handleChange}
                    error={
                      formik.touched.Gender && Boolean(formik.errors.Gender)
                    }
                    helperText={formik.touched.Gender && formik.errors.Gender}
                    // disabled={!isEditable && !isMobileOrTablet}
                    disabled={!isEditable}
                  >
                    <MenuItem value="Male">Men</MenuItem>
                    <MenuItem value="Female">Woman</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <Autocomplete
                    fullWidth
                    options={cities}
                    getOptionLabel={(option) => option.CityName}
                    value={
                      cities.find((c) => c.CityId === formik.values.CityId) ||
                      null
                    }
                    // onChange={async (e, newValue) => {
                    //   if (!isEditable && !isMobileOrTablet) return;
                    //   if (!isEditable) return;
                    //   formik.setFieldValue("CityId", newValue?.CityId || "");
                    //   if (isMobileOrTablet)
                    //     await autoSaveField(
                    //       "CityId",
                    //       Number(newValue?.CityId || 0)
                    //     );
                    // }}
                    onChange={(e, newValue) => {
                      if (!isEditable) return;
                      formik.setFieldValue("CityId", newValue?.CityId || "");
                    }}
                    // disabled={!isEditable && !isMobileOrTablet}
                    disabled={!isEditable}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        id="CityId"
                        label="City"
                        name="City"
                        error={
                          formik.touched.CityId && Boolean(formik.errors.CityId)
                        }
                        helperText={
                          formik.touched.CityId && formik.errors.CityId
                        }
                      />
                    )}
                  />
                </Grid>
              </Grid>

              <Box
                mt={4}
                display="flex"
                justifyContent={isEditable ? "space-between" : "center"}
                flexWrap="wrap"
                alignItems="center"
                gap={2}
              >
                {/* Logout always visible */}
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => {
                    localStorage.removeItem("user");
                    dispatch(logout());
                    localStorage.removeItem("MobileNo");
                    navigate("/", { replace: true });
                    window.location.reload();
                  }}
                >
                  Logout
                </Button>

                {/* Save and Cancel visible only in edit mode */}
                {/* {!isMobileOrTablet && isEditable && ( */}
                {isEditable && (
                  <Box display="flex" gap={2}>
                    <Button
                      variant="outlined"
                      color="inherit"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={isLoading}
                      startIcon={
                        isLoading ? (
                          <CircularProgress size={20} color="inherit" />
                        ) : null
                      }
                    >
                      Save
                    </Button>
                  </Box>
                )}
              </Box>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}
