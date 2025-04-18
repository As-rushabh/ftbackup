import React, { useState, useEffect } from "react";
import Grid from "@mui/material/GridLegacy";
import EventHeading from "./EventHeading";
import EventHeadingBTN from "./EventHeadingBTN";
import EventCard from "../EventCard/EventCard";
import { useSelector } from "react-redux";
import { useGetAlldataQuery } from "../../Redux/Apislice/AllDataHomescreen";

export default function Events({
  text1,
  text2,
  text3,
  text4,
  text5,
  text6,
  showEvents,
}) {
  const [events, setEvents] = useState([]);
  const cityName = useSelector((state) => state.city?.selectedCity || "Surat");
  const { data } = useGetAlldataQuery(cityName);

  useEffect(() => {
    if (data) {
      const eventSections = data.filter(
        (section) => section.SectionName === "RecommendedEventSection"
      );

      const extractedEvents = eventSections
        .flatMap((section) =>
          section.Events?.map((detail) => ({
            id: detail.EventMasterid || detail.SrNo || Math.random(),
            title: detail.EventName || "Untitled Event",
            price: detail.MIN_Price || "Free",
            image: detail.EventMainImage,
          }))
        )
        .filter(Boolean);

      setEvents(extractedEvents);
    }
  }, [data]);

  return (
    <>
      {showEvents ? (
        <EventHeading
          text1={text1}
          text2={text2}
          text3={text3}
          text4={text4}
          text5={text5}
          text6={text6}
        />
      ) : (
        <EventHeadingBTN
          text1={text1}
          text2={text2}
          text3={text3}
          text4={text4}
          text5={text5}
          text6={text6}
        />
      )}

      <Grid
        container
        spacing={2}
        mt={2}
        justifyContent="flex-start"
        sx={{ display: { xs: "none", md: "flex" } }}
      >
        {events?.length > 0 &&
          events.map((event) => (
            <Grid item xs={12} md={3} lg={3} key={event.id}>
              <EventCard data={event} />
            </Grid>
          ))}
      </Grid>
    </>
  );
}
