import React from "react";
import { Box, Typography, Stack, useMediaQuery, useTheme } from "@mui/material";
import {
  MdSecurity,
  MdInfo,
  MdConfirmationNumber,
  MdHeadsetMic,
} from "react-icons/md";

const TicketFeatureSection = () => {
  const features = [
    {
      icon: <MdSecurity size={40} color="#8e2fd1" />,
      title: "Secure Checkout",
      subtitle: "Fast & Secured Payment",
    },
    {
      icon: <MdInfo size={40} color="#8e2fd1" />,
      title: "Instant Confirmation",
      subtitle: "Refund guarantee options",
    },
    {
      icon: <MdConfirmationNumber size={40} color="#8e2fd1" />,
      title: "Official Ticket Seller",
      subtitle: "Used by Over 6M+ People",
    },
    {
      icon: <MdHeadsetMic size={40} color="#8e2fd1" />,
      title: "24/7 Customer Service",
      subtitle: "Reliable after-sales support",
    },
  ];

    const theme = useTheme();
    const isXs = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ mt: { xs: 4, md: 8 }, mb: { xs: 4, md: 8 } }}>
      <Typography
        variant={isXs ? "h6" : "h5"}
        fontWeight="bold"
        textAlign="center"
        mb={{xs: 2, md: 4 }}
        sx={{
          // fontSize: { xs: "24px", md: "32px" },
        }}
      >
        FastTicket – Your Reliable Ticket Partner
      </Typography>

      <Stack
        direction="row"
        flexWrap="wrap"
        justifyContent="space-evenly"
        alignItems="stretch"
        spacing={0}
      >
        {features.map((feature, index) => (
          <Box
            key={index}
            sx={{
              width: { xs: "48%", sm: "48%", md: "24%" },
              backgroundColor: "#f5f5f5",
              p: 3,
              mb: { xs: 1, md: 0 },
              borderRadius: 2,
              textAlign: "center",
              display: "flex",
              gap: 1,
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "160px",
            }}
          >
            {feature.icon}
            <Typography variant="body1" fontWeight="bold" mt={2}>
              {feature.title}
            </Typography>
            <Typography
              variant="body2"
              color="textSecondary"
              sx={
                {
                  // mt: 0.5,
                }
              }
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
