import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Divider,
  Grid,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const faqData = [
  { question: "How can I customize my event page on Actopass?", answer: "Actopass allows you to personalize your event page with custom branding, logos, and event details." },
  { question: "Can I track ticket sales in real-time?", answer: "Yes, Actopass offers real-time reporting tools to track ticket sales and revenue." },
  { question: "What payment options are available for ticket buyers?", answer: "Actopass supports multiple secure payment methods like cards, wallets, and net banking." },
  { question: "How can I offer discounts or promotional codes for my event?", answer: "You can easily create and manage promotional codes and discounts with Actopass." },
  { question: "Is there a way to manage event registration and check-in?", answer: "Yes, Actopass provides integrated registration and check-in features using mobile QR codes." },
  { question: "Can I integrate Actopass with my social media channels?", answer: "Yes, Actopass allows you to integrate event pages with Facebook, Instagram, and Twitter." },
  { question: "How can I manage event staff and roles?", answer: "You can assign role-based access like admin, organizer, or support staff for event management." },
  { question: "How does Actopass ensure data security?", answer: "Actopass uses encryption and secure servers to protect your event data and transactions." },
];

const RFIDFaq = () => {
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  // Split data evenly
  const midIndex = Math.ceil(faqData.length / 2);
  const firstColumn = faqData.slice(0, midIndex);
  const secondColumn = faqData.slice(midIndex);

  return (
    <Box sx={{ maxWidth: "1200px", mx: "auto", py: 8, px: 2 }}>
      <Typography variant="h5" fontWeight="bold" mb={1} textAlign="center">
        FAQs
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        mb={5}
        textAlign="center"
      >
        Lorem Ipsum has been the industry’s standard dummy text ever since.
      </Typography>

      <Grid container spacing={4} alignItems="flex-start">
        {/* First column */}
        <Grid item xs={12} md={6}>
          {firstColumn.map((item, index) => (
            <Accordion
              key={index}
              expanded={expanded === `panel${index}`}
              onChange={handleChange(`panel${index}`)}
              sx={{
                backgroundColor: "#f7f7f7",
                boxShadow: "none",
                mb: 2,
                borderRadius: 1,
                "&:before": { display: "none" },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ fontSize: 18, color: "black" }} />}
                sx={{
                  minHeight: "40px",
                  px: 2,
                  "& .MuiAccordionSummary-content": {
                    margin: 0,
                  },
                }}
              >
                <Typography variant="subtitle2" fontWeight={600} color="black">
                  {item.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 2, pb: 2 }}>
                <Typography variant="body2" color="black">
                  {item.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Grid>

        {/* Vertical Divider */}
        <Divider
          orientation="vertical"
          flexItem
          sx={{
            borderColor: "#e0e0e0",
            display: { xs: "none", md: "block" },
          }}
        />

        {/* Second column */}
        <Grid item xs={12} md={5.5}>
          {secondColumn.map((item, index) => (
            <Accordion
              key={index + midIndex}
              expanded={expanded === `panel${index + midIndex}`}
              onChange={handleChange(`panel${index + midIndex}`)}
              sx={{
                backgroundColor: "#f7f7f7",
                boxShadow: "none",
                mb: 2,
                borderRadius: 1,
                "&:before": { display: "none" },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ fontSize: 18, color: "black" }} />}
                sx={{
                  minHeight: "40px",
                  px: 2,
                  "& .MuiAccordionSummary-content": {
                    margin: 0,
                  },
                }}
              >
                <Typography variant="subtitle2" fontWeight={600} color="black">
                  {item.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 2, pb: 2 }}>
                <Typography variant="body2" color="black">
                  {item.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Grid>
      </Grid>
    </Box>
  );
};

export default RFIDFaq;
