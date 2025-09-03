import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Grid, Card, CardContent, Stack } from "@mui/material";

import EventHeading from "./EventHeading";
import EventHeadingBTN from "./EventHeadingBTN";
import EventCard from "../EventCard/EventCard";
import { useSelector } from "react-redux";
import { useGetAlldataQuery } from "../../Redux/Apislice/AllDataHomescreen";
import Skeleton from "@mui/material/Skeleton";
import { FiArrowRight } from "react-icons/fi";
import { images } from "../image";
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
            EventMasterid: detail.EventMasterid,
            title: detail.EventName,
            price: detail.MIN_Price || 0,
            image: detail.EventMainImage,
            AddressLandMark: detail.AddressLandMark,
            TagName: detail.TagName,
            EventStartDate: detail.EventStartDate,
            UpcomingDate: detail.UpcomingDate,
            Ispremium: detail.IsPremium,
          }))
        )
        .filter(Boolean);

      setEvents(extractedEvents);
    }
  }, [data, cityName, limit]);

  if (!cityName) {
    return <Typography color="error">City not selected.</Typography>;
  }

  const renderErrorState = () => {
    // Only show if it's NOT a "city not found" scenario
    const isCityNotFound = error?.data?.title === "City Not Found in database";
    if (isCityNotFound) return null;

    return (
      <Box textAlign="center" mt={4}>
        <Box
          component="img"
          src={images.nofoundEvents}
          alt="Error Loading Events"
          sx={{
            width: "100%",
            maxWidth: { xs: 200, sm: 300, md: 350, lg: 400 },
            height: "auto",
            mx: "auto",
          }}
        />
        <Typography color="error" mt={2}>
          No events found for <strong>{selectedCity}</strong>.
        </Typography>
      </Box>
    );
  };

  return (
    <>
      <Box sx={{ mt: { xs: 3, md: 6 }, mb: { xs: 4, md: 8 } }}>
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
        {/* {isError && renderErrorState()}
        {!isLoading && allEvents.length === 0 && !isError && renderEmptyState()} */}
        <Grid
          container
          spacing={2}
          sx={{ mt: { xs: 0, md: 0 }, mb: { xs: 0, md: 2 } }}
          justifyContent="flex-start"
        >
          {isLoading ? (
            Array.from({ length: 8 }).map((_, idx) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={idx}>
                <Card sx={{ borderRadius: 2, boxShadow: 1 }}>
                  <Skeleton variant="rectangular" height={340} />
                  <CardContent className="custom-card-content">
                    <Skeleton height={24} width="80%" sx={{ mb: 1 }} />
                    <Skeleton height={20} width="60%" sx={{ mb: 1.5 }} />

                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      mt={1}
                    >
                      <Skeleton variant="text" width="40%" height={20} />
                      <Skeleton variant="text" width="30%" height={20} />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))
          ) : !isLoading && events.length === 0 ? (
            <Box textAlign="center" sx={{ width: "100%" }}>
              <Box
                component="img"
                src={images.nofoundEvents}
                alt="Error Loading Events"
                sx={{
                  width: "100%",
                  maxWidth: { xs: 200, sm: 300, md: 350, lg: 400 },
                  height: "auto",
                  mx: "auto",
                }}
              />
              <Typography
                variant="h6"
                sx={{ fontSize: { xs: "14px", sm: "16px", md: "18px" }, mt: 1 }}
                color="error.main"
              >
                No events available at the moment.
              </Typography>
            </Box>
          ) : (
            events
              .slice(0, 8)
              .map((event) => (
                <EventCard key={event.EventMasterid} data={event} />
              ))
          )}
        </Grid>

        {/* More Events Button */}
        <Box textAlign="center" mt={4} mb={4}>
          {!isLoading && events.length > 8 && (
            <Box
              component="button"
              onClick={() => navigate(`/explore?city=${cityName}`)}
              sx={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                px: 4,
                py: { xs: 1.5, md: 2},
                fontSize: "0.9rem",
                fontWeight: 600,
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
      </Box>
    </>
  );
}
