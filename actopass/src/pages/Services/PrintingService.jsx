import React from 'react';
import { Container, Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import { images } from '../../component/image';
import FAQsection from '../../images/Services/CommonFaq/FAQsection';
import FooterBanner from '../../component/FooterBanner/FooterBanner';
import PrintingLeft from '../../component/Services/Printingservices/PrintingLeft';
import PrintingRight from '../../component/Services/Printingservices/PrintingRight';
import FancyHeading from '../../component/Services/FancyHeading';
import InquiryForm from '../../component/Services/InquiryForm';

export default function PrintingService() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const Printingfaqs = [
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
    <div>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            minHeight: "auto",
            backgroundImage: `url(${
              isMobile
                ? images.mainbannerprintservicemobile
                : images.mainbannerprintservice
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
              display: "flex",
              justifyContent: "flexStart",
              alignItems: "center",
              px: 4,
              py: isMobile ? 4 : 0,
            }}
          >
            <Typography variant="body1" sx={{ color: "#fff", maxWidth: 500 }}>
              Print designs appear on printed media like business cards,
              billboards or brochures rather than digital spaces like websites.
              Just like digital designs, the goal of print design is to use
              visual graphics to communicate a specific message to viewers.
            </Typography>
          </Box>
        </Box>
      </Container>

      <Container sx={{ pt: 0, pb: 2 }}>
        <FancyHeading
          sx={{ textAlign: "left" }}
          // subtitle="Lorem ipsum dolor sit amet, consectetur"
          title="Event ticket printing services"
          textAlign="center"
        />
      </Container>
      <PrintingRight  
        title="Belt"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an
            unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.belt}
      />

      {/* <Belt /> */}

      <PrintingLeft
        title="Invitation Box Printing"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s isss, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.invitationboxprinting}
      />

      {/* <InvitationBoxPrinting /> */}

      <PrintingRight
        title="Print Of Tickets"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s isss, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.printoftickets}
      />

      {/* <PrintOfTickets /> */}

      <PrintingLeft
        title="Marketing"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s isss, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.marketing}
      />
      {/* <Marketing /> */}

      <PrintingRight
        title="Cap"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s isss, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.cap}
      />
      {/* <Cap /> */}

      <PrintingLeft
        title="Brochures"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s isss, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.brouchre}
      />

      {/* <Brochures /> */}

      <PrintingRight
        title="Hoardings"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s isss, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.hoardings}
      />
      {/* <Hoardings /> */}

      <PrintingLeft
        title="Magazines And Newspapers"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s isss, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.magazineandnewspaper}
      />
      {/* <MagazinesAndNewspapers /> */}

      <PrintingRight
        title="Stationary"
        description="Lorem Ipsum has been the industry's standard dummy text ever since the 1500s isss, when an unknown printer took a galley of type and scrambled it to make a type."
        buttonText="Chat with Us"
        image={images.stationary}
      />
      {/* <Stationary /> */}

      {/* <Container> */}
      {/* <Box sx={{ backgroundColor: "#f5f5f5", maxWidth: "100%" }}>
        <InquiryForm />
      </Box> */}
      {/* </Container> */}

      {/* <FAQsection faqs={Printingfaqs} /> */}

      <FooterBanner />
    </div>
  );
}

