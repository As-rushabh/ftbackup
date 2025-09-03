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
              Event Management Services Partners
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#000000ff",
                maxWidth: "80%",
                margin: "0 auto",
                fontWeight: 500,
              }}
            >
              Event management is a difficult undertaking that requires careful
              preparation and the appropriate group of experts. Every detail
              counts, from the choice of location to the visitor experience. The
              following important service providers assure the success of event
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
        description="Convert common areas into remarkable gathering places. Expert decorators bring ideas to life with imaginative setups, lighting, and designs that complement the concept of your event."
        buttonText="Chat with Us"
        image={images.decorators}
      />
      <VendorLeft
        title="Catering companies"
        description="The main focus of each celebration is the food. Professional catering staff guarantee mouthwatering dishes, perfect presentation, and rapid service that delights customers."
        buttonText="Chat with Us"
        image={images.cateringcompanies}
      />
      <VendorRight
        title="Photographers and videographers"
        description="Cherish every important moment. Expert photographers and videographers create breathtaking images that capture memories and make your event one to remember."
        buttonText="Chat with Us"
        image={images.photographersandvideographers}
      />
      <VendorLeft
        title="Florists"
        description="Florists enhance the colour, scent, and brightness of your event decor with everything from luxurious bouquets to huge floral arrangements."
        buttonText="Chat with Us"
        image={images.florists}
      />
      <VendorRight
        title="Sound and A/V"
        description="The overall feeling is formed by excellent sound and images. For a seamless experience, professional A/V teams supply top-notch lighting, projection, and audio."
        buttonText="Chat with Us"
        image={images.soundandav}
      />
      <VendorLeft
        title="Bartenders and sommeliers"
        description="Expert drink service, high-end drinks, and unique cocktails will add to the visitor pleasure."
        buttonText="Chat with Us"
        image={images.bartenders}
      />
      <VendorRight
        title="Sanitation service"
        description="There is no negotiating cleanliness. Expert sanitation members maintain the space clean, guaranteeing everyone's comfort and safety."
        buttonText="Chat with Us"
        image={images.sanitationservice}
      />
      <VendorLeft
        title="Security agencies"
        description="Throughout the event, dependable security personnel guarantee continuous crowd control, VIP protection, and a secure atmosphere."
        buttonText="Chat with Us"
        image={images.securityagencies}
      />
      <VendorRight
        title="Marketing agencies"
        description="Expand the audience for your event. Marketing professionals manage ticket sales campaigns, social media buzz, and promote to increase visibility and attendance."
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
