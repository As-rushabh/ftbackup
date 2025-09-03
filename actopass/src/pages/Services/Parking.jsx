import React from 'react';
import { Container, Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import FooterBanner from '../../component/FooterBanner/FooterBanner';
import { images } from '../../component/image';
import FAQsection from '../../images/Services/CommonFaq/FAQsection';
import InquiryForm from '../../component/Services/InquiryForm';

export default function RFID() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const Parkingfaqs = [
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
              isMobile
                ? images.mainbannerparkingmobile
                : images.mainbannerparking
            })`, // You can change this
            backgroundSize: "cover",
            backgroundPosition: "center",
            overflow: "hidden",
            boxShadow: 3,
            borderRadius: "15px",
            mb: 4,
            px: 2,
            py: 11,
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
              py: isMobile ? 4 : 6,
            }}
          >
            <Typography variant="h6" sx={{ color: "#fff", maxWidth: 500 }}>
              Hassle-Free Parking Starts Here
            </Typography>
            <Typography variant="body1" sx={{ color: "#fff", maxWidth: 500 }}>
              With our clever method, you can save time, track availability in
              real time, and reserve your spot before the event.
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* <Container> */}
      {/* <Box sx={{ backgroundColor: "#fff", maxWidth: "100%" }}>
        <InquiryForm />
      </Box> */}
      {/* </Container> */}
      {/* <FAQsection faqs={Parkingfaqs} /> */}

      <FooterBanner />
    </>
  );
}
