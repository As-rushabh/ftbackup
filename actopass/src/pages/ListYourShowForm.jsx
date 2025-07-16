import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Divider,
  Avatar,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  AccountCircle,
  Email,
  Phone,
  Business,
  CreditCard,
  Public,
  LinkedIn,
  Facebook,
  Instagram,
  Twitter,
  GitHub,
  Description,
  LocationOn,
  EventAvailable,
  ConfirmationNumber,
  Payment,
  Send,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import { useCreateListYourShowMutation } from "../Redux/Apislice/Organizer";
import { Snackbar, Alert } from "@mui/material";

const validationSchema = Yup.object({
  Name: Yup.string().required("Name is required"),
  MobileNo: Yup.string()
    .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number")
    .required("Mobile number is required"),
  CompanyName: Yup.string().required("Company name is required"),
  OrganizerDescription: Yup.string().required(
    "Organizer Description is required"
  ),
  SendMessageType: Yup.string().required("Message type is required"),
});

export default function ListYourShowForm() {
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state) => state.list.isAuthenticated);
  const [open, setOpen] = React.useState(false);
  const [error, setError] = React.useState(false);
  const theme = useTheme();
  const [createListYourShow, { isLoading }] = useCreateListYourShowMutation();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/list-your-show");
    }
  }, [isAuthenticated, navigate]);

  const formik = useFormik({
    initialValues: {
      Name: "",
      MobileNo: "",
      SendMessageType: "EMAIL",
      CompanyName: "",
      GSTNo: "",
      PanNo: "",
      OrganizerDescription: "",
      FullAddress: "",
      LinkdinLink: "",
      TwitterLink: "",
      FaceBookLink: "",
      GitHubLink: "",
      InstagramLink: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        await createListYourShow(values).unwrap();
        setOpen(true);
        formik.resetForm();
      } catch (err) {
        console.error("Submission error:", err);
        setError(true);
      }
    },
  });

  const renderTextField = (
    name,
    label,
    Icon,
    multiline = false,
    type = "text"
  ) => (
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        variant="outlined"
        label={label}
        name={name}
        size="medium"
        type={type}
        multiline={multiline}
        rows={multiline ? 3 : 1}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched[name] && Boolean(formik.errors[name])}
        helperText={formik.touched[name] && formik.errors[name]}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Icon sx={{ color: theme.palette.primary.main }} />
            </InputAdornment>
          ),
          sx: {
            borderRadius: "8px",
            // backgroundColor: "rgba(0,0,0,0.1)",
          },
        }}
        InputLabelProps={
          {
            // sx: { color: theme.palette.text.primary },
          }
        }
      />
    </Grid>
  );

  const renderSelectField = (name, label, Icon, options) => (
    <Grid size={{ xs: 12, sm: 6 }}>
      <FormControl fullWidth size="medium">
        <InputLabel>{label}</InputLabel>
        <Select
          name={name}
          value={formik.values[name]}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched[name] && Boolean(formik.errors[name])}
          label={label}
          startAdornment={
            <InputAdornment position="start">
              <Icon sx={{ color: theme.palette.primary.main }} />
            </InputAdornment>
          }
          sx={{
            borderRadius: "8px",
            // backgroundColor: "rgba(0,0,0,0.1)",
          }}
        >
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Grid>
  );

  return (
    <Box
      sx={{
        py: 2,
        bgcolor: theme.palette.primary.contrastText,
        minHeight: "100vh",
      }}
    >
      <Paper
        elevation={4}
        sx={{
          maxWidth: 1160,
          mx: "auto",
          p: 4,
          bgcolor: theme.palette.primary.contrastText,
          borderRadius: "16px",
          border: `2px solid ${theme.palette.primary.light}`,
          boxShadow: `0px 4px 20px ${theme.palette.primary.light}40`,
        }}
      >
        <Box textAlign="center" mb={4}>
          <Typography
            variant="h4"
            fontWeight={700}
            gutterBottom
            color={theme.palette.primary.main}
            sx={{
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block",
            }}
          >
            Organizer Registration
          </Typography>
          <Typography variant="subtitle1" color={theme.palette.text.secondary}>
            Complete your registration to start listing your events
          </Typography>
        </Box>

        <form onSubmit={formik.handleSubmit}>
          {/* Organizer Photo Upload */}
          <Box display="flex" justifyContent="center" mb={4}>
            <Avatar
              sx={{
                width: 120,
                height: 120,
                background: `linear-gradient(135deg, ${theme.palette.primary.light}, ${theme.palette.primary.main})`,
                color: "#fff",
              }}
            >
              <AccountCircle sx={{ fontSize: 80 }} />
            </Avatar>
          </Box>

          {/* Organizer Details */}
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              color: theme.palette.primary.dark,
              borderBottom: `2px solid ${theme.palette.primary.light}`,
              pb: 1,
              mb: 3,
            }}
          >
            <AccountCircle sx={{ mr: 1, verticalAlign: "middle" }} />
            Organizer Basic Details
          </Typography>
          <Grid container spacing={3}>
            {renderTextField("Name", "Organizer Name *", AccountCircle)}
            {renderTextField("MobileNo", "Mobile No *", Phone)}

            {renderSelectField("SendMessageType", "Send Message Type *", Send, [
              { value: "EMAIL", label: "Email" },
              { value: "SMS", label: "SMS" },
              { value: "BOTH", label: "Both" },
            ])}
          </Grid>

          <Divider
            sx={{
              my: 4,
              borderColor: theme.palette.primary.light,
              borderWidth: 1,
            }}
          />

          {/* Company Details */}
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              color: theme.palette.primary.dark,
              borderBottom: `2px solid ${theme.palette.primary.light}`,
              pb: 1,
              mb: 3,
            }}
          >
            <Business sx={{ mr: 1, verticalAlign: "middle" }} />
            Company Details
          </Typography>
          <Grid container spacing={3}>
            {renderTextField("CompanyName", "Company Name *", Business)}
            {renderTextField("GSTNo", "GST No", CreditCard)}
            {renderTextField("PanNo", "PAN No", CreditCard)}
          </Grid>
          <Grid container mt={2} spacing={3}>
            {renderTextField(
              "OrganizerDescription",
              "Organizer Description *",
              Description,
              true
            )}
            {renderTextField("FullAddress", "Full Address", LocationOn, true)}
          </Grid>
          <Divider
            sx={{
              my: 4,
              borderColor: theme.palette.primary.light,
              borderWidth: 1,
            }}
          />

          {/* Assign Permissions */}
          {/* <Typography
            variant="h6"
            gutterBottom
            sx={{
              color: theme.palette.primary.dark,
              borderBottom: `2px solid ${theme.palette.primary.light}`,
              pb: 1,
              mb: 3,
            }}
          >
            <EventAvailable sx={{ mr: 1, verticalAlign: "middle" }} />
            Assign Permission Details
          </Typography>
          <Grid container spacing={3}>
            {renderTextField(
              "MaxEventCreate",
              "Maximum Event Create",
              EventAvailable
            )}
            {renderTextField(
              "BoxOfficeLimit",
              "Box Office Limit",
              ConfirmationNumber
            )}
            {renderTextField(
              "MaxFixTicketQty",
              "Maximum Fix Ticket Qty",
              ConfirmationNumber,
              false,
              "number"
            )}
          </Grid>

          <Divider
            sx={{
              my: 4,
              borderColor: theme.palette.primary.light,
              borderWidth: 1,
            }}
          /> */}

          {/* Social Media */}
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              color: theme.palette.primary.dark,
              borderBottom: `2px solid ${theme.palette.primary.light}`,
              pb: 1,
              mb: 3,
            }}
          >
            <Public sx={{ mr: 1, verticalAlign: "middle" }} />
            Social Media Profiles
          </Typography>
          <Grid container spacing={3}>
            {renderTextField("LinkdinLink", "LinkedIn", LinkedIn)}
            {renderTextField("TwitterLink", "Twitter", Twitter)}
            {renderTextField("FaceBookLink", "Facebook", Facebook)}
            {renderTextField("GitHubLink", "GitHub", GitHub)}
            {renderTextField("InstagramLink", "Instagram", Instagram)}
          </Grid>

          <Box mt={6} display="flex" justifyContent="center" gap={3}>
            <Button
              variant="contained"
              type="submit"
              size="large"
              startIcon={<Send />}
              sx={{
                px: 4,
                borderRadius: "8px",

                fontWeight: 600,
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                "&:hover": {
                  backgroundColor: theme.palette.primary.dark,
                },
              }}
              disabled={isLoading}
            >
              {isLoading ? "Submitting..." : "Submit Registration"}
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              onClick={formik.handleReset}
              sx={{
                px: 4,
                borderRadius: "8px",
                borderColor: theme.palette.primary.main,
                color: theme.palette.primary.main,
                fontWeight: 600,
                "&:hover": {
                  borderColor: theme.palette.primary.dark,
                  color: theme.palette.primary.dark,
                },
              }}
            >
              Reset Form
            </Button>
          </Box>
        </form>
        <Snackbar
          open={open}
          autoHideDuration={6000}
          onClose={() => setOpen(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            onClose={() => setOpen(false)}
            severity="success"
            sx={{ width: "100%" }}
          >
            🎉 Form submitted! Our sales team will contact you shortly.
          </Alert>
        </Snackbar>

        <Snackbar
          open={error}
          autoHideDuration={6000}
          onClose={() => setError(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            onClose={() => setError(false)}
            severity="error"
            sx={{ width: "100%" }}
          >
            ❌ Submission failed. Please try again or contact support.
          </Alert>
        </Snackbar>
      </Paper>
    </Box>
  );
}
