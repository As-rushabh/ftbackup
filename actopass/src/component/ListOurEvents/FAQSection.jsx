import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

const faqData = [
  {
    question: "How can I customize my event page on FastTicket?",
    answer:
      "FastTicket allows you to personalize your event page with custom branding, logos, and event details. You can also add ticketing options and promotional offers, making it easy to tailor your event’s look and feel.",
  },
  {
    question: "Can I track ticket sales in real-time?",
    answer:
      "Yes, FastTicket offers real-time reporting tools to track ticket sales, monitor revenue, and analyze customer data. This helps you make informed decisions and optimize your event strategy.",
  },
  {
    question: "What payment options are available for ticket buyers?",
    answer:
      "FastTicket supports multiple secure payment methods, including credit/debit cards, wallets, and net banking, ensuring a seamless and hassle-free checkout experience for your attendees.",
  },
  {
    question: "How can I offer discounts or promotional codes for my event?",
    answer:
      "FastTicket enables you to create and manage promotional codes and discounts easily. You can set up special offers for early-bird tickets, group bookings, or VIP passes, helping boost ticket sales and attract more attendees.",
  },
  {
    question: "Is there a way to manage event registration and check-in?",
    answer:
      "Yes, FastTicket provides integrated registration and check-in features. You can set up a streamlined check-in process using mobile QR codes, ensuring a smooth entry for attendees on the event day.",
  },
  {
    question: "Can I integrate FastTicket with my social media channels?",
    answer:
      "Yes, FastTicket allows you to integrate your event page with social media platforms like Facebook, Instagram, and Twitter, making it easy to promote your event and reach a broader audience.",
  },
  {
    question: "How can I manage event staff and roles?",
    answer:
      "FastTicket provides role-based access for your event team. You can assign specific roles such as admin, organizer, or support staff, ensuring smooth coordination and efficient event management.",
  },
];
const FAQSection = () => {
  const [expanded, setExpanded] = useState(null);

  const handleChange = (index) => {
    setExpanded(expanded === index ? null : index);
  };
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        maxWidth: "900px",
        mx: "auto",
        py: { xs: 0, md: 6 },
        px: 2,
      }}
    >
      <Typography
        variant={isXs ? "h5" : "h4"}
        fontWeight="bold"
        textAlign="center"
        mb={4}
      >
        Frequently Asked Questions
      </Typography>

      {faqData.map((item, index) => (
        <Accordion
          key={index}
          expanded={expanded === index}
          onChange={() => handleChange(index)}
          sx={{
            mb: 2,
            borderRadius: 2,
            boxShadow: "0px 0px 4px 0px rgba(0, 0, 0, 0.2)",
            "&::before": { display: "none" },
          }}
        >
          <AccordionSummary
            expandIcon={
              <Box sx={{ display: "flex", alignItems: "center" }}>
                {expanded === index ? (
                  <RemoveIcon sx={{ color: "#fff" }} />
                ) : (
                  <AddIcon sx={{ color: "#000" }} />
                )}
              </Box>
            }
            sx={{
              bgcolor: expanded === index ? "#8466f1" : "#fafafa",
              px: 3,
              py: 0,
              borderRadius: "8px",
            }}
          >
            <Typography
              variant="subtitle1"
              fontWeight={600}
              sx={{ color: expanded === index ? "#ffffff" : "#000000" }}
            >
              {item.question}
            </Typography>
          </AccordionSummary>

          <AccordionDetails
            sx={{
              px: 2,
              pb: 2,
              borderLeft: "2px solid #8466f1",
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {item.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default FAQSection;
