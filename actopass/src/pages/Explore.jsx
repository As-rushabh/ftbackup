import React, { useState, useEffect, useCallback, useMemo } from "react";
import PropTypes from "prop-types";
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
  Divider,
  Chip,
} from "@mui/material";
import { useGetwiseCityQuery } from "../Redux/Apislice/CityWiseSearch";
import { setCity } from "../Redux/Slice/citySlice";
import { Search } from "@mui/icons-material";
import CitySelector from "../component/CityBox/CityBox";
import { images } from "../component/image";

// Constants
const PAGE_SIZE = 12;
const INITIAL_PAGE = 1;

// Styles
const styles = {
  gridItem: {
    border: "1px solid #dddddd",
    borderRadius: "8px",
    overflow: "hidden",
    marginTop: "16px",
    boxShadow:
      "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    "&:hover": {
      transform: "scale(1.02)",
      boxShadow: 4,
    },
  },
  card: {
    width: "100%",
    overflow: "hidden",
    boxShadow: "none",
    cursor: "pointer",
  },
  cardMedia: {
    width: "100%",
    height: "auto",
    aspectRatio: "533 / 653",
    objectFit: "fill",
  },
  eventName: {
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%",
    cursor: "default",
    fontWeight: "bold",
  },
  tagsContainer: {
    display: "flex",
    gap: 1,
    mt: 1,
    mb: 1,
  },
  tag: {
    fontSize: "12px",
    fontWeight: 500,
    borderRadius: "8px",
    padding: "0 4px",
  },
  address: {
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%",
    cursor: "default",
    fontWeight: 400,
    fontSize: "14px",
  },
};

// EventCard Component
const EventCard = React.memo(({ event, isLoading, onClick }) => {
  if (isLoading) {
    return (
      <>
        <Card sx={{ borderRadius: 2, boxShadow: 1 }}>
          <Skeleton variant="rectangular" height={250} animation="wave" />
          <CardContent sx={{ padding: "16px 8px" }}>
            <Skeleton variant="text" height={80} width="80%" animation="wave" />
            <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
              <Skeleton
                variant="rounded"
                width={50}
                height={24}
                animation="wave"
              />
              <Skeleton
                variant="rounded"
                width={50}
                height={24}
                animation="wave"  
              />
              <Skeleton
                variant="rounded"
                width={50}
                height={24}
                animation="wave"
              />
            </Box>
            <Skeleton
              variant="text"
              height={20}
              width="60%"
              animation="wave"
              sx={{ mt: 1 }}
            />
          </CardContent>
        </Card>
      </>
    );
  }
  if (!event) {
    return null;
  }
  return (
    <Card
      onClick={() => {
        if (event?.EventMasterid) onClick(event.EventMasterid);
      }}
      sx={styles.card}
    >
      <CardMedia
        component="img"
        image={event.EventMainImage || images.nofound}
        onError={(e) => (e.target.src = images.nofound)}
        alt={event.EventName}
        sx={styles.cardMedia}
      />
      <CardContent sx={{ padding: "16px 8px" }}>
        <Tooltip title={event.EventName}>
          <Typography sx={styles.eventName}>{event.EventName}</Typography>
        </Tooltip>
        <Box sx={styles.tagsContainer}>
          {event.TAGMASTERID?.split("/")
            .slice(0, 3)
            .map((tag, index) => (
              <Chip
                key={index}
                label={tag.trim()}
                variant="outlined"
                size="small"
                sx={styles.tag}
              />
            ))}
        </Box>
        <Tooltip title={event.AddressLandMark}>
          <Typography sx={styles.address}>{event.AddressLandMark}</Typography>
        </Tooltip>
      </CardContent>
    </Card>
  );
});

EventCard.propTypes = {
  event: PropTypes.object,
  isLoading: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};

// Main Component
const Explore = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search]
  );

  // State
  const [openCitySelector, setOpenCitySelector] = useState(false);
  const [page, setPage] = useState(INITIAL_PAGE);
  const [allEvents, setAllEvents] = useState([]);

  // Selectors
  const selectedCity = useSelector((state) => state.city.selectedCity);
  const urlCity = queryParams.get("city");
  const isExplorePage = location.pathname === "/explore";

  // API Query
  const { data, isLoading, isFetching, isError, error } = useGetwiseCityQuery({
    city: selectedCity?.toLowerCase(),
    page,
    size: PAGE_SIZE,
  });

  // Derived values
  const events = useMemo(() => data?.events || [], [data]);
  const totalRecords = useMemo(() => data?.totalRecords || 0, [data]);
  const hasMore = useMemo(
    () => allEvents.length < totalRecords,
    [allEvents.length, totalRecords]
  );

  // Handlers
  const handleClick = useCallback(
    (EventMasterid) => {
      if (EventMasterid) {
        navigate(`/event/${EventMasterid}`);
      } else {
        console.warn("Invalid EventMasterid:", EventMasterid);
      }
    },
    [navigate]
  );

  const handleScroll = useCallback(() => {
    const bottom =
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;

    if (bottom && !isFetching && hasMore) {
      setPage((prev) => prev + 1);
    }
  }, [isFetching, hasMore]);

  // Effects
  useEffect(() => {
    if (urlCity && urlCity !== selectedCity) {
      dispatch(setCity(urlCity));
      setAllEvents([]);
      setPage(INITIAL_PAGE);
    }
  }, [urlCity, selectedCity, dispatch]);
  useEffect(() => {
    if (data && !isError) {
      setAllEvents((prev) =>
        page === INITIAL_PAGE ? events : [...prev, ...events]
      );
    } else if (isError && page === INITIAL_PAGE) {
      setAllEvents([]);
    }
  }, [data, events, isError, page]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Render helpers
  // const renderErrorState = () => (
  //   <Typography color="error" textAlign="center" mt={4}>
  //     Failed to load events. {error?.data?.title || "Please try again later."}
  //   </Typography>
  // );

  // const renderEmptyState = () => (
  //   <Typography color="text.secondary" textAlign="center" mt={4}>
  //     No events found for city <strong>{selectedCity}</strong>.
  //   </Typography>
  // );
  const renderEmptyState = () => (
    <Box textAlign="center" mt={4}>
      <Box
        component="img"
        src={images.nofoundEvents}
        alt="No Events Found"
        sx={{ width: "100%", maxWidth: 350, mx: "auto" }}
      />
      <Typography color="text.secondary" mt={2}>
        No events found for <strong>{selectedCity}</strong>.
      </Typography>
    </Box>
  );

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
          sx={{ width: "100%", maxWidth: 350, mx: "auto" }}
        />
        <Typography color="error" mt={2}>
          No events found for <strong>{selectedCity}</strong>.
        </Typography>
      </Box>
    );
  };

  const renderLoadingIndicator = () => (
    <Box textAlign="center" mb={4}>
      <Skeleton height={250} sx={{ borderRadius: 2 }} />
      <Skeleton width="40%" />
      <Skeleton width="30%" />
    </Box>
  );

  return (
    <Container>
      <Box mt={3}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h5" fontWeight="bold">
            Events in Your City
          </Typography>

          {/* <Box sx={{ position: "relative" }}>
            <Box
              onClick={() => setOpenCitySelector(true)}
              sx={{
                border: "1px solid #ccc",
                borderRadius: 3,
                padding: "0px 16px 0px 0px",
                display: "flex",
                alignItems: "center",
                gap: 1,
                cursor: "pointer",
                width: "fit-content",
                bgcolor: "#fff",
                "&:hover": { borderColor: "#999" },
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#a78ffc",
                  padding: "5px 5px 0px 8px",
                  borderRadius: "10px 0px 0 10px",
                  cursor: "default",
                }}
              >
                <Search sx={{ color: "#ffffff", fontSize: "1.5rem" }} />
              </Box>

         
              <Box>
                <CitySelector
                  open={openCitySelector}
                  setOpen={setOpenCitySelector}
                  selectedCity={selectedCity}
                  isExplorePage={isExplorePage}
                />
              </Box>
            </Box>
          </Box> */}
        </Box>
        <Divider sx={{ borderBottom: "1px solid #e0e0e0", mb: 2 }} />
        <Typography variant="body2" color="text.secondary" mb={2}>
          {!isLoading && !isError && selectedCity
            ? `${totalRecords} events found in ${selectedCity}`
            : "0 events found"}
        </Typography>

        {isError && renderErrorState()}
        {!isLoading && allEvents.length === 0 && !isError && renderEmptyState()}
        {/* {isError}
        {!isLoading && allEvents.length === 0 && !isError} */}
        <Grid container spacing={2} mb={5}>
          {(isLoading
            ? Array.from({ length: PAGE_SIZE })
            : allEvents.filter(Boolean)
          ).map((event, index) => (
            <Grid
              item
              size={{ xs: 12, sm: 6, md: 3 }}
              key={index}
              sx={styles.gridItem}
            >
              <EventCard
                event={event}
                isLoading={isLoading}
                onClick={handleClick}
              />
            </Grid>
          ))}
        </Grid>

        {isFetching && page > INITIAL_PAGE && renderLoadingIndicator()}
      </Box>
    </Container>
  );
};

export default Explore;
