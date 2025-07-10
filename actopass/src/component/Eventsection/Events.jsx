import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Grid } from "@mui/material";

import EventHeading from "./EventHeading";
import EventHeadingBTN from "./EventHeadingBTN";
import EventCard from "../EventCard/EventCard";
import { useSelector } from "react-redux";
import { useGetAlldataQuery } from "../../Redux/Apislice/AllDataHomescreen";
import Skeleton from "@mui/material/Skeleton";
import { FiArrowRight } from "react-icons/fi";
// import TopEventSlider from "../Slider/TopEventSlider";
export default function Events({
  text1,
  text2,
  text3,
  text4,
  text5,
  text6,
  text7,
  text8,
  text9,
  showEvents,
  cityName = { cityName },
  limit,
}) {
  const navigate = useNavigate();
  const [pageIndex, setPageIndex] = useState(1);
  const [events, setEvents] = useState([]);
  // const cityName = useSelector((state) => state.city?.selectedCity || "Surat");

  const shouldFetch = !!cityName;
  const { data, isLoading } = useGetAlldataQuery(
    { cityName, pageIndex },
    { skip: !shouldFetch }
  );

  useEffect(() => {
    if (data) {
      const eventSections = data.filter(
        (section) => section.SectionName === "RecommendedEventSection"
      );

      let extractedEvents = eventSections
        .flatMap((section) =>
          section.Events?.map((detail) => ({
            eventMasterId: detail.EventMasterid,
            title: detail.EventName || "Untitled Event",
            price: detail.MIN_Price || 0,
            image: detail.EventMainImage,
            daysLeft: detail.DaysLeft,
            eventDays: detail.EventDays,
            isActive: detail.EventActive,
            city: detail.CityName,
            color: detail.RandomColor,
            OrganizerName: detail.OrganizerName,
            EventStartDate: detail.EventStartDate,
            VenueName: detail.VenueName,
            EventCategory: detail.EventCategory,
          }))
        )
        .filter(Boolean);

      if (limit) {
        extractedEvents = extractedEvents.slice(0, limit);
      }

      setEvents(extractedEvents);
    }
  }, [data, cityName, limit]);

  if (!cityName) {
    return <Typography color="error">City not selected.</Typography>;
  }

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
          text7={text7}
          text8={text8}
          text9={text9}
          cityName={cityName}
        />
      )}
      <Grid container spacing={2} mt={2} mb={2} justifyContent="flex-start">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, idx) => (
            <Grid item size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={idx}>
              <Box
                sx={{
                  borderRadius: 2,
                  overflow: "hidden",
                  bgcolor: "#fff",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
                }}
              >
                {/* Image Skeleton with 3:4 aspect ratio */}
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "3 / 4",
                    bgcolor: "#eee",
                  }}
                >
                  <Skeleton
                    variant="rectangular"
                    width="100%"
                    height="100%"
                    sx={{ position: "absolute", top: 0, left: 0 }}
                  />
                </Box>

                {/* Content Skeleton */}
                <Box sx={{ p: 2 }}>
                  <Skeleton variant="text" width="90%" height={24} />
                  <Skeleton
                    variant="text"
                    width="50%"
                    height={20}
                    sx={{ mt: 1 }}
                  />
                  <Skeleton
                    variant="text"
                    width="60%"
                    height={18}
                    sx={{ mt: 1 }}
                  />
                  <Skeleton
                    variant="text"
                    width="40%"
                    height={18}
                    sx={{ mt: 1 }}
                  />

                  {/* Tags */}
                  <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
                    <Skeleton
                      variant="rectangular"
                      width={60}
                      height={24}
                      sx={{ borderRadius: 8 }}
                    />
                    <Skeleton
                      variant="rectangular"
                      width={80}
                      height={24}
                      sx={{ borderRadius: 8 }}
                    />
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))
        ) : events.length === 0 ? (
          <Box textAlign="center" sx={{ width: "100%" }}>
            <Typography variant="h6" color="error.main">
              No events available at the moment.
            </Typography>
          </Box>
        ) : (
          events.map((event) => (
            <Grid
              item
              size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
              key={event.eventMasterId}
            >
              <EventCard data={event} />
            </Grid>
          ))
        )}
      </Grid>

      {/* More Events Button */}
      <Box textAlign="center" mt={1} mb={4}>
        {!isLoading && events.length > 11 && (
          <Box
            component="button"
            onClick={() => navigate(`/explore?city=${cityName}`)}
            sx={{
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 4,
              py: 1.2,
              fontSize: "0.9rem",
              fontWeight: 500,
              background: "linear-gradient(135deg, #6D5DFB 0%, #46C2FF 100%)",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              overflow: "hidden",
              transition: "box-shadow 0.3s ease-in-out",
              boxShadow: "0 4px 12px rgba(109, 93, 251, 0.3)",
              "&:hover": {
                boxShadow: "0 6px 18px rgba(109, 93, 251, 0.45)",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                top: 0,
                left: "-100%",
                width: "100%",
                height: "100%",
                background:
                  "linear-gradient(120deg, rgba(255,255,255,0.3), rgba(255,255,255,0))",
                transition: "all 0.4s ease-in-out",
              },
              "&:hover::after": {
                left: "100%",
              },
            }}
          >
            View More Events
            <FiArrowRight style={{ fontSize: "1rem" }} />
          </Box>
        )}
      </Box>
    </>
  );
}
