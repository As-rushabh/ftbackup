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
  Stack,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { theme } from "../utils/Fonts";
import { MdCurrencyRupee, MdLocationOn } from "react-icons/md";
import { useGetwiseCityQuery } from "../Redux/Apislice/CityWiseSearch";
import { setCity } from "../Redux/Slice/citySlice";
import { parse, format } from "date-fns";
import { Search } from "@mui/icons-material";
import CitySelector from "../component/CityBox/CityBox";
import { images } from "../component/image";

// Constants
const PAGE_SIZE = 12;
const INITIAL_PAGE = 1;

// Styles

const styles = {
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

  gridItem: {
    // border: "1px solid #eee",
    borderRadius: "12px",
    overflow: "hidden",
    // marginTop: "16px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.08)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
    "&:hover": {
      transform: "scale(1.015)",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1), 0 6px 20px rgba(0,0,0,0.1)",
    },
    border: "1px solid #e8acfbff",
  },
  card: {
    width: "100%",
    overflow: "hidden",
    boxShadow: "none",
    cursor: "pointer",
    backgroundColor: "#fff",
  },
  cardMedia: {
    width: "100%",
    height: "auto",
    // aspectRatio: "4 / 5",
    objectFit: "cover",
    borderBottom: "1px solid #eee",
  },

  eventName: {
    // fontSize: "1rem",
    fontWeight: 500,
    // color: theme.palette.primary.main,
    display: "-webkit-box",
    WebkitLineClamp: 1,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
    cursor: "default",
    lineHeight: 1.4,
    // mb: 1,
  },
  address: {
    display: "flex",
    alignItems: "center",
    color: theme.palette.text.secondary,
    fontSize: "0.85rem",
    mb: 1,
    "@media (max-width:500px)": {
      display: "none",
    },
  },
  price: {
    fontWeight: 500,
    // fontSize: "0.95rem",
    color: theme.palette.text.primary,
  },
  dateTime: {
    fontWeight: 500,
    // fontSize: "0.85rem",
    color: theme.palette.text.primary,
  },
};
// Skeleton for loading state
const EventCardSkeleton = () => {
  return (
    <Card sx={{ borderRadius: 2, overflow: "hidden", boxShadow: 1 }}>
      {/* Image placeholder */}
      <Skeleton
        variant="rectangular"
        height={220}
        animation="wave"
        sx={{ borderBottom: "1px solid #eee" }}
      />

      {/* Card Content */}
      <CardContent sx={{ p: { xs: "10px !important", md: "16px !important" } }}>
        {/* Event name */}
        <Skeleton
          variant="text"
          width="70%"
          height={28}
          animation="wave"
          sx={{ mb: 1 }}
        />

        {/* Address / Location */}
        <Skeleton
          variant="text"
          width="50%"
          height={20}
          animation="wave"
          sx={{ mb: 2 }}
        />

        {/* Price & Date */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Skeleton variant="text" width="30%" height={24} animation="wave" />
          <Skeleton variant="text" width="40%" height={20} animation="wave" />
        </Stack>
      </CardContent>
    </Card>
  );
};

// EventCard Component
const EventCard = React.memo(({ event, isLoading, onClick }) => {
  if (isLoading) {
    return (
      <>
        <Card sx={{ borderRadius: 2, overflow: "hidden", boxShadow: 1 }}>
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
      </>
    );
  }
  if (!event) {
    return null;
  }
  const rawDate = event?.EventStartDate?.trim();
  const cleanedDateStr = rawDate?.replace(/\s+/g, " ");

  const parsedDate = parse(cleanedDateStr, "MMM d yyyy h:mmaaa", new Date());

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const shortFormat = !isNaN(parsedDate)
    ? format(parsedDate, "dd MMM yyyy")
    : "Coming Soon";

  const navigate = useNavigate();
  return (
    <Card
      onClick={() => {
        if (event?.EventMasterid) {
          event.IsPremium
            ? navigate(`/navratri/${event.EventMasterid}`)
            : navigate(`/event/${event.EventMasterid}`);
        }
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
      <CardContent sx={{ p: { xs: "10px !important", md: "16px !important" } }}>
        <Tooltip title={event.EventName}>
          <Typography
            variant={isMobile ? "subtitle2" : "subtitle1"}
            sx={styles.eventName}
          >
            {event.EventName}
          </Typography>
        </Tooltip>
        {/* <Box sx={styles.tagsContainer}>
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
        </Box> */}

        {/* old code for address */}
        {/* <Tooltip title={event.AddressLandMark}>
          <Typography variant="body2" sx={styles.address}>
            <MdLocationOn style={{ marginRight: 4 }} />
            {event.AddressLandMark}
          </Typography>
        </Tooltip> */}

        {/* Commented location */}
        {/* <Tooltip title={event.AddressLandMark}>
          <Typography
            variant="body2"
            component="div"
            sx={{
              ...styles.address,
              display: "flex",
              alignItems: "center",
              maxWidth: 200,
            }}
          >
            <Box sx={{ flexShrink: 0, mr: 0.5 }}>
              <MdLocationOn />
            </Box>
            <Box
              // variant="body1"
              // component="span"
              sx={{
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                display: "block",
                flexGrow: 1,
                mb: "3px",
              }}
            >
              {event.AddressLandMark}
            </Box>
          </Typography>
        </Tooltip> */}

        <Stack
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: { xs: "baseline", md: "center" },
            flexDirection: { xs: "column", md: "row" },
            justifyContent: { xs: "center", md: "space-between" },
          }}
          mt={{ sm: 0, md: 1 }}
        >
          <Stack
            // variant="body2"
            direction="row"
            alignItems="center"
            spacing={0.5}
          >
            <Typography variant="body1" sx={styles.price}>
              <b>Rs. {event.MinumPrice}</b>
            </Typography>
          </Stack>

          <Typography variant="body2" sx={styles.dateTime}>
            {shortFormat}
          </Typography>
        </Stack>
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
  // useEffect(() => {
  //   if (urlCity && urlCity !== selectedCity) {
  //     dispatch(setCity(urlCity));
  //     setAllEvents([]);
  //     setPage(INITIAL_PAGE);
  //   }
  //   if (urlCity) {
  //     dispatch(setCity(urlCity));
  //     setAllEvents([]);
  //     setPage(INITIAL_PAGE);
  //   }
  // }, [urlCity, selectedCity, dispatch]);
  useEffect(() => {
    setAllEvents([]);
    setPage(INITIAL_PAGE);
  }, [selectedCity]);

  // useEffect(() => {
  //   if (data && !isError) {
  //     setAllEvents((prev) =>
  //       page === INITIAL_PAGE ? events : [...prev, ...events]
  //     );
  //   } else if (isError && page === INITIAL_PAGE) {
  //     setAllEvents([]);
  //   }
  //   if (!isError) {
  //     if (page === INITIAL_PAGE) {
  //       setAllEvents(events);
  //     } else {
  //       setAllEvents((prev) => [...prev, ...events]);
  //     }
  //   } else {
  //     setAllEvents([]);
  //   }
  // }, [data, events, isError, page]);
  useEffect(() => {
    if (data && !isError) {
      if (page === INITIAL_PAGE) {
        setAllEvents(events);
      } else {
        setAllEvents((prev) => {
          const newEvents = events.filter(
            (ev) => !prev.some((p) => p.EventMasterid === ev.EventMasterid)
          );
          return [...prev, ...newEvents];
        });
      }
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
        alt="Error Loading Events"
        sx={{
          width: "100%",
          maxWidth: { xs: 200, sm: 300, md: 350, lg: 400 },
          height: "auto",
          mx: "auto",
        }}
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

  const renderLoadingIndicator = () => (
    <Box textAlign="center" mb={4}>
      <Skeleton height={250} sx={{ borderRadius: 2 }} />
      <Skeleton width="40%" />
      <Skeleton width="30%" />
    </Box>
  );

  return (
    <Container>
      <Box mt={4}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h5" fontWeight="bold" color="text.primary">
            Events in {selectedCity || "Your City"}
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
        <Typography variant="body1" color="text.secondary" mb={2}>
          {!isLoading && !isError && selectedCity
            ? `${totalRecords} events found in ${selectedCity}`
            : "0 events found"}
        </Typography>

        {isError && renderErrorState()}

        {!isLoading &&
          !isFetching &&
          allEvents.length === 0 &&
          !isError &&
          renderEmptyState()}
        {/* {isError}
        {!isLoading && allEvents.length === 0 && !isError} */}
        <Grid container spacing={2} mb={5}>
          {(isLoading
            ? Array.from({ length: PAGE_SIZE })
            : allEvents.filter(Boolean)
          ).map((event, index) => (
            <Grid
              size={{ xs: 6, sm: 6, md: 3 }}
              key={index}
              sx={styles.gridItem}
            >
              {isLoading ? (
                <EventCardSkeleton />
              ) : (
                <EventCard
                  event={event}
                  isLoading={false}
                  onClick={handleClick}
                />
              )}
            </Grid>
          ))}
        </Grid>

        {isFetching && page > INITIAL_PAGE && renderLoadingIndicator()}
      </Box>
    </Container>
  );
};

export default Explore;
