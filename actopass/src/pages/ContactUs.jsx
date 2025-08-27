import React from "react";
import {
  Grid,
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Container,
  useTheme,
} from "@mui/material";
import { useSnackbar } from "notistack";
import { Email, Phone, LocationOn, AccessTime } from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import MapEmbed from "../component/Maps/SimpleMap";
import { useContactUsMutation } from "../Redux/Apislice/ContactUs";
import { Link } from "react-router-dom";

export default function ContactUs() {
  const theme = useTheme();
  const [sendContactForm, { isLoading }] = useContactUsMutation();
  const { enqueueSnackbar } = useSnackbar();
  const formik = useFormik({
    initialValues: {
      Name: "",
      MobileNo: "",
      EmailId: "",
      Comment: "",
    },
    validationSchema: Yup.object({
      Name: Yup.string().required("Name is required"),
      MobileNo: Yup.string()
        .matches(/^\d{10}$/, "Enter valid 10-digit mobile number")
        .required("Mobile number is required"),
      EmailId: Yup.string()
        .email("Invalid email")
        .required("Email is required"),
      Comment: Yup.string().required("Comment is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      const sanitized = {
        Name: values.Name.trim(),
        MobileNo: values.MobileNo.trim(),
        EmailId: values.EmailId.trim(),
        Comment: values.Comment.trim(),
      };

      try {
        const response = await sendContactForm(sanitized).unwrap();
        enqueueSnackbar("Contact form submitted successfully!", {
          variant: "success",
        });
        resetForm();
      } catch (err) {
        enqueueSnackbar(
          `Error submitting contact form: ${err.data?.message || err.message}`,
          { variant: "error" }
        );
      }
    },
  });
  return (
    <>
      <Container maxWidth="lg">
        <Box sx={{ pt: { xs: 0, md: 0 }, pb: { xs: 3, md: 5 } }}>
          <Grid container spacing={4}>
            {/* Left Side: Form */}
            <Grid
              size={{ xs: 12, md: 12 }}
              sx={{ pt: 2, borderTop: "1px solid #e7e7e7ff" }}
            >
              <Typography
                variant="h5"
                gutterBottom
                textAlign="left"
                fontWeight="bold"
                mb={1}
                sx={{ textDecoration: "underline" }}
              >
                Contact Us:
              </Typography>
              <Typography variant="body1">
                Our team efforts make us flourish. Use the form below to send us
                a message or contact us by mail at:
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                component="form"
                onSubmit={formik.handleSubmit}
                noValidate
                autoComplete="off"
                sx={{ mt: 0 }}
              >
                <TextField
                  fullWidth
                  label="Name"
                  name="Name"
                  value={formik.values.Name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.Name && Boolean(formik.errors.Name)}
                  helperText={formik.touched.Name && formik.errors.Name}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Phone Number"
                  name="MobileNo"
                  value={formik.values.MobileNo}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.MobileNo && Boolean(formik.errors.MobileNo)
                  }
                  helperText={formik.touched.MobileNo && formik.errors.MobileNo}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Email"
                  name="EmailId"
                  value={formik.values.EmailId}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.EmailId && Boolean(formik.errors.EmailId)
                  }
                  helperText={formik.touched.EmailId && formik.errors.EmailId}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Comment"
                  name="Comment"
                  multiline
                  rows={4}
                  value={formik.values.Comment}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.Comment && Boolean(formik.errors.Comment)
                  }
                  helperText={formik.touched.Comment && formik.errors.Comment}
                  sx={{ mb: 2 }}
                />

                <Button
                  variant="contained"
                  type="submit"
                  disabled={isLoading}
                  sx={{
                    borderRadius: 2,
                    py: 1.4,
                    fontWeight: 600,
                    fontSize: "15px",
                    textTransform: "none",
                    backgroundColor: theme.palette.primary.main,
                    color: theme.palette.primary.contrastText,
                    "&:hover": {
                      backgroundColor: theme.palette.primary.dark,
                    },
                  }}
                  fullWidth
                >
                  {isLoading ? "Submitting..." : "Submit Contact"}
                </Button>
              </Box>
            </Grid>

            {/* Right Side: Info */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ color: "#2e2e2e", mb: 1 }}
              >
                We are ready to lead you into the future of the digital world.
              </Typography>

              <Typography sx={{ mb: 3, color: "text.secondary" }}>
                Let’s work together to create game-changing experiences that
                will take your brand to the next level.
              </Typography>

              {/* Phone */}
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Phone sx={{ mr: 1, color: theme.palette.primary.main }} />
                <Typography
                  variant="body1"
                  color="text.darker"
                  // fontWeight="600"
                  component="a"
                  href="tel:+919898953581"
                  sx={{
                    textDecoration: "none",
                    color: "inherit",
                    "&:hover": {
                      color: "text.darker", // Optional hover color
                    },
                  }}
                >
                  {/* <Link
                    href="tel:+919898953581"
                    style={{
                      color: "black",
                      textDecoration: "none",
                      cursor: "pointer",
                    }}
                  > */}
                  +91 98989 53581
                  {/* </Link> */}
                </Typography>
              </Box>

              {/* Email */}
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Email sx={{ mr: 1, color: theme.palette.primary.main }} />
                <Typography
                  variant="body1"
                  color="text.darker"
                  // fontWeight="600"
                  component="a"
                  href="mailto:info@fastticket.live"
                  sx={{
                    textDecoration: "none",
                    color: "inherit",
                    "&:hover": {
                      color: "text.darker", // Optional hover color
                    },
                  }}
                >
                  {/* <Link
                    href="mailto:info@fastticket.live"
                    style={{
                      color: "black",
                      textDecoration: "none",
                      cursor: "pointer",
                    }}
                  > */}
                  info@fastticket.live
                  {/* </Link> */}
                </Typography>
              </Box>

              {/* Address */}
              <Box sx={{ display: "flex", alignItems: "start", mb: 2 }}>
                <LocationOn
                  sx={{ mr: 1, mt: 0.5, color: theme.palette.primary.main }}
                />
                <Typography variant="body1" color="text.primary">
                  Lift No.2, Office No. T8-11, Nilkanth Business Hub, Opp.
                  D-mart, Causeway Road, Singanpur, Katargam, Surat, Gujarat,
                  India 395004.
                </Typography>
              </Box>

              {/* Hours */}
              <Box sx={{ display: "flex", alignItems: "flex-start", mb: 2 }}>
                <AccessTime
                  sx={{ mr: 1, mt: 0.5, color: theme.palette.primary.main }}
                />
                <Box>
                  <Typography
                    variant="body1"
                    // fontWeight={600}
                    color="text.primary"
                    sx={{ mb: 0.5 }}
                  >
                    Opening Hours:
                  </Typography>
                  <Typography variant="body1" color="text.primary">
                    Mon to Fri: 10:00 AM – 06:00 PM
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
      <MapEmbed />
    </>
  );
}
