import React from "react";
import { Box, Typography, Grid, Paper } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import InfoIcon from "@mui/icons-material/InfoOutlined";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMicOutlined";

const features = [
  {
    icon: <CheckCircleIcon color="secondary" fontSize="large" />,
    title: "Secure Checkout",
    description: "Fast & Secured Payment",
  },
  {
    icon: <InfoIcon color="secondary" fontSize="large" />,
    title: "Instant confirmation",
    description: "Refund guarantee options",
  },
  {
    icon: <ConfirmationNumberIcon color="secondary" fontSize="large" />,
    title: "Official Ticket Seller",
    description: "Used by 6m+ people",
  },
  {
    icon: <HeadsetMicIcon color="secondary" fontSize="large" />,
    title: "24/7 Customer Service",
    description: "Reliable after sales support",
  },
];

const TicketFeatureCard = () => {
  return (
    <Paper
      elevation={1}
      sx={{
        borderRadius: "16px",
        p: 2,
        maxWidth: 600,
        mx: "auto",
      }}
    >
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Actopass Your Reliable Ticket Partner
      </Typography>

      <Grid container spacing={1}>
        {features.map((feature, idx) => (
          <Grid item size={{ xs: 12, md: 6 }} key={idx}>
            <Box
              display="flex"
              gap={1}
              alignItems="flex-start"
              flexDirection="column"
            >
              <Box mt={0.5}>{feature.icon}</Box>
              <Box>
                <Typography fontWeight="bold">{feature.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
};

export default TicketFeatureCard;
