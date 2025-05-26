// import React, { useState } from "react";
// import Slider from "../component/Slider/Slider";
// import Events from "../component/Eventsection/Events";
// import PromoBanner from "../component/Promobanner/PromoBanner";
// import { useSelector } from "react-redux";
// import Container from "@mui/material/Container";
// import Artistslider from "../component/Artist/Artistslider";
// import EventPlanner from "../component/Planners/EventPlanner";
// import AppDownloadBanner from "../component/AppDownloadBanner/AppDownloadBanner";
// import TicketFeatureSection from "../component/TicketFeatureSection/TicketFeatureSection";
// import FooterBanner from "../component/FooterBanner/FooterBanner";
// import DestinationSlider from "../component/Slider/DestinationSlider";
// // import MainSliderhome from "../component/Slider/MainSliderhome";
// // import ArtistSlider from "../component/Slider/ArtistSlider";
// import TopEventSlider from "../component/Slider/TopEventSlider";
// import ArtistSlider from "../component/Slider/ArtistSlider";
// import Mainslider from "../component/Slider/Mainsliderduplicate";
// export default function Home() {
//   const text1 = "Events You Love, Booked Your Way";
//   const text2 = "Book It. Love It. ";
//   const text3 = "Tickets Made Easy, Moments Made Unforgettable.";
//   const text4 = "Surat’s Stage Is Set—Get Your Tickets";
//   const text5 = "Live It.";
//   const text6 = "Now!";
//   const text7 = "Simple Booking, Endless Fun.";
//   const text8 = "Ahmedabad Live—Get Your Tickets";
//   const text9 = "Now!";
//   const [showEvents, setShowEvents] = useState(true);
//   const cityName = useSelector((state) => state.city?.selectedCity || "Surat");
//   return (
//     <>

//       {/* <MainSliderhome/> */}

//       {/* First Section */}
//       <Mainslider />

//       {/* Second Section */}
//       <Container maxWidth="xl" sx={{ mt: 6 }}>
//         <TopEventSlider />
//         <Events
//           text1={text1}
//           text2={text2}
//           text5={text5}
//           showEvents={showEvents}
//           cityName={cityName}
//         />
//       </Container>
      

//       {/* Third Section */}
//       <Container sx={{ mt: 6 }}>
//         <Slider />
//         <Events
//           text1={text1}
//           text2={text2}
//           text5={text5}
//           showEvents={showEvents}
//           cityName={cityName}
//         />
//       </Container>

            
//       {/* Fourth Section */}
//       <PromoBanner />

//       {/* Fifth Section */}
//       <Container maxWidth="lg" mt={6} >
//         <Events
//           text3={text3}
//           text4={text4}
//           text6={text6}
//           showEvents={!showEvents}
//           cityName="Surat"
//           limit={4}
//         />
        
//         <EventPlanner />
//         <Events
//           text7={text7}
//           text8={text8}
//           text9={text9}
//           showEvents={!showEvents}
//           cityName="Ahmedabad"
//           limit={4}
//         />
//       </Container>




//             <ArtistSlider />
//     {/* <Artistslider /> */}
//       <DestinationSlider />
//       <Container maxWidth="lg">
//         <AppDownloadBanner />
//         <TicketFeatureSection />
//       </Container>

//       <FooterBanner />
//     </>
//   );
// }


import React, { useState } from "react";
import Slider from "../component/Slider/Slider";
import Events from "../component/Eventsection/Events";
import PromoBanner from "../component/Promobanner/PromoBanner";
import { useSelector } from "react-redux";
import Container from "@mui/material/Container";
import Artistslider from "../component/Artist/Artistslider";
import EventPlanner from "../component/Planners/EventPlanner";
import AppDownloadBanner from "../component/AppDownloadBanner/AppDownloadBanner";
import TicketFeatureSection from "../component/TicketFeatureSection/TicketFeatureSection";
import FooterBanner from "../component/FooterBanner/FooterBanner";
import DestinationSlider from "../component/Slider/DestinationSlider";
import Mainslider from "../component/Slider/Mainsliderduplicate";
export default function Home() {
  const text1 = "Events You Love, Booked Your Way";
  const text2 = "Book It. Love It. ";
  const text3 = "Tickets Made Easy, Moments Made Unforgettable.";
  const text4 = "Surat’s Stage Is Set—Get Your Tickets";
  const text5 = "Live It.";
  const text6 = "Now!";
  const text7 = "Simple Booking, Endless Fun.";
  const text8 = "Ahmedabad Live—Get Your Tickets";
  const text9 = "Now!";
  const [showEvents, setShowEvents] = useState(true);
  const cityName = useSelector((state) => state.city?.selectedCity || "Surat");
  return (
    <>
      
      <Mainslider />
      
      <Container>
        {/* <Slider /> */}
        <Events
          text1={text1}
          text2={text2}
          text5={text5}
          showEvents={showEvents}
          cityName={cityName}
        />
      </Container>

      <PromoBanner />

      <Container maxWidth="lg">
        <Events
          text3={text3}
          text4={text4}
          text6={text6}
          showEvents={!showEvents}
          cityName="Surat"
          limit={4}
        />
        <Artistslider />
        <EventPlanner />
        <Events
          text7={text7}
          text8={text8}
          text9={text9}
          showEvents={!showEvents}
          cityName="Ahmedabad"
          limit={4}
        />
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

