import React, { useState } from "react";
import Slider from "../component/Slider/Slider";
import Events from "../component/Eventsection.jsx/Events";
import PromoBanner from "../component/Promobanner/PromoBanner";
import Container from "@mui/material/Container";
import Artistslider from "../component/Artist/Artistslider";
import EventPlanner from "../component/Planners/EventPlanner";
import AppDownloadBanner from "../component/AppDownloadBanner/AppDownloadBanner";
import TicketFeatureSection from "../component/TicketFeatureSection/TicketFeatureSection";
import FooterBanner from "../component/FooterBanner/FooterBanner";
import DestinationSlider from "../component/Slider/DestinationSlider";
export default function Home() {
  const text1 = "Events You Love, Booked Your Way";
  const text2 = "Book It. Love It. ";
  const text3 = "Tickets Made Easy, Moments Made Unforgettable.";
  const text4 = "Surat’s Stage Is Set—Get Your Tickets";
  const text5 = "Live It.";
  const text6 = " Now!";
  const [showEvents, setShowEvents] = useState(true);
  return (
    <>
      <Container>
        <Slider />
        <Events
          text1={text1}
          text2={text2}
          text5={text5}
          showEvents={showEvents}
        />
      </Container>

      <PromoBanner />

      <Container maxWidth="lg">
        <Events
          text3={text3}
          text4={text4}
          text6={text6}
          showEvents={!showEvents}
        />
        <Artistslider />
        <EventPlanner />
      </Container>
      <DestinationSlider />
      <Container maxWidth="lg">
        <AppDownloadBanner />
        <TicketFeatureSection />
      </Container>

      <FooterBanner />
    </>
  );
}
