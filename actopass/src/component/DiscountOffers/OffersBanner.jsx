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
        background: "linear-gradient(90deg, #7c4dff, #e91e63)",
        color: "#fff",
        py: { xs: 6, md: 8 },
        borderRadius: 0.5,
        mt: 1,
        mb: 4,
        boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
        position: "relative",
        overflow: "hidden",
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
          <Box flex={1}>
            <Typography
              variant="h4"
              fontWeight={700}
              sx={{
                mb: 1,
                textTransform: "uppercase",
                letterSpacing: 1,
                fontSize: { xs: "1.75rem", md: "2.25rem" },
              }}
            >
              Grab Exclusive Ticket Offers
            </Typography>
            <Typography
              variant="body1"
              sx={{ opacity: 0.95, maxWidth: 500, fontSize: "1rem" }}
            >
              Save big on your favorite events, concerts, festivals, and more!
              Enjoy limited-time deals on passes, credit cards, and wallets.
            </Typography>

            <Button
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
            </Button>
          </Box>

          {/* Right Event Illustration */}
          <Box
            flexShrink={0}
            sx={{
              width: 180,
              height: 180,
              backgroundColor: "#fff",
              border: "2px dashed rgb(98, 171, 240)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              boxShadow: 6,
              animation: "floatUpDown 3s ease-in-out infinite", // Add this line
              transition: "transform 0.3s ease",
              "&:hover": {
                transform: "rotate(3deg) scale(1.05)",
              },
            }}
          >
            <img
              src={images.ticket3d || images.logo}
              alt="Offers"
              style={{
                width: "85%",
                height: "auto",
                objectFit: "contain",
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
