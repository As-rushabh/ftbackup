import React, { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Container,
  Tooltip,
  Skeleton,
  Chip,
} from "@mui/material";
import { useGetwiseCityQuery } from "../Redux/Apislice/CityWiseSearch";
import { setCity } from "../Redux/Slice/citySlice";
import { Search } from "@mui/icons-material";
import CitySelector from "../component/CityBox/CityBox";
import { images } from "../component/image";


export default function Explore() {
  const locations = useLocation();
  const isExplorePage = locations.pathname === "/explore";
  const [openCitySelector, setOpenCitySelector] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const urlCity = queryParams.get("city");

  const selectedCity = useSelector((state) => state.city.selectedCity);
  const [page, setPage] = useState(1);
  const pageSize = 12;
  const [allEvents, setAllEvents] = useState([]);

  useEffect(() => {
    if (urlCity && urlCity !== selectedCity) {
      dispatch(setCity(urlCity));
    }
  }, [urlCity, selectedCity, dispatch]);

  const { data, isLoading, isFetching, isError, error } = useGetwiseCityQuery({
    city: selectedCity?.toLowerCase(),
    page,
    size: pageSize,
  });

  const events = data?.events || [];

  const totalRecords = data?.totalRecords || 0;

  const handleClick = (eventId) => {
    navigate(`/event/${eventId}`);
  };

  // Update allEvents state on data change
  useEffect(() => {
    if (data && !isError) {
      if (page === 1) {
        setAllEvents(events);
      } else {
        setAllEvents((prev) => [...prev, ...events]);
      }
    } else if (isError && page === 1) {
      setAllEvents([]);
    }
  }, [data, events, isError, page]);

  const handleScroll = useCallback(() => {
    const bottom =
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;

    if (bottom && !isFetching && allEvents.length < totalRecords) {
      setPage((prev) => prev + 1);
    }
  }, [isFetching, allEvents.length, totalRecords]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <Container>
      <Box mt={1}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h5" fontWeight="bold">
            Events in Your City
          </Typography>
          <Button
            variant="outlined"
            startIcon={<Search />}
            sx={{
              textTransform: "none",
              borderRadius: 5,
              padding: "5px 40px 5px 30px",
            }}
            onClick={() => setOpenCitySelector(true)}
          >
            <CitySelector
              open={openCitySelector}
              setOpen={setOpenCitySelector}
              selectedCity={selectedCity}
              isExplorePage={isExplorePage}
            />
          </Button>
        </Box>

        <Typography variant="body2" color="text.secondary" mb={2}>
          {selectedCity
            ? `${totalRecords} events found in ${selectedCity}`
            : "0 events found"}
        </Typography>

        {isError && (
          <Typography color="error" textAlign="center" mt={4}>
            Failed to load events.{" "}
            {error?.data?.message || "Please try again later."}
          </Typography>
        )}

        {!isLoading && allEvents.length === 0 && !isError && (
          <Typography color="text.secondary" textAlign="center" mt={4}>
            No events found for city <strong>{selectedCity}</strong>.
          </Typography>
        )}

        <Grid container spacing={2} mb={5}>
          {(isLoading ? Array.from({ length: pageSize }) : allEvents).map(
            (event, index) => (
              <Grid
                item
                size={{ xs: 12, md: 3, sm: 6 }}
                key={index}
                sx={{
                  border: "1px solid #dddddd",
                  borderRadius: "8px",
                  overflow: "hidden",
                  boxShadow:
                    "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.02)",
                    boxShadow: 4,
                  },
                }}
              >
                {isLoading ? (
                  <>
                    <Skeleton
                      variant="rectangular"
                      height={250}
                      // sx={{ borderRadius: 2 }}
                    />
                    <Skeleton width="80%" />
                    <Skeleton width="60%" />
                  </>
                ) : (
                  <Card
                    onClick={() => handleClick(event.EventMasterid)}
                    sx={{
                      width: "100%",
                      // borderRadius: 2,
                      overflow: "hidden",
                      boxShadow: "none",
                      // boxShadow: 1,
                      // backgroundColor: "#fff",
                      cursor: "pointer",
                      // transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      // "&:hover": {
                      //   transform: "scale(1.02)",
                      //   boxShadow: 4,
                      // },
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={event.EventMainImage || images.nofound}
                      alt={event.EventName}
                      sx={{
                        width: "100%",
                        height: "auto",
                        aspectRatio: "533 / 653",
                        objectFit: "fill",
                        // borderRadius: 2,
                      }}
                    />
                    <CardContent sx={{ padding: "16px 8px" }}>
                      {/* <Tooltip title={event.EventName}>
                        <Typography
                          fontWeight="bold"
                          noWrap
                          sx={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            maxWidth: "100%",
                            cursor: "default",
                          }}
                        >
                          {event.EventName}
                        </Typography>
                      </Tooltip> */}
                      <Tooltip title={event.EventName}>
                        <Typography
                          fontWeight="bold"
                          sx={{
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            maxWidth: "100%",
                            cursor: "default",
                          }}
                        >
                          {event.EventName}
                        </Typography>
                      </Tooltip>
                      <Box display="flex" gap={1} mt={1} mb={1}>
                        {event.TAGMASTERID?.split("/")
                          .slice(0, 3)
                          .map((tag, index) => (
                            <Chip
                              key={index}
                              label={tag.trim()}
                              variant="outlined"
                              scroll
                              size="small"
                              sx={{
                                fontSize: "12px",
                                fontWeight: 500,
                                borderRadius: "8px",
                                padding: "0 4px",
                              }}
                            />
                          ))}
                      </Box>

                      <Tooltip title={event.AddressLandMark}>
                        <Typography
                          fontWeight="bold"
                          sx={{
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            maxWidth: "100%",
                            cursor: "default",
                            fontWeight: 400,
                            fontSize: "14px",
                          }}
                        >
                          {event.AddressLandMark}
                        </Typography>
                      </Tooltip>
                      {/*  */}
                      {/* <Typography variant="body2" color="text.secondary">
                        {event.AddressLandMark}
                      </Typography> */}
                      {/*  */}
                      {/* <Typography variant="body2" color="text.secondary">
                        {event.AddressLandMark}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(event.UpcomingDate).toLocaleDateString()}
                      </Typography> */}
                    </CardContent>
                  </Card>
                )}
              </Grid>
            )
          )}
        </Grid>

        {isFetching && page > 1 && (
          <Box textAlign="center" mb={4}>
            <Skeleton height={250} sx={{ borderRadius: 2 }} />
            <Skeleton width="40%" />
            <Skeleton width="30%" />
          </Box>
        )}
      </Box>
    </Container>
  );
}
