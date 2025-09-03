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
              Print designs play a vital role in making any event or brand
              memorable. Unlike digital designs, print is tangible from a
              ticket in hand to a brochure on a table, every piece leaves a
              lasting impression. Our printing services ensure premium quality,
              eye-catching visuals, and professional finishes tailored for your
              event or business.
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
        description="Premium printed belts that are the ideal balance of practicality and brand awareness, combining functionality and style."
        buttonText="Chat with Us"
        image={images.belt}
      />

      {/* <Belt /> */}

      <PrintingLeft
        title="Invitation Box Printing"
        description="Customised and elegant invitation boxes that create a mood for your event before it even starts."
        buttonText="Chat with Us"
        image={images.invitationboxprinting}
      />

      {/* <InvitationBoxPrinting /> */}

      <PrintingRight
        title="Print Of Tickets"
        description="Superior ticket printing that aims to make an impression and provide easy entrance management, with clear information and a long-lasting finish."
        buttonText="Chat with Us"
        image={images.printoftickets}
      />

      {/* <PrintOfTickets /> */}

      <PrintingLeft
        title="Marketing"
        description="We provide expert marketing prints for flyers and brochures that successfully convey your brand and attract attention. "
        buttonText="Chat with Us"
        image={images.marketing}
      />
      {/* <Marketing /> */}

      <PrintingRight
        title="Cap"
        description="Stylish, cosy caps with superior prints to maintain your brand's visibility"
        buttonText="Chat with Us"
        image={images.cap}
      />
      {/* <Cap /> */}

      <PrintingLeft
        title="Brochures"
        description="Superior flyers, brochures, and booklets to successfully market your event, goods, or services."
        buttonText="Chat with Us"
        image={images.brouchre}
      />

      {/* <Brochures /> */}

      <PrintingRight
        title="Hoardings"
        description="Banners and large-format hoardings that draw attention and raise awareness of an event."
        buttonText="Chat with Us"
        image={images.hoardings}
      />
      {/* <Hoardings /> */}

      <PrintingLeft
        title="Magazines And Newspapers"
        description="Ads in print media are planned and positioned to maximise visibility and strengthen your brand."
        buttonText="Chat with Us"
        image={images.magazineandnewspaper}
      />
      {/* <MagazinesAndNewspapers /> */}

      <PrintingRight
        title="Stationary"
        description="High-quality printed stationery that consistently and consistently elevates your brand."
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

