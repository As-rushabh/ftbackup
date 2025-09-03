import React from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Container,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { images } from "../../image";

export default function RfImg() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box
      sx={{
        backgroundImage: `url(${images.rfidbg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        py: 6,
        mt: 3,
      }}
    >
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box textAlign="center" mb={{ xs: 1, sm: 1, md: 5 }}>
          <img src={images.rfidpass} alt="Logo" style={{ width: 60 }} />
          <Typography variant="h6" fontWeight="bold" mt={2}>
            RFID PASS System
          </Typography>
          <Typography variant="body1" color="text.secondary" mb={2}>
            User Manual of online Pass issuance system
          </Typography>
          {/* <Button
            variant="contained"
            sx={{
              backgroundColor: "#AE40FF",
              "&:hover": { backgroundColor: "#932EDB" },
            }}
            href="https://wa.me/919898953581"
          >
            Chat with Us
          </Button> */}
        </Box>

        {/* RFID Image + Explanation */}
        <Grid
          container
          spacing={4}
          alignItems="center"
          justifyContent="center"
          mb={{ xs: 2, sm: 3, md: 5 }}
        >
          <Grid size={{ xs: 12, md: 6 }} sx={{ textAlign: "center" }}>
            <img
              src={images.rfidmachine}
              alt="RFID Scan"
              style={{ width: "100%", maxWidth: 500, textAlign: "center" }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }} style={{ textAlign: "center" }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              What is the purpose of an RFID system, and How does it work?
            </Typography>
            <Typography variant="body1" color="text.secondary">
              We offer a comprehensive, user-friendly online pass distribution
              solution that makes it easy to distribute, manage, and check
              printed or digital passes with RFID security built in. Your event
              will be smarter, faster, and more secure with Fastticket RFID
              technology, providing organisers total control and guests with a
              flawless experience. Our cutting-edge ticketing system is made to
              streamline event setup and increase visibility. Fastticket
              provides the resources you need to be successful, from building
              personalised event pages to monitoring purchases in real time.
            </Typography>
          </Grid>
        </Grid>

        {/* Icons Section */}
        <Grid
          container
          spacing={4}
          justifyContent="space-evenly"
          alignItems="center"
          flexWrap="wrap"
        >
          <Grid
            size={{ xs: 12, sm: 2 }}
            sx={{
              width: isMobile ? "100%" : "auto",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <img
              src={images.rfidone}
              alt="Step 1"
              style={{ width: "150px", height: "150px" }}
            />
          </Grid>

          <Grid
            size={{ xs: 12, sm: 2 }}
            sx={{
              width: isMobile ? "100%" : "auto",
              display: "flex",
              justifyContent: "center",
              transform: isMobile ? "rotate(90deg)" : "none",
            }}
          >
            <img
              src={images.rfidarrow}
              alt="Arrow 1"
              style={{ width: "40px", height: "20px" }}
            />
          </Grid>

          <Grid
            size={{ xs: 12, sm: 2 }}
            sx={{
              width: isMobile ? "100%" : "auto",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <img
              src={images.rfidtwo}
              alt="Step 2"
              style={{ width: "150px", height: "150px" }}
            />
          </Grid>

          <Grid
            size={{ xs: 12, sm: 2 }}
            sx={{
              width: isMobile ? "100%" : "auto",
              display: "flex",
              justifyContent: "center",
              transform: isMobile ? "rotate(90deg)" : "none",
            }}
          >
            <img
              src={images.rfidarrow}
              alt="Arrow 2"
              style={{ width: "40px", height: "20px" }}
            />
          </Grid>

          <Grid
            size={{ xs: 12, sm: 2 }}
            sx={{
              width: isMobile ? "100%" : "auto",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <img
              src={images.rfidthree}
              alt="Step 3"
              style={{ width: "150px", height: "150px" }}
            />
          </Grid>
        </Grid>
        <Box textAlign="center" mt={{ xs: 1, sm: 1, md: 5 }}>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#AE40FF",
              "&:hover": { backgroundColor: "#932EDB" },
            }}
            href="https://wa.me/919898953581"
          >
            Chat with Us
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
