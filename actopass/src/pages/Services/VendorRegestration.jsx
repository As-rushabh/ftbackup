import React from 'react';
import { Container, Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import FooterBanner from '../../component/FooterBanner/FooterBanner';
import { images } from '../../component/image';
import FAQsection from '../../images/Services/CommonFaq/FAQsection';
import VendorLeft from '../../component/Services/Vendor/VendorLeft';
import VendorRight from '../../component/Services/Vendor/VendorRight';
import InquiryForm from '../../component/Services/InquiryForm';
import FancyHeading from '../../component/Services/FancyHeading';

export default function Vendor() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const VendorRegistrationfaqs = [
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

  // const vendortext1 = "Decorators";

  return (
    <>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",  
            flexDirection: isMobile ? "column" : "row",
            minHeight: "auto",
            backgroundImage: `url(${
              isMobile ? images.mainbannervendormobile : images.mainbannervendor
            })`, // You can change this
            backgroundSize: "cover",
            backgroundPosition: "center",
            overflow: "hidden",
            backgroundRepeat: "no-repeat",
            // boxShadow: 3,
            pt: 6,
            pb: 0,
            mb: 3,
            // mt: 3,
            borderRadius: "15px",
          }}
        >
          <Box
            sx={{
              // flex: 1,
              // bgcolor: 'rgba(0, 0, 0, 0.7)',
              //   display: 'flex',
              //   justifyContent: 'flexStart',
              //   alignItems: 'center',
              width: "100% !important",
              pt: 20,
              pb: 12,
              textAlign: "center",
              position: "relative",
              bottom: -40,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: "#000",
                maxWidth: 500,
                margin: "0 auto",
                fontWeight: 600,
              }}
            >
              Anyone who sells goods or services.
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "#555",
                maxWidth: "80%",
                margin: "0 auto",
                fontWeight: 300,
              }}
            >
              Event management is a complex task that requires meticulous
              planning and execution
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

      {/* Props Section Start */}
      <VendorRight
        title="Decorators"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.decorators}
      />
      <VendorLeft
        title="Catering companies"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.cateringcompanies}
      />
      <VendorRight
        title="Photographers and videographers"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.photographersandvideographers}
      />
      <VendorLeft
        title="Florists"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.florists}
      />
      <VendorRight
        title="Sound and A/V"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.soundandav}
      />
      <VendorLeft
        title="Bartenders and sommeliers"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.bartenders}
      />
      <VendorRight
        title="Sanitation service"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.sanitationservice}
      />
      <VendorLeft
        title="Security agencies"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.securityagencies}
      />
      <VendorRight
        title="Marketing agencies"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.marketingagencies}
      />
      {/* Props Section End */}

      {/* <Container> */}
      {/* <Box sx={{ backgroundColor: "#fff", maxWidth: "100%" }}>
        <InquiryForm />
      </Box> */}
      {/* </Container> */}

      {/* <FAQsection faqs={VendorRegistrationfaqs} /> */}

      <FooterBanner />
    </>
  );
}
