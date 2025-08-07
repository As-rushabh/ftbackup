import React from "react";
import {
  Box,
  Typography,
  Stack,
  Container,
  useTheme,
  useMediaQuery,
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
        fontFamily: "DM Sans, sans-serif",
        px: { xs: 3, sm: 6, md: 8 },
        py: { xs: 4, sm: 6, md: 8 },
      }}
    >
      <Container>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "center" },
            gap: { xs: 4, md: 0 },
          }}
        >
          {/* Left Side - Logo and Text */}
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box>
              <img
                src={images.logo}
                alt="FastTicket Logo"
                style={{ maxWidth: isMobile ? "150px" : "200px", height: "auto" }}
              />
              <Typography fontSize="16px" color="#848484" fontWeight="bold">
                Entertainment discovery and
                <br />
                monetisation platform
              </Typography>
            </Box>
          </Stack>

          {/* Center - Chat */}
          <Stack
            direction="column"
            spacing={2}
            alignItems={isMobile ? "flex-start" : "center"}
            textAlign={isMobile ? "left" : "center"}
          >
            <Typography fontSize="16px" color="#848484" fontWeight="bold">
              Have Questions?
              <br />
              Reach Out to Us Anytime
            </Typography>

            <Stack direction="row" alignItems="center" spacing={1}>
              <BsWhatsapp size={30} color="#25D366" />
              <img
                style={{ cursor: "pointer" }}
                src={images.chatonline}
                alt="chatonline"
              />
            </Stack>
          </Stack>

          {/* Right Side - Hotline */}
          <Box textAlign={isMobile ? "left" : "right"}>
            <Typography fontSize="16px" color="#848484" fontWeight="bold">
              Ticket hotline
            </Typography>
            <Typography fontSize="16px" color="#848484" fontWeight="bold">
              We’re Here to Help, Call Us Now
              <br />
              +91 98989 53581
              <br />
              Mon To Fri: 10:00AM – 6:00PM
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default FooterBanner;
