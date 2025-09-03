import React from "react";
import {
  Container,
  Box,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
// import RFIDFaq from '../../component/Services/RFID/RFIDFaq';
import FooterBanner from "../../component/FooterBanner/FooterBanner";
import { images } from "../../component/image";
import FAQsection from "../../images/Services/CommonFaq/FAQsection";
import RFIDleft from "../../component/Services/RFID/RFIDleft";
import RFIDright from "../../component/Services/RFID/RFIDright";
import InquiryForm from "../../component/Services/InquiryForm";
import FancyHeading from "../../component/Services/FancyHeading";
import RfImg from "../../component/Services/RFID/RfImg";
import SponsorLeft from "../../component/Services/Sponsors/SponsorLeft";

export default function RFID() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const RFIDfaqs = [
    {
      question: "What does your company do?",
      answer: "We provide innovative tech solutions for businesses.",
    },
    {
      question: "Where are you located?",
      answer: "We’re based in San Francisco, CA.",
    },
    {
      question: "Where are you located?",
      answer: "We’re based in San Francisco, CA.",
    },
    {
      question: "Where are you located?",
      answer: "We’re based in San Francisco, CA.",
    },
    {
      question: "Where are you located?",
      answer: "We’re based in San Francisco, CA.",
    },
    {
      question: "Where are you located?",
      answer: "We’re based in San Francisco, CA.",
    },
    {
      question: "Where are you located?",
      answer: "We’re based in San Francisco, CA.",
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
                ? images.mainbannerrfidmobile
                : images.mainbannerrfidmobile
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
              display: "flex",
              justifyContent: "flexStart",
              alignItems: "center",
              px: 4,
              py: isMobile ? 4 : 0,
            }}
          >
            <Typography variant="body1" sx={{ color: "#fff", maxWidth: 500 }}>
              Greetings from Fastticket, where experience and technology meet!
              Our specialities include cashless payment systems, smooth
              ticketing services, and event marketing solutions that allow
              planners to provide top-notch events and attractions.
            </Typography>
          </Box>
        </Box>
      </Container>

      <Container sx={{ pt: 0, pb: 2 }}>
        <FancyHeading
          sx={{ textAlign: "left" }}
          // subtitle="Lorem ipsum dolor sit amet, consectetur"
          title="Powerful ticketing technology that works hard as much as you do"
          textAlign="center"
        />
      </Container>

      {/* <RFIDleft
        title="RFID Cashless Solutions"
        description="Enable cashless transactions during your event using RFID Technology. Event goers will be provided RFID wristbands that are scannable by our Access Control App. This can be used for purchases, redeeming vouchers and access control accreditation."
        buttonText="Chat with Us"
        image={images.rfidcashlesssolutions}
      /> */}
      <SponsorLeft
        title="RFID Cashless Solutions"
        listItems={[
          "Get rid of all currency by using our RFID wristbands:",
          "Access Control: Use a quick scan to allow or deny entrance.",
          "Purchases & Vouchers: Guests can easily purchase food, beverages, or items.",
          "Faster Transactions: Shorten lines and make an event professionalised.",
          // "Each ticket contains built-in RFID data. If verification fails, the tag is immediately withdrawn to ensure that only valid entries are allowed to get through.",
        ]}
        buttonText="Chat with Us"
        image={images.needsponsorships}
      />

      <RFIDright
        title="Powerful Event Marketing Services"
        description="Your event will glow thanks to our marketing suite. Before, during, and after your event, we guarantee optimal reach and involvement with data-driven strategies, branding tools, and targeted marketing."
        buttonText="Chat with Us"
        image={images.powerfuleventmarketingservices}
      />
      <RFIDleft
        title="Comprehensive RFID Scan Solutions"
        description="Enable cashless transactions during your event using RFID Technology. Event goers will be provided RFID wristbands that are scannable by our Access Control App. This can be used for purchases, redeeming vouchers and access control accreditation."
        buttonText="Chat with Us"
        image={images.comprehensiverfidscansolutions}
      />

      <RfImg />

      {/* <Container> */}

      {/* <Box sx={{ backgroundColor: "#fff", maxWidth: "100%" }}>
        <InquiryForm />
      </Box> */}

      {/* </Container> */}

      {/* <FAQsection faqs={RFIDfaqs} /> */}

      <FooterBanner />
    </>
  );
}
