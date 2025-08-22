import React from "react";
import { Box, Typography, Container, Button, Stack } from "@mui/material";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { useNavigate } from "react-router-dom";
import { images } from "../image";
import { theme } from "../../utils/Fonts";
export default function OffersBannerV2() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: "100%",
        backgroundImage: {
          xs: `url(${images.offerpgimgmob})`,
          sm: `url(${images.offerpgimgmob})`,
          md: `url(${images.offerpgimgdesk})`,
        },
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
        height: {
          xs: "450px",
          sm: "750px",
          md: "400px",
        },
        borderRadius: 0.5,
        mb: 4,
        py: { xs: 0, md: 19 },
        borderBottom: "1px solid #f2f2f2",
        position: "relative",
        overflow: "hidden",

        // Pseudo-element for opacity overlay
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.6)", // <-- Adjust opacity here
          zIndex: 1,
        },
        "& > *": {
          position: "relative",
          zIndex: 2, // keep children above overlay
        },
      }}
    >
      <Container maxWidth="lg">
        <Box
          display="flex"
          alignItems="center"
          flexDirection={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          gap={4}
        >
          {/* Left Content */}
          <Box flex={1} sx={{ mt: { xs: 16, md: 0 } }}>
            <Typography
              variant="h4"
              fontWeight={700}
              sx={{
                display: { xs: "block", md: "block" },
                mb: 1,
                textTransform: "uppercase",
                textAlign: "center",
                color: "#ffffffff",
                letterSpacing: 1,
                fontSize: { xs: "1.75rem", md: "2.25rem" },
              }}
            >
              Grab Exclusive Ticket Offers
            </Typography>
            <Typography
              variant="body1"
              sx={{
                display: { xs: "block", md: "block" },
                opacity: 0.95,
                maxWidth: { xs: "90%", md: "60%" },
                margin: "0 auto",
                textAlign: "center",
                color: "#ffffffff",
                fontSize: "1rem",
              }}
            >
              Save big on your favorite events, concerts, festivals, and more!
              Enjoy limited-time deals on passes, credit cards, and wallets.
            </Typography>

            {/* <Button
              variant="contained"
              size="large"
              sx={{
                mt: 3,
                backgroundColor: "#fff",
                color: "#e91e63",
                fontWeight: 700,
                borderRadius: "30px",
                textTransform: "capitalize",
                px: 4,
                py: 1.2,
                boxShadow: 3,
                "&:hover": {
                  backgroundColor: "#fce4ec",
                },
              }}
              startIcon={<LocalOfferIcon />}
              onClick={() => navigate("/offers")}
            >
              View Active Offers
            </Button> */}
          </Box>

          {/* Right Event Illustration */}
          {/* <Box
            flexShrink={0}
            sx={{
              width: 180,
              height: 180,
              backgroundColor: "#fff",
              padding: "20px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              boxShadow: 6,
              animation: "floatUpDown 3s ease-in-out infinite", // Add this line
              transition: "transform 0.3s ease",
            }}
          >
            <img
              src={images.ticket3d || images.logo}
              alt="Offers"
              style={{
                width: "100%",
                height: "auto",
                objectFit: "cover",
              }}
            />
          </Box> */}
        </Box>
      </Container>
    </Box>
  );
}
