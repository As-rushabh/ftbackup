import React from 'react';
import { Container, Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import FooterBanner from '../../component/FooterBanner/FooterBanner';
import { images } from '../../component/image';
import FAQsection from '../../images/Services/CommonFaq/FAQsection';
import VenueLeft from '../../component/Services/Venue/VenueLeft';
import VenueRight from '../../component/Services/Venue/VenueRight';
import PrintingLeft from '../../component/Services/Printingservices/PrintingLeft';
import PrintingRight from '../../component/Services/Printingservices/PrintingRight';
import FancyHeading from '../../component/Services/FancyHeading';
import InquiryForm from '../../component/Services/InquiryForm';

export default function Venue() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const Venuefaqs = [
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
              isMobile ? images.mainbannermobilevenue : images.mainbannervenue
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
              px: 4,
              py: isMobile ? 4 : 0,
            }}
          >
            <Typography variant="h6" sx={{ color: "#fff", maxWidth: 500 }}>
              Venue ticketing solutions
            </Typography>
            <Typography variant="body1" sx={{ color: "#fff", maxWidth: 500 }}>
              Event administration is made simple with our venue ticketing
              solutions. You can guarantee an effortless experience for both
              planners and participants members with an easy booking system and
              customisable event pages.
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

      <VenueLeft
        title="Selecting the Perfect Event Venue"
        description="One of the most critical decisions event organizers and managers face is choosing the right venue. The venue sets the stage for your event and can greatly impact its success."
        buttonText="Chat with Us"
        image={images.eventvenue}
      />
      <VenueRight
        title="Why Choosing the Right Venue is Important"
        description="Selecting the right venue is paramount because it directly influences the overall experience of your attendees and the success of your event. Here are a few reasons why."
        buttonText="Chat with Us"
        image={images.rightvenue}
      />
      <VenueLeft
        title="Selecting the Perfect Event Venue"
        listItems={[
          "Number and Size of Rooms",
          "Seating Arrangements",
          "Foot Traffic Flow",
        ]}
        buttonText="Chat with Us"
        image={images.eventvenue}
      />

      {/* <Container> */}
      {/* <Box sx={{ backgroundColor: '#fff', maxWidth: '100%'}}>
            <InquiryForm />
          </Box> */}
      {/* </Container> */}

      <Box sx={{ backgroundColor: "#fafafa", pb: 2 }}>
        <PrintingRight
          title="1. Location"
          listItems={[
            "Access: Choose a venue that is easily accessible for your attendees.Consider the proximity to major highways.",
            "Accommodations: Take into account the availability of nearby hotels or accommodations.",
          ]}
          buttonText="Chat with Us"
          image={images.hoardings}
        />
        <PrintingLeft
          title="2. Capacity"
          listItems={[
            "Space: Evaluate the available space in the venue and ensure it can comfortably accommodate the anticipated number.",
            "Additional Areas: Assess whether the venue can provide additional areas you require, such as breakout rooms for workshops.",
          ]}
          buttonText="Chat with Us"
          image={images.magazineandnewspaper}
        />
        <PrintingRight
          title="3. Technical Amenities"
          listItems={[
            "Audiovisual Equipment: Check if the venue provides reliable equipment that meets your event’s requirements.",
            "Lighting and Staging: valuate the venue’s lighting options, as it can significantly impact your event’s ambiance and visual appeal.",
          ]}
          buttonText="Chat with Us"
          image={images.hoardings}
        />
        <PrintingLeft
          title="4. Ambiance and Style"
          listItems={[
            "Decor and Atmosphere: The venue’s decor and ambiance should align with the theme and purpose of your event.",
          ]}
          buttonText="Chat with Us"
          image={images.magazineandnewspaper}
        />
        <PrintingRight
          title="5. Budget"
          listItems={[
            "Transparent Pricing: Inquire about the venue’s rental fees, additional charges, and any hidden costs upfront.",
            "Negotiation: Don’t hesitate to negotiate with the venue to find a mutually beneficial agreement.",
          ]}
          buttonText="Chat with Us"
          image={images.hoardings}
        />
      </Box>

      {/* <Container> */}
      {/* <Box sx={{ backgroundColor: '#f5f5f5', maxWidth: '100%'}}>
            <InquiryForm />
          </Box> */}
      {/* </Container> */}

      {/* <Eventvenue /> */}
      {/* <Rightvenue /> */}
      {/* <Venuelayout /> */}
      {/* <FAQsection faqs={Venuefaqs} /> */}
      {/* <RFIDFaq /> */}

      <FooterBanner />
    </>
  );
}
