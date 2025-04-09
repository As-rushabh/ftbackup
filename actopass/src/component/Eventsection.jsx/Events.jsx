import React, { useState } from "react";
import Grid from "@mui/material/GridLegacy";
import EventHeading from "./EventHeading";
import EventHeadingBTN from "./EventHeadingBTN";
import EventCard from "../EventCard/EventCard";
import { images } from "../image";
import Button from "@mui/material/Button";

const events = [
  {
    id: 1,
    title: "All Gujarat Fashion Show",
    price: 499,
    image: images.slide1,
  },
  { id: 2, title: "Music Fiesta Night", price: 799, image: images.slide2 },
  { id: 3, title: "Stand-up Comedy", price: 299, image: images.slide3 },
  {
    id: 4,
    title: "All Gujarat Fashion Show",
    price: 499,
    image: images.slide4,
  },
  { id: 5, title: "Music Fiesta Night", price: 799, image: images.slide2 },
  { id: 6, title: "Stand-up Comedy", price: 299, image: images.slide3 },
];

export default function Events({
  text1,
  text2,
  text3,
  text4,
  text5,
  text6,
  showEvents,
}) {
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
        {events.map((event) => (
          <Grid item xs={12} md={3} lg={3} key={event.id}>
            <EventCard data={event} />
          </Grid>
        ))}
      </Grid>
    </>
  );
}
