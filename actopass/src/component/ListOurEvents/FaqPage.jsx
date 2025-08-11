// NOTE: These FAQs are specifically for the FAQ page.

import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Container,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { Padding } from "@mui/icons-material";

// Split FAQs into two categories
const faqData = {
  general: [
    {
      question: "How can I contact FastTicket?",
      answer:
        "Feel free to write to us at info@fastticket.live with any queries. Include: Your registered mobile number and email ID The event in question A brief description of your query What should I do if my booking is incomplete? We sincerely apologize for any inconvenience. If your booking fails during payment, please notify us at info@fastticket.live, and we'll resolve the issue promptly.",
    },
    {
      question: "Can I exchange mytickets?",
      answer:
        "Ticket exchanges are not allowed. However, you can: Transfer the ticketsto a friend. Swap seats with someone at the venue. Note: Online ticket transfers are available only until 24 hours before the event to allow us to process data for physical pass redemption at the box office. Always review the event’s specific terms and conditions for transfer requests.",
    },
    {
      question: "Where do I collect mytickets?",
      answer:
        "On the day of the event, bring your e-ticket (received via email) and a valid ID to the venue box office to collect your physical pass. Some events may not offer a pick-up option on the event day. Check event details and communications sent to your registered mobile and email. For additional assistance, contact us at info@fastticket.live.",
    },
    {
      question: "Do I need a print out of my e-ticket?",
      answer:
        "Not necessarily—simply show your e-ticket on your phone via the FastTicket profile. Note: Certain events may require physical tickets. Check the event’s terms and conditions for specifics.",
    },
    {
      question: "What is a digital ticket?",
      answer:
        "A digital ticket provides entry to select large-capacity venues without a physical ticket. Present your digital ticket and valid photo ID at the venue. This reduces box office wait times. Digital tickets are available only for select events.",
    },
    {
      question: "Where can I findevent entry timings?",
      answer:
        "Visit the event description page: Go to https://www.fastticket.live/. Search for the event name. Click the event to view the details.What does 'Coming Soon' mean? Tickets are not yet live for the event.",
    },
    {
      question: "Want notifications?",
      answer:
        "Register for the event’s 'Sign-up' ticket to getalerts when ticket sales begin.",
    },
  ],
  event: [
    {
      question: "What if my money is debited, but I have no tickets?",
      answer:
        "If your booking was successful, check your FastTicket profile under 'Tickets'. You can resend your e-ticket to your email orreceive a WhatsApp notification if enabled. If you don’t see your booking, follow these steps: Stay calm. Email info@fastticket.live with your registered mobile numberand email ID. We’ll investigate and resolve the issue promptly. Note: Ad-blockers may interfere with bookings. I can’t process the payment. Try a hard refresh: Windows: Press Ctrl + Shift + R Mac: Press Cmd + Shift + R Still facing issues? Use the latest version of Google Chrome. If the issue persists, email us at info@fastticket.live.",
    },
    {
      question: "What happens if my transaction fails but money is debited?",
      answer:
        "Refunds are auto-processed within 5–7 business days to theoriginal payment method. If not, email us at info@fastticket.live, and we’ll assist further.",
    },
    {
      question: "What payment methods are available on FastTicket?",
      answer:
        "We accept: Debit cards, Credit cards, UPI, Net banking, EMI payments. Your transactions are secured with encrypted technology.",
    },
    {
      question: "Why was my card payment declined?",
      answer:
        "Ensure your card has sufficient balance, is valid, or tryusing another card.",
    },
    {
      question: "Can I see a detailed price breakdown?",
      answer:
        "The pricing breakdown is displayed during ticket purchase and on the invoice.",
    },
    {
      question: "How do I confirm a successful ticket purchase?",
      answer:
        "You’ll receive: An email and WhatsApp notification with ticket details. Your e-ticket in the 'Tickets' section of your FastTicket profile.",
    },
    {
      question: "What if I don’t receive my refund for a failed booking?",
      answer:
        "Refunds are processed within 5–7 business days. If you don’t receive the refund: Check your profile under 'Tickets' for updates. Look for a refund confirmation email with a reference number(RRN) for tracking with your bank. If unresolved, contact us at info@fastticket.live for further assistance.",
    },
    {
      question: "What happens if the event is canceled?",
      answer:
        "Refunds are initiated automatically for canceled events. You’ll receive confirmation via email. Refunds are processed within 5–7 business days and can be tracked through: 'My Profile' > 'Tickets' on FastTicket. Bank statements under 'fastticket.live' or 'Actoscript.' For unresolved issues, contact info@fastticket.live .",
    },
  ],
};

const FAQCategory = ({ title, items }) => {
  const [expanded, setExpanded] = useState(null);

  const handleChange = (index) => {
    setExpanded(expanded === index ? null : index);
  };

  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h6" fontWeight="bold" mb={3}>
        {title}
      </Typography>

      {items.map((item, index) => (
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

const FAQpageSection = () => {
  return (
    <Container
      sx={{
        maxWidth: "lg",
        // mx: "auto",
        // py: 2,
        // px: 0,
        py: "0 !important"
      }}
    >
      <Typography
        variant="h5"
        fontWeight="bold"
        textAlign="left"
        // mb={3}
        sx={{
          textDecoration: "underline",
          py: 2,
          borderTop: "1px solid #e7e7e7ff",
        }}
      >
        FAQ's:
      </Typography>

      {/* General FAQs */}
      <FAQCategory title="General FAQs" items={faqData.general} />

      {/* Event Related FAQs */}
      <FAQCategory title="Payment FAQs" items={faqData.event} />
    </Container>
  );
};

export default FAQpageSection;
