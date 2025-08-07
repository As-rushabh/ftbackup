import React from "react";
import EventsForm from "../component/FormAbout/EventsForm";
import GrowthFeaturesSection from "../component/ListOurEvents/GrowthFeaturesSection";
import FAQSection from "../component/ListOurEvents/FAQSection";
import MarqueeBanner from "../component/ListOurEvents/MarqueeBanner";
import FounderSection from "../component/ListOurEvents/FounderSection";
import PartnerSlider from "../component/Slider/PartnerSlider";

import PolarPoint from "../component/ListOurEvents/PolarPoint";
import MainSection from "../component/ListOurEvents/MainSection";
import GrowWithFastTicket from "../component/ListOurEvents/GrowWithFastTicket";

export default function List_Your_Events() {
  const scrollToSecondSection = () => {
    const element = document.getElementById("second-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      <MainSection onScrollClick={scrollToSecondSection} />
      <EventsForm />
      <PartnerSlider />
      <PolarPoint />
      <GrowWithFastTicket />
      <GrowthFeaturesSection />
      <FounderSection />
      <MarqueeBanner />
      <FAQSection />
    </>
  );
}
