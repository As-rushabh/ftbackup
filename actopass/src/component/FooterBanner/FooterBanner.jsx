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

const FooterBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        backgroundImage: `url(${images.backwave})`,
        backgroundColor: "rgb(230, 230, 230)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        // fontFamily: "DM Sans, sans-serif",
        px: { xs: 0, sm: 0, md: 8 },
        py: { xs: 4, sm: 6, md: 8 },
      }}
    >
      <Container>
        <Grid
          container
          spacing={{ xs: 4, md: 0 }}
          alignItems="flex-start"
          justifyContent="space-between"
          direction={{ xs: "column", md: "row" }}
        >
          {/* Left Side - Logo and Text */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack
              direction="row"
              alignItems="flex-start"
              spacing={2}
              sx={{ textAlign: { xs: "left", md: "left" } }}
            >
              <Box>
                <img
                  src={images.logo}
                  alt="FastTicket Logo"
                  style={{
                    maxWidth: isMobile ? "180px" : "200px",
                    height: "auto",
                  }}
                />
                <Typography
                  variant="body2"
                  // fontSize="16px"
                  color="#848484"
                  fontWeight="600"
                  sx={{
                    mt: 1,
                    maxWidth: { xs: "100%", sm: "100%", md: "220px" },
                  }}
                >
                  Entertainment discovery and monetisation platform.
                </Typography>
              </Box>
            </Stack>
          </Grid>

          {/* Center - Chat */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack
              direction="column"
              spacing={2}
              alignItems="flex-start"
              textAlign="left"
              sx={{ maxWidth: { xs: "100%", sm: "100%", md: "220px" } }}
            >
              <Typography
                variant="body1"
                // fontSize="16px"
                color="#848484"
                fontWeight="bold"
              >
                Have Questions? Reach Out to Us Anytime
              </Typography>
              <a
                href="https://wa.me/919898953581" // Replace with your number in international format, without +
                target="_blank"
              >
                <Stack direction="row" alignItems="center" spacing={1}>
                  <BsWhatsapp size={30} color="#25D366" />
                  <img
                    style={{ cursor: "pointer" }}
                    src={images.chatonline}
                    alt="chatonline"
                  />
                </Stack>
              </a>
            </Stack>
          </Grid>

          {/* Right Side - Hotline */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box textAlign="left" sx={{ maxWidth: 250 }}>
              <Typography
                variant="body1"
                // fontSize="16px"
                color="#848484"
                fontWeight="bold"
              >
                Ticket hotline
              </Typography>
              <Typography
                variant="body2"
                // fontSize="16px"
                color="#848484"
                fontWeight="600"
              >
                We’re Here to Help, Call Us Now
              </Typography>
              <Typography
                variant="body2"
                // fontSize="16px"
                color="#848484"
                fontWeight="600"
              >
                +91 98989 53581
              </Typography>
              <Typography
                variant="body2"
                // fontSize="16px"
                color="#848484"
                fontWeight="600"
              >
                Mon To Fri: 10:00AM – 6:00PM
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default FooterBanner;
