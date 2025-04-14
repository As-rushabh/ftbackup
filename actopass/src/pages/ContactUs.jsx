import React from "react";
import {
  Grid,
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Container,
} from "@mui/material";
import { Email, Phone, LocationOn, AccessTime } from "@mui/icons-material";

import MapEmbed from "../component/Maps/SimpleMap";

export default function ContactUs() {
  return (
    <>
      <Container maxWidth="lg">
        <Box sx={{ pb: 5 }}>
          <Grid container spacing={4}>
            {/* Left Side: Form */}
            <Grid item size={{ xs: 12, md: 12 }}>
              <Typography variant="h5" gutterBottom>
                CONTACT US
              </Typography>
              <Typography variant="body1" gutterBottom>
                Our team efforts make us flourish. Use the form below to send us
                a message or contact us by mail at:
              </Typography>
            </Grid>

            <Grid item size={{ xs: 12, md: 6 }}>
              <Box
                component="form"
                sx={{ mt: 3 }}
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
                  sx={{ background: "#a84fff", borderRadius: 10, py: 2 }}
                  fullWidth
                >
                  Submit Contact
                </Button>
              </Box>
            </Grid>

            {/* Right Side: Info */}
            <Grid item size={{ xs: 12, md: 6 }}>
              <Typography variant="h6" fontWeight="bold">
                We are ready to lead you into the future of digital world.
              </Typography>
              <Typography sx={{ mt: 1, mb: 2 }}>
                Let’s work together to create game-changing experiences that
                will take your brand to the next level.
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <Phone sx={{ mr: 1, color: "#a84fff" }} /> +91 98989 53581
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <Email sx={{ mr: 1, color: "#a84fff" }} /> info@actopass.co.in
              </Box>
              <Box sx={{ display: "flex", alignItems: "start", mb: 2 }}>
                <LocationOn sx={{ mr: 1, mt: 0.5, color: "#a84fff" }} />
                <Typography>
                  Lift No.2, Office No. T8-11, Nilkanth Business Hub, Opp.
                  D-mart, Causeway Road, Singanpur, Katargam, Surat, Gujarat,
                  India 395004.
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <AccessTime sx={{ mr: 1, color: "#a84fff" }} />
                <Box>
                  <Typography variant="subtitle1">Opening Hours:</Typography>
                  <Typography>Mon To Fri: 10:00AM – 06:00PM</Typography>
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
