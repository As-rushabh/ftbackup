import React from 'react';
import { Container, Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import FooterBanner from '../../component/FooterBanner/FooterBanner';
import { images } from '../../component/image';
import FAQsection from '../../images/Services/CommonFaq/FAQsection';
import FoodRight from '../../component/Services/Food/FoodRight';
import FoodLeft from '../../component/Services/Food/FoodLeft';
import InquiryForm from '../../component/Services/InquiryForm';
import EventsForm from '../../component/FormAbout/EventsForm';
import FancyHeading from '../../component/Services/FancyHeading';

// const formFields = [
//   { label: "Name", name: "name" },
//   { label: "Mobile Number", name: "mobile" },
//   { label: "Email", name: "email", type: "email" },
//   { label: "Password", name: "password", type: "password" },
//   { label: "Message", name: "message", multiline: true, rows: 4, fullWidth: true },
// ];


export default function Venue() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));



  const Foodfaqs = [
    {
      question: 'What does your company do?',
      answer: 'We provide innovative tech solutions for businesses.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
  ];



  return (
    <>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            minHeight: "auto",
            backgroundImage: `url(${
              isMobile ? images.mainbannerfood : images.mainbannerfood
            })`, // You can change this
            backgroundSize: "cover",
            backgroundPosition: "center",
            overflow: "hidden",
            boxShadow: 3,
            borderRadius: "15px",
            mb: 4,
            px: 2,
            py: 15,
          }}
        >
          <Box
            sx={{
              flex: 1,
              // bgcolor: 'rgba(0, 0, 0, 0.7)',
              //   display: 'flex',
              //   justifyContent: 'flexStart',
              //   alignItems: 'center',
              px: 4,
              py: isMobile ? 4 : 0,
            }}
          >
            <Typography variant="h6" sx={{ color: "#fff", maxWidth: 500 }}>
              Serve the Flavour of Navratri!
            </Typography>
            <Typography variant="body1" sx={{ color: "#fff", maxWidth: 500 }}>
              Planning to set up a food stall at the Event? Here’s why it’s the
              best choice for food entrepreneurs and brands:
            </Typography>
          </Box>
        </Box>
      </Container>

      <Container sx={{ pt: 2, pb: 2 }}>
        <FancyHeading
          sx={{ textAlign: "left" }}
          // subtitle="Lorem ipsum dolor sit amet, consectetur"
          title="How to Choose the Right Event Venue"
          textAlign="center"
        />
      </Container>

      {/* <InquiryForm/> */}

      <FoodLeft
        title="Massive Crowd Daily"
        description="Every evening attracts thousands of audience—a perfect chance to showcase your flavours and grow your customer base."
        buttonText="Chat with Us"
        image={images.massivefooddaily}
      />

      <FoodRight
        title="Premium AC Dome Setup"
        description="Your food gets served in a well-planned, air-conditioned dome that keeps both you and your customers comfortable."
        buttonText="Chat with Us"
        image={images.premiumacdomesetup}
      />

      <FoodLeft
        title="Clean & Managed Food Zone"
        description="We maintain a dedicated, hygienic food court area with proper waste management, ensuring a safe and enjoyable dining experience."
        buttonText="Chat with Us"
        image={images.cleanmanagedfoodzone}
      />

      {/* <InquiryForm
        title="Inquiry Form"
        subtitle="Write to us by filling in the form below"
        formFields={formFields}
        onSubmit={handleSubmit}
      /> */}

      {/* <Massivefooddaily />/ */}
      {/* <Premiumacdomesetup /> */}
      {/* <Cleanmanagedfoodzone /> */}

      {/* <Container> */}
      {/* <Box sx={{ backgroundColor: "#fff", maxWidth: "100%" }}>
        <InquiryForm />
      </Box> */}
      {/* </Container> */}

      {/* <FAQsection faqs={Foodfaqs} /> */}
      {/* <RFIDFaq /> */}

      <FooterBanner />
    </>
  );
}
