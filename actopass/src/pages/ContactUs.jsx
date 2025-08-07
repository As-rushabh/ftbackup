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
import { Email, Phone, LocationOn, AccessTime } from "@mui/icons-material";

import MapEmbed from "../component/Maps/SimpleMap";

export default function ContactUs() {
   const theme = useTheme();
  return (
    <>
      <Container maxWidth="lg">
        <Box sx={{ py: 5 }}>
          <Grid container spacing={4}>
            {/* Left Side: Form */}
            <Grid size={{ xs: 12, md: 12 }}>
              <Typography variant="h5" gutterBottom>
                CONTACT US
              </Typography>
              <Typography variant="body1" gutterBottom>
                Our team efforts make us flourish. Use the form below to send us
                a message or contact us by mail at:
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                component="form"
                sx={{ mt: 0 }}
                noValidate
                autoComplete="off"
              >
                <TextField
                  fullWidth
                  label="Name"
                  variant="outlined"
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Phone Number"
                  variant="outlined"
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  required
                  label="Email"
                  variant="outlined"
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  required
                  label="Comment"
                  multiline
                  rows={4}
                  variant="outlined"
                  sx={{ mb: 2 }}
                />
                <Button
                  variant="contained"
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
                  Submit Contact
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
                  fontWeight={500}
                  color="text.primary"
                >
                  +91 98989 53581
                </Typography>
              </Box>

              {/* Email */}
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Email sx={{ mr: 1, color: theme.palette.primary.main }} />
                <Typography
                  variant="body1"
                  fontWeight={500}
                  color="text.primary"
                >
                  info@fastticket.live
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
                    variant="subtitle2"
                    fontWeight={600}
                    color="text.primary"
                    sx={{ mb: 0.5 }}
                  >
                    Opening Hours:
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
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
