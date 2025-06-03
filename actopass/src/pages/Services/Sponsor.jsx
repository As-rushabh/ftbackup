import React from 'react';
import { Container, Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import FooterBanner from '../../component/FooterBanner/FooterBanner';
import { images } from '../../component/image';
import FAQsection from '../../images/Services/CommonFaq/FAQsection';
import SponsorRight from '../../component/Services/Sponsors/SponsorRight';
import SponsorLeft from '../../component/Services/Sponsors/SponsorLeft';
import InquiryForm from '../../component/Services/InquiryForm';
import FancyHeading from '../../component/Services/FancyHeading';

export default function Sponsor() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const Sponsorfaqs = [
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
                ? images.mainbannersponsormobile
                : images.mainbannersponsor
            })`, // You can change this
            backgroundSize: "cover",
            backgroundPosition: "center",
            overflow: "hidden",
            boxShadow: 3,
            borderRadius: "15px",
            borderRadius: "15px",
            borderRadius: "15px",
            my: 4,
            px: 2,
            py: 11,
          }}
        >
          <Box
            sx={{
              flex: 1,
              //   bgcolor: 'rgba(0, 0, 0, 0.7)',
              //   display: 'flex',
              //   justifyContent: 'flexStart',
              //   alignItems: 'center',
              px: 4,
              py: isMobile ? 4 : 6,
            }}
          >
            <Typography variant="h5" sx={{ color: "#fff", maxWidth: 500 }}>
              What Is Event Sponsorship?
            </Typography>
            <Typography variant="body1" sx={{ color: "#fff", maxWidth: 500 }}>
              Event management is a complex task that requires meticulous
              planning and execution
            </Typography>
          </Box>
        </Box>
      </Container>

      <Container sx={{ pt: 2, pb: 2 }}>
        <FancyHeading
          sx={{ textAlign: "left" }}
          subtitle="Lorem ipsum dolor sit amet, consectetur"
          title="How To Choose The Right Sponsors For Your Event"
          textAlign="left"
        />
      </Container>

      <SponsorLeft
        title="Why Do Events Need Sponsorships?"
        listItems={[
          "Financial Support",
          "Enhanced Visibility",
          "Added Value",
          "Credibility",
          "Networking Opportunities",
        ]}
        buttonText="Chat with Us"
        image={images.needsponsorships}
      />

      <SponsorRight
        title="Types of Event Sponsors"
        listItems={[
          "Financial or Cash Sponsorship",
          "In-Kind Sponsorships",
          "Media Event Sponsorships",
          "Promotional Partner Sponsorship",
        ]}
        buttonText="Chat with Us"
        image={images.eventsponsors}
      />

      <SponsorLeft
        title="How To Get Sponsors For Your Event"
        listItems={[
          "Review Past Event Expenses",
          "Forecast Revenue",
          "Consider Event Scale",
          "Account For Marketing Costs",
          "Include Contingency Funds",
        ]}
        buttonText="Chat with Us"
        image={images.getsponsors}
      />

      <SponsorRight
        title="Identify Your Target Sponsors"
        listItems={[
          "Audience Surveys",
          "Competitor Analysis",
          "Industry Trends",
          "Segment Your Audience",
          "Consider Local vs. Global Sponsors",
        ]}
        buttonText="Chat with Us"
        image={images.targetsponsors}
      />

      {/* <NeedSponsorships />
      <TypeEventSponsor />
      <GetSponsor />
      <TargetSponsor /> */}

      {/* <Container> */}
      <Box sx={{ backgroundColor: "#fff", maxWidth: "100%" }}>
        <InquiryForm />
      </Box>
      {/* </Container> */}

      <FAQsection faqs={Sponsorfaqs} />

      <FooterBanner />
    </>
  );
}
