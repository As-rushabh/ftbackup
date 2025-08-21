import React from 'react'
import FAQsection from '../../images/Services/CommonFaq/FAQsection';
import FooterBanner from '../../component/FooterBanner/FooterBanner';
import { Container, Box, Typography, useMediaQuery, useTheme, Grid, CssBaseline } from '@mui/material';
import { images } from '../../component/image';
import FancyHeading from '../../component/Services/FancyHeading';
import ArtistCategoryGrid from '../../component/Services/ArtistInquiry/ArtistCategoryGrid';
import FoodLeft from '../../component/Services/Food/FoodLeft';
import InquiryForm from '../../component/Services/InquiryForm';
import ArtistTabs from '../../component/Services/ArtistInquiry/ArtistTabs';

export default function ArtistInquiry() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));


  const ArtistInquiryfaqs = [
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
                ? images.mainbannerartistinquiry
                : images.mainbannerartistinquiry
            })`, // You can change this
            backgroundSize: "cover",
            backgroundPosition: "center",
            overflow: "hidden",
            boxShadow: 3,
            borderRadius: "15px",
            mb: 4,
            px: 4,
            py: 19,
          }}
        >
          {/* <Box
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
            <Typography variant="h5" sx={{ color: '#fff', maxWidth: 500 }}>
                Serve the Flavour of Navratri!
            </Typography>
            <Typography variant="body1" sx={{ color: '#fff', maxWidth: 500 }}>
              Want to set up a food stall at Suvarn Navratri 2025?
            </Typography>
          </Box> */}
        </Box>
      </Container>

      {/* <InquiryForm /> */}
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Box>
          <FancyHeading
            // subtitle="Lorem ipsum dolor sit amet, consectetur"
            title="Our Artist Management Services"
          />
        </Box>
        <Box>
          <ArtistCategoryGrid />
        </Box>
        <Box>
          <CssBaseline />
          <Container maxWidth="lg">
            <ArtistTabs />
          </Container>
        </Box>
      </Container>

      <Box sx={{ backgroundColor: "#f5f5f5", py: 3 }}>
        <Container>
          {/* <FancyHeading title="Why with us?" /> */}
          <Typography variant="h6" textAlign="center" fontWeight="bold">Why with us?</Typography>
          <Typography
            variant="body1"
            sx={{ textAlign: "center", mx: 4, py: 2 }}
          >
            With our in-depth and unparalleled knowledge of the entertainment
            landscape, we are able to build the right alliances with artists and
            clients. In the long time that we have been in business, we have
            been recognised within the industry for our work, but the greatest
            recognition has been the trust of long-term clients and artists who
            work with us again and again.
          </Typography>
        </Container>
      </Box>

      <FoodLeft
        title="Hire Artist to Mesmerize the Crowd"
        description="Hire singers from the Artist Booking Co. to add that additional touch of musical enchantment and make your event one that everyone will remember! Singer booking can be the ideal choice of entertainment whether you’re seeking up-front, stand-out vocals to impress your guests at a huge celebration like a wedding or birthday bash or you need some ambient background music for a cocktail party, corporate event, or after-dinner entertainment."
        buttonText="Chat with Us"
        image={images.hireartist}
      />

      {/* <FAQsection faqs={ArtistInquiryfaqs} /> */}
      <FooterBanner />
    </div>
  );
}
