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
        p: { xs: 2, sm: 3 },
        mt: { xs: 0, sm: 3 },
        // mb: { xs: 3, sm: 3 },
        boxShadow: "none",
        border: "1px solid  #ddd",
      }}
    >
      <Typography
        variant="h6"
        fontWeight="bold"
        sx={{ fontSize: { xs: "20px", md: "28px" },textAlign: "center" }}
        gutterBottom
      >
        FastTicket Your Reliable Ticket Partner
      </Typography>

      <Grid container spacing={2}>
        {features.map((feature, idx) => (
          <Grid size={{ xs: 12, sm: 6 }} key={idx}>
            <Box
              display="flex"
              gap={1.5}
              justifyContent={"space-between"}
              flexDirection={"column"}
            >
              <Box
                mt={0.5}
                textAlign={"center"}
                minWidth="32px"
                className="asSvgIcons"
              >
                {feature.icon}
              </Box>
              <Box>
                <Typography
                  fontWeight="bold"
                  textAlign={"center"}
                  fontSize="0.95rem"
                  gutterBottom
                >
                  {feature.title}
                </Typography>
                <Typography
                  variant="body2"
                  textAlign={"center"}
                  color="text.secondary"
                >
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
