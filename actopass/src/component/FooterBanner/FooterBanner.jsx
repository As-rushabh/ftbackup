import React from "react";
import {
  Box,
  Typography,
  Stack,
  Container,
  useTheme,
  useMediaQuery,
  Grid,
} from "@mui/material";
import { BsWhatsapp } from "react-icons/bs";
import { images } from "../image";
import { Link } from "react-router-dom";
import LottieSlider from "../Navratri/LottieSlider";

const FooterBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        backgroundColor: "#e9e9e9",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        px: { xs: 0, sm: 0, md: 8 },
        py: { xs: 4, sm: 6, md: 8 },
      }}
    >
      <Container sx={{ py: 0 }}>
        <Grid
          container
          spacing={{ xs: 4, md: 0 }}
          alignItems="center"
          justifyContent="space-between"
          direction={{ xs: "column", md: "row" }}
          textAlign={{ xs: "center", md: "left" }}
        >
          {/* Left Side - Logo */}
          <Grid
            size={{ xs: 12, md: 4 }} 
            sx={{
              width: { xs: "100%", md: "33.33%" },
              display: "flex",
              justifyContent: { xs: "center", md: "flex-start" },
            }}
          >
            <Box>
              <img
                src={images.logo}
                alt="FastTicket Logo"
                width="100%"
                height="auto"
                style={{
                  maxWidth: isMobile ? "180px" : "200px",
                  height: "auto",
                }}
                loading="lazy"
              />
              <Typography
                variant="body2"
                color="text.darker"
                fontWeight="600"
                sx={{
                  mt: 1,
                  maxWidth: { xs: "100%", sm: "100%", md: "220px" },
                }}
              >
                Entertainment discovery and monetization platform.
              </Typography>
            </Box>
          </Grid>

          {/* Center - Chat */}
          <Grid
            size={{ xs: 12, md: 4 }}
            sx={{
              width: { xs: "100%", md: "33.33%" },
              display: "flex",
              justifyContent: { xs: "center", md: "center" },
            }}
          >
            <Stack
              direction="column"
              spacing={2}
              alignItems={{ xs: "center", md: "left" }}
            >
              <Typography variant="body2" color="text.darker" fontWeight="600">
                Have questions? Reach out to us anytime
              </Typography>
              <Stack
                component="a"
                href="https://wa.me/919898953581"
                target="_blank"
                rel="noopener noreferrer"
                direction="row"
                alignItems="center"
                spacing={1}
                justifyContent="center"
                sx={{ cursor: "pointer", textDecoration: "none" }}
              >
                <BsWhatsapp size={30} color="#25D366" />
                <img src={images.chatonline} alt="chatonline" width="100%" height="auto" loading="lazy" />
              </Stack>
            </Stack>
          </Grid>

          {/* Right Side - Hotline */}
          <Grid
            size={{ xs: 12, md: 4 }} 
            sx={{
              width: { xs: "100%", md: "33.33%" },
              display: "flex",
              justifyContent: { xs: "center", md: "flex-end" },
            }}
          >
            <Box sx={{ maxWidth: 250, width: "100%" }}>
              <Typography variant="body2" color="text.darker" fontWeight="bold">
                Ticket hotline
              </Typography>
              <Typography variant="body2" color="text.darker" fontWeight="600">
                We’re here to help, Call us now
              </Typography>
              <Typography
                variant="body2"
                color="text.darker"
                fontWeight="600"
                component="a"
                href="tel:+919898953581"
                sx={{
                  textDecoration: "none",
                  color: "text.darker",
                  "&:hover": {
                    color: "text.primary",
                  },
                }}
              >
                +91 98989 53581
              </Typography>
              <Typography variant="body2" color="text.darker" fontWeight="600">
                Mon to Fri: 10:00AM – 6:00PM
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default FooterBanner;
