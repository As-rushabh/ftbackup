import React from "react";
import { Box, Typography, Container, Button } from "@mui/material";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import { images } from "../image";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";

export default function OffersBanner() {
  return (
    <Box
      sx={{
        width: "100%",
        background: "linear-gradient(90deg, #8466f1, #ef5350)",
        color: "#fff",
        py: { xs: 6, md: 8 },
        my: 3,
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
          {/* Left Text Content */}
          <Box>
            <Typography
              variant="h4"
              fontWeight={700}
              sx={{ mb: 1, textTransform: "uppercase", letterSpacing: 1 }}
            >
              Discover the Best Offers
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              Get exclusive discounts on event tickets, credit cards, wallets &
              more!
            </Typography>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                backgroundColor: "#fff",
                color: "primary.main",
                borderRadius: 20,
                px: 2,
                py: 0.5,
                mt: 3,
                width: "fit-content",
                fontSize: 14,
                fontWeight: 600,
                boxShadow: 1,
              }}
            >
              <LocalOfferIcon sx={{ fontSize: 18, mr: 1 }} />
              View All Active Offers
            </Box>
          </Box>

          {/* Right Icon as Illustration */}
          <Box
            sx={{
              width: 120,
              height: 120,
              backgroundColor: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: 3,
            }}
          >
            <ConfirmationNumberIcon sx={{ fontSize: 60, color: "#fff" }} />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
