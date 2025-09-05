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
        description="One of the most crucial decisions for event organizers is choosing the right venue. It sets the tone, defines the experience, and plays a big role in the event’s success."
        buttonText="Chat with Us"
        image={images.eventvenue}
      />
      <VenueRight
        title="Why Choosing the Right Venue is Important"
        description="The right venue doesn’t just host your event, it enhances it. From comfort to convenience, every detail shapes how attendees feel and engage."
        buttonText="Chat with Us"
        image={images.rightvenue}
      />
      <VenueLeft
        title="Selecting the Perfect Event Venue"
        listItems={[
          "Capacity & Space Flexibility",
          "Seating & Layout Options ",
          "Accessibility & Flow ",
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
            "Accessibility: Ensure it’s easy to reach via major roads and public transport.",
            "Where to Stay: Look for hotels in the area and places for out-of-town visitors to stay.",
          ]}
          buttonText="Chat with Us"
          image={images.venuelocation}
        />
        <PrintingLeft
          title="2. Capacity"
          listItems={[
            "Space: Match the venue size with your expected audience.",
            "Additional Areas: If necessary, look for additional areas like VIP lounges or workshops.",
          ]}
          buttonText="Chat with Us"
          image={images.venuecapacity}
        />
        <PrintingRight
          title="3. Technical Amenities"
          listItems={[
            "A/V Equipment: Reliable sound and visual systems are essential.",
            "Lighting & Staging: A well-designed setup improves atmosphere and participation.",
          ]}
          buttonText="Chat with Us"
          image={images.venuetechnicalamenities}
        />
        <PrintingLeft
          title="4. Ambiance and Style"
          listItems={[
            "Make sure the design, arrangement, and atmosphere complement the concept and brand of your event.",
          ]}
          buttonText="Chat with Us"
          image={images.venueambianceandstyle}
        />
        <PrintingRight
          title="5. Budget"
          listItems={[
            "Transparency: Clarify fees, additional charges, and hidden costs upfront.",
            "Flexibility: Negotiate where possible for the best deal.",
          ]}
          buttonText="Chat with Us"
          image={images.venuebudget}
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
