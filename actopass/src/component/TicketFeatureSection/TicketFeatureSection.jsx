import React from "react";
import { Box, Typography, Stack } from "@mui/material";
import {
  MdSecurity,
  MdInfo,
  MdConfirmationNumber,
  MdHeadsetMic,
} from "react-icons/md";
import { color } from "framer-motion";

const TicketFeatureSection = () => {
  const features = [
    {
      icon: <MdSecurity size={40} color="#8e2fd1" />,
      title: "Secure Checkout",
      subtitle: "Fast & Secured Payment",
    },
    {
      icon: <MdInfo size={40} color="#8e2fd1" />,
      title: "Instant confirmation",
      subtitle: "Refund guarantee options",
    },
    {
      icon: <MdConfirmationNumber size={40} color="#8e2fd1" />,
      title: "Official Ticket Seller",
      subtitle: "Used by 6m+ people",
    },
    {
      icon: <MdHeadsetMic size={40} color="#8e2fd1" />,
      title: "24/7 Customer Service",
      subtitle: "Reliable after sales support",
    },
  ];

  return (
    <Box sx={{ marginTop: 6, marginBottom: 6 }}>
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={4}
        sx={{ fontFamily: "'Lexend Deca', sans-serif" }}
      >
        FastTicket Your Reliable Ticket Partner
      </Typography>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        justifyContent="space-around"
        flexWrap="wrap"
        alignItems="center"
        my="40px"
      >
        {features.map((feature, index) => (
          <Box
            key={index}
            textAlign="center"
            
            sx={{  p: 2, borderRadius: 2 }}
          >
            {feature.icon}
            <Typography
              variant="subtitle1"
              fontWeight="bold"
              mt={1}
              sx={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {feature.title}
            </Typography>
            <Typography
              variant="body2"
              color="textSecondary"
              sx={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {feature.subtitle}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default TicketFeatureSection;
