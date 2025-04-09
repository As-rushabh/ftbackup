import React from "react";
import { Box, Typography, Button, Stack, Container } from "@mui/material";
import { BsWhatsapp } from "react-icons/bs";
import { images } from "../image";

const FooterBanner = () => {
  return (
    <Box
      sx={{
        backgroundImage: `url(${images.backwave})`,
        backgroundColor: "rgb(230, 230, 230)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        fontFamily: "DM Sans, sans-serif",
        px: 8,
        py: 8,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <Container>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Left Side - Logo and Text */}
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box>
              <img
                src={images.logo}
                alt="Actopass Logo"
                style={{ maxwidth: "100%", height: "auto" }}
              />

              <Typography fontSize="16px" color="#848484" fontWeight="bold">
                Entertainment discovery and
                <br />
                monetisation platform
              </Typography>
            </Box>
          </Stack>

          {/* Center - Chat */}
          <Stack direction="column" spacing={3}>
            <Typography fontSize="16px" color="#848484" fontWeight="bold">
              Have Questions?
              <br />
              Reach Out to Us Anytime
            </Typography>

            <Stack direction="row" alignItems="center" spacing={1}>
              <BsWhatsapp size={30} color="#25D366" />
              {/* <Button
                variant="contained"
                sx={{
                  backgroundColor: "#f05",
                  textTransform: "none",
                  fontWeight: "bold",
                  "&:hover": {
                    backgroundColor: "#d0044e",
                  },
                }}
              >
                Chat Online
              </Button> */}
              <img
                style={{ cursor: "pointer" }}
                src={images.chatonline}
                alt="chatonline"
              />
            </Stack>
          </Stack>

          {/* Right Side - Hotline */}
          <Box textAlign="right">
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
