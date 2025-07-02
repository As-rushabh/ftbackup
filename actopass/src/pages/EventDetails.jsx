import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  Container,
  Stack,
  Typography,
  IconButton,
  Tooltip,
  Grid,
  Link,
  Paper,
  Avatar,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  DialogContent,
  DialogTitle,
  Dialog,
  Skeleton,
  Checkbox,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  CalendarMonth,
  AccessTime,
  Timelapse,
  People,
  Translate,
  Theaters,
  LocationOn,
  ThumbUp,
} from "@mui/icons-material";
import ListItemButton from "@mui/material/ListItemButton";
import { useSelector } from "react-redux";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import CloseIcon from "@mui/icons-material/Close";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { images } from "../component/image";
import TicketFeatureCard from "../component/EventDetails/TicketFeatureCard";
import { useGetEventsDetailsQuery } from "../Redux/Apislice/CityWiseSearch";
import ShareMenu from "../component/EventDetails/ShareMenu";
import parse from "html-react-parser";
import { convert } from "html-to-text";
import EventInfoCard from "../component/EventDetails/EventInfoCard";
import Artist_Organizer from "../component/EventDetails/Artist&Organizer";
import EventAccordion from "../component/EventDetails/EventAccordion";
import { TermsDialog } from "../component/EventDetails/TermsDialog";
import { NoteAccordion } from "../component/EventDetails/NoteAccordion";
import TicketOptionDialog from "../component/EventDetails/TicketOptionDialog";
import EventBooking from "../component/EventDetails/EventBooking";
import { useTrackVisitorMutation } from "../Redux/Apislice/visitorsTracking";
function EventChip({ icon, label }) {
  return (
    <Chip
      icon={icon}
      label={label}
      sx={{
        // backgroundColor: "#fff",
        backgroundColor: "#e9e9e9",
        fontWeight: 500,
      }}
    />
  );
}
function AboutEvent({ text }) {
  const plainText = convert(text || "", { wordwrap: false });

  return (
    <Box>
      <Typography
        variant="h6"
        fontWeight={600}
        gutterBottom
        // sx={{ fontFamily: "DM Sans, sans-serif" }}
      >
        Description
      </Typography>

      <Box
        component="div"
        sx={{
          whiteSpace: "pre-wrap",
          fontFamily: "DM Sans, sans-serif",
          fontSize: "1rem",
          letterSpacing: "normal",
          lineHeight: 1.5,
          backgroundRepeat: "no-repeat",
          boxSizing: "inherit",
        }}
      >
        {plainText || "Description not available"}
      </Box>
    </Box>
  );
}
export default function EventDetails() {
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 150);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // scroll effect start
  const theme = useTheme();
  const isMdOrLg = useMediaQuery(theme.breakpoints.up("md"));
  const [top, setTop] = useState(0);
  useEffect(() => {
    if (!isMdOrLg) {
      setTop(0);
      return;
    }
    const onScroll = () => {
      const scrollY = window.scrollY;
      setTop(scrollY > 100 ? 100 : scrollY);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMdOrLg]);
  // Scroll effect end

  // const { eventMasterId } = useParams();
  const location = useLocation();
  const { eventMasterId } = location.state || {};
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [openOption, setOption] = useState(false);
  const { data, isLoading } = useGetEventsDetailsQuery({ eventMasterId });
  const Eventmaster = data?.[0];

  const { DeviceUniqueId, DeviceType, IpAddress, Mobile_LoginId } = useSelector(
    (state) => state.tracking
  );
  const [trackVisitor] = useTrackVisitorMutation();
  const handleBookClick = () => {
    const { IsComoboBook, IsSessionPass, IsSingelDayBook } = Eventmaster || {};
    const enabledOptions = [
      IsSingelDayBook && "Single Day Pass",
      IsComoboBook && "Combo Pass",
      IsSessionPass && "Session Pass",
    ].filter(Boolean);
    if (enabledOptions.length === 1) {
      handleSelect(enabledOptions[0]);
    } else {
      setOption(true);
    }
  };
  useEffect(() => {
    if (!Eventmaster?.OrganizerLoginid) return;

    trackVisitor({
      EventMasterId: eventMasterId || 0,
      DeviceUniqueId,
      DeviceType,
      IpAddress,
      Mobile_LoginId,
      IsClickOnEvent: true,
      IsClickOnVenues: false,
      IsClickOnDateTime: false,
      IsClickOnTicketType: false,
      IsFinalBooking: true,
      OrganizerLoginId: Eventmaster.OrganizerLoginid || 0,
    });
  }, [
    Eventmaster,
    eventMasterId,
    DeviceUniqueId,
    DeviceType,
    IpAddress,
    Mobile_LoginId,
  ]);

  // const handleSelect = (option) => {
  //   navigate(`/event/${Eventmaster?.EventMasterid}/booking-flow`, {
  //     state: {
  //       selectedPass: option,
  //       eventData: buildEventData(),
  //     },
  //   });

  //   setOption(false);
  // };

  const buildEventData = () => ({
    OrganizerLoginid: Eventmaster?.OrganizerLoginid,
    EventId: Eventmaster?.EventMasterid,
    EventMasterid: Eventmaster?.EventMasterid,
    EventName: Eventmaster?.EventName,
    EventAddress: Eventmaster?.EventAddress,
    EventStartDate: Eventmaster?.EventStartDate,
    paymentObj: {
      paymentData: Eventmaster?.paymentData?.razorpay
        ? Eventmaster?.paymentData?.razorpay
        : Eventmaster?.paymentData?.phonepe,
    },
    questionForm: Eventmaster?.EventMasterQuestionShow,
    EventImage: Eventmaster?.EventMaster_multipleImage?.[0],
    ticketDayType: {
      IsSingelDayBook: Eventmaster?.IsSingelDayBook,
      IsComoboBook: Eventmaster?.IsComoboBook,
      IsSessionPass: Eventmaster?.IsSessionPass,
    },
    EventMasterQuestionShow: Eventmaster?.EventMasterQuestionShow,
  });
  const eventData = buildEventData();

  // const handleSelect = (option) => {
  //   navigate(`/event/${Eventmaster?.EventMasterid}/booking-flow`, {
  //     state: {
  //       selectedPass: option,
  //       eventData,
  //     },
  //   });
  //   setOption(false);
  // };
  const handleSelect = (option) => {
    navigate("/event/booking-flow", {
      state: {
        eventMasterId: Eventmaster?.EventMasterid,
        selectedPass: option,
        eventData,
      },
    });
    setOption(false);
  };
  
  if (isLoading || !Eventmaster) {
    return (
      <Container sx={{ py: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Skeleton variant="text" width="80%" height={40} />
            <Skeleton
              variant="rectangular"
              width="100%"
              height={360}
              sx={{ my: 2 }}
            />

            <Box display="flex" gap={1} flexWrap="wrap">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} variant="rounded" width={100} height={32} />
              ))}
            </Box>

            <Skeleton variant="text" width="60%" height={30} sx={{ mt: 3 }} />
            <Skeleton variant="text" width="100%" height={100} />
          </Grid>

          <Grid item xs={12} md={4}>
            <Skeleton variant="rectangular" height={300} />
            <Box mt={4}>
              <Skeleton variant="rounded" height={120} />
            </Box>
          </Grid>
        </Grid>
      </Container>
    );
  }

  const {
    EventName,
    EventMainImage,
    EventDescription,
    EventStartDate,
    EventEndDate,
    Event_Time_Duration,
    EventAddress,
    MapUrl,
    MoreInformation,
    EventDaysType,
    ArtistMaster,
    Organizer,
    TermsConditions,
    Note,
  } = Eventmaster;

  const text = EventDescription || "Description not available";

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };
  const handleToggle = () => setOpen(!open);

  const isCombo =
    Eventmaster.IsComoboBook === "true" ||
    Eventmaster.IsComoboBook === true ||
    Eventmaster.IsSessionPass === true ||
    Eventmaster.IsSessionPass === "true";

  return (
    <>
      {/* <Box
        maxWidth="100%"
        sx={{
          width: "100%",
          backgroundColor: "white",
          py: 3,
          position: "sticky",
          top: 0,
          zIndex: 11,
          boxShadow: "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px"
        }}
      >
        <Container sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography
            variant="h5"
            fontWeight={600}
            sx={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "100%",
              cursor: "pointer",
            }}
          >
            {EventName || "Event Name"}
          </Typography>
          <ShareMenu />
        </Container>
      </Box> */}

      {/* Name of Event */}
      <Box
        maxWidth="100%"
        sx={{
          width: "100%",
          backgroundColor: "white",
          py: 3,

          position: "sticky",
          top: 0,
          zIndex: 11,
          transition: "box-shadow 0.1s ease-in-out",
          boxShadow: scrolled
            ? "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px"
            : "none",
        }}
      >
        <Container
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            variant="h5"
            fontWeight={600}
            sx={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "100%",
              cursor: "pointer",
            }}
          >
            {EventName || "No Event Heading Found"}
          </Typography>
          <ShareMenu />
        </Container>
      </Box>

      <Container>
        <Grid container spacing={2}>
          {/* Title & Share Button */}
          {/* <Grid
            item
            size={{ xs: 12, md: 12, lg: 12 }}
            py={2}
            backgroundColor="white"
            // position="sticky"
            // top={0}
            // zIndex={11}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              sx={
                {
                  // position: "sticky",
                  // top: 40,
                  // boxShadow: 0,
                  // backgroundColor: "#fff",
                  // zIndex: 10,
                }
              }
            >
              <Tooltip
                title={EventName}
                placement="top"
                componentsProps={{
                  tooltip: {
                    sx: {
                      bgcolor: "#4a4a55",
                      color: "#f5f5f5",
                      fontSize: 14,
                      px: 2,
                      py: 1,
                      borderRadius: 1,
                    },
                  },
                }}
              >
                <Typography
                  variant="h5"
                  fontWeight={600}
                  sx={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: "100%",
                    cursor: "pointer",
                  }}
                >
                  {EventName || "Event Name"}
                </Typography>
              </Tooltip>

              <ShareMenu />
            </Box>
          </Grid> */}

          {/* Details Section New */}
          <Grid
            item
            size={{ xs: 12, md: 12, lg: 12 }}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              position: "relative",
              marginBottom: "40px",
            }}
          >
            {/* Left Side New */}
            <Grid
              item
              size={{ xs: 12, md: 8, lg: 8 }}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
              }}
            >
              {/* Event Image New */}
              <Grid item size={{ xs: 12, md: 5, lg: 5 }}>
                <Box
                  component="img"
                  src={EventMainImage || images.nofound}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = images.nofound;
                  }}
                  alt={EventName || "Event Image"}
                  sx={{
                    width: "100%",
                    // aspectRatio: "16 / 9",
                    objectFit: "contain",
                    borderRadius: 2,
                    // boxShadow: "rgb(141 141 141) -8px 8px 15px",
                  }}
                />
                {/* <Box
                  sx={{
                    width: "100%",
                    borderRadius: 2,
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={EventMainImage || images.defaultEventImage}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = images.defaultEventImage;
                    }}
                    alt={EventName || "Event Image"}
                    sx={{
                      width: "100%",
                      objectFit: "contain",
                      display: "block",
                      boxShadow: "rgb(141 141 141) -8px 8px 15px;",
                    }}
                  />
                </Box> */}
              </Grid>

              {/* Some Event Details New */}
              <Grid item size={{ xs: 12, md: 7, lg: 7 }}>
                {/* <Box display="table-caption" gap={1}>
                  <EventChip
                    icon={<CalendarMonthIcon />}
                    label={EventStartDate}
                  />
                  {EventDaysType !== "single" && EventEndDate && (
                    <EventChip
                      icon={<CompareArrowsIcon />}
                      label={EventEndDate}
                    />
                  )}
                  <EventChip
                    icon={<AccessTimeIcon />}
                    label={Event_Time_Duration}
                  />
                </Box>
                <EventBooking
                  Event_Time_Duration={Event_Time_Duration}
                  EventAddress={EventAddress}
                  MoreInformation={MoreInformation}
                  Eventmaster={Eventmaster}
                /> */}

                {/* <EventInfoCard
                  EventStartDate={EventStartDate}
                  EventEndDate={EventEndDate}
                  Event_Time_Duration={Event_Time_Duration}
                  EventAddress={EventAddress}
                  Eventmaster={Eventmaster}
                  EventDaysType={EventDaysType}
                  BookingOptions={{
                    IsSingelDayBook: Eventmaster?.IsSingelDayBook,
                    IsComoboBook: Eventmaster?.IsComoboBook,
                    IsSessionPass: Eventmaster?.IsSessionPass,
                  }}
                  onBookNowClick={handleBookClick}
                />
                <TicketOptionDialog
                  open={openOption}
                  onClose={() => setOption(false)}
                  onSelect={handleSelect}
                  eventMaster={Eventmaster}
                /> */}

                {/* <Box mt={0}>
                  <TicketFeatureCard />
                </Box> */}
              </Grid>

              {/* Like & Intresed New */}
              <Grid
                item
                size={{ xs: 12, md: 12, lg: 12 }}
                mt={4}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                }}
              >
                <Box sx={{ width: "100%" }}>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    flexWrap="wrap"
                    gap={2}
                  >
                    {Eventmaster?.TagMaster?.length > 0 && (
                      <Stack direction={{ xs: "row", md: "row" }} spacing={1}>
                        {Eventmaster.TagMaster.map((tag) => (
                          <Chip
                            key={tag.TagMasterId}
                            label={tag.TagName}
                            color="primary"
                            variant="outlined"
                          />
                        ))}
                      </Stack>
                    )}
                    {/* <Stack
                      direction={{ xs: "column", md: "row" }}
                      spacing={1}
                      alignItems="center"
                    >
                      <ThumbUp color="primary" />
                      <Typography>79.2k are interested</Typography>
                      <Button variant="outlined" size="small">
                        I'm Interested
                      </Button>
                    </Stack> */}
                  </Box>
                </Box>
              </Grid>

              {/* TIMING SECTION */}
              <Grid item size={{ xs: 12, md: 12, lg: 12 }}>
                <Box
                  display="flex"
                  gap={1}
                  flexWrap="wrap"
                  mt={4}
                  mb={2}
                  width="100%"
                >
                  <EventChip
                    icon={<CalendarMonthIcon />}
                    label={EventStartDate}
                  />

                  {EventDaysType !== "single" && EventEndDate && (
                    <EventChip
                      icon={<CompareArrowsIcon />}
                      label={EventEndDate}
                    />
                  )}

                  <EventChip
                    icon={<AccessTimeIcon />}
                    label={Event_Time_Duration}
                  />
                </Box>
              </Grid>

              {/* Event Description New */}
              <Grid
                item
                size={{ xs: 12, md: 12, lg: 12 }}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  mt: 1,
                }}
              >
                <AboutEvent
                  text={EventDescription || "Description not available"}
                  isExpanded={isExpanded}
                  toggleReadMore={toggleReadMore}
                />
              </Grid>

              {/* Artists & Organizers New */}
              <Grid
                item
                size={{ xs: 12, md: 12, lg: 12 }}
                mt={3}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                }}
              >
                {/* Render Artist_Organizer only if data exists */}
                {Organizer && ArtistMaster && (
                  <Artist_Organizer
                    Organizer={Organizer}
                    ArtistMaster={ArtistMaster}
                  />
                )}
              </Grid>

              {/* Terms & Condition New */}
              <Grid
                item
                size={{ xs: 12, md: 12, lg: 12 }}
                mt={3}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                }}
              >
                {/* Render Artist_Organizer only if data exists */}
                {TermsConditions && (
                  <Box
                    display="flex"
                    width="100%"
                    maxWidth="100% !important"
                    alignItems="center"
                    sx={{ cursor: "pointer" }}
                    onClick={handleToggle}
                    mt={0}
                    mb={2}
                  >
                    <Typography fontWeight={600} variant="h6">
                      Terms & Conditions
                    </Typography>
                    <ChevronRightIcon />
                  </Box>
                )}

                {/* Render the Dialog only if TermsConditions exists */}
                {TermsConditions && (
                  <Dialog
                    open={open}
                    onClose={handleToggle}
                    fullWidth
                    maxWidth="sm"
                    PaperProps={{
                      sx: {
                        borderRadius: 3,
                        p: 2,
                      },
                    }}
                    mt={2}
                  >
                    <TermsDialog
                      handleToggle={handleToggle}
                      TermsConditions={TermsConditions}
                    />
                  </Dialog>
                )}
              </Grid>

              {/* Note New */}
              <Grid
                item
                size={{ xs: 12, md: 12, lg: 12 }}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                }}
              >
                {/* Render the NoteAccordion only if Note exists */}
                {Note && <NoteAccordion Note={Note} />}
              </Grid>

              {/* Map New */}
              <Grid
                item
                size={{ xs: 12, md: 12, lg: 12 }}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                }}
              >
                <EventAccordion
                  EventAddress={EventAddress}
                  MapUrl={MapUrl}
                  media={Eventmaster?.EventMaster_Venu_multipleImage}
                />
              </Grid>
            </Grid>

            {/* Right Side New */}
            {/* <Grid item size={{ xs: 12, md: 4, lg: 4 }}>
              <Box sx={{ position: "sticky", top: 100, boxShadow: 0, backgroundColor: "#fff", zIndex: 10, transition: "top 0.5s", height: "max-content" }}>
                <EventInfoCard
                  EventStartDate={EventStartDate}
                  EventEndDate={EventEndDate}
                  Event_Time_Duration={Event_Time_Duration}
                  EventAddress={EventAddress}
                  Eventmaster={Eventmaster}
                  // MoreInformation={MoreInformation}
                  EventDaysType={EventDaysType}
                  BookingOptions={{
                    IsSingelDayBook: Eventmaster?.IsSingelDayBook,
                    IsComoboBook: Eventmaster?.IsComoboBook,
                    IsSessionPass: Eventmaster?.IsSessionPass,
                  }}
                  onBookNowClick={handleBookClick}
                />
                <TicketOptionDialog
                  open={openOption}
                  onClose={() => setOption(false)}
                  onSelect={handleSelect}
                  eventMaster={Eventmaster}
                />
                <Box mt={4}>
                  <TicketFeatureCard />
                </Box>
              </Box>
            </Grid> */}

            <Grid item size={{ xs: 12, md: 4, lg: 4 }}>
              <Box
                sx={{
                  position: "sticky",
                  top: isMdOrLg ? `${top}px` : 0,
                  boxShadow: 0,
                  backgroundColor: "#fff",
                  zIndex: 10,
                  transition: "top 0.5s",
                  height: "max-content",
                }}
              >
                {/* Your existing components */}
                {/* <EventInfoCard
                  EventStartDate={EventStartDate}
                  EventEndDate={EventEndDate}
                  Event_Time_Duration={Event_Time_Duration}
                  EventAddress={EventAddress}
                  Eventmaster={Eventmaster}
                  EventDaysType={EventDaysType}
                  BookingOptions={{
                    IsSingelDayBook: Eventmaster?.IsSingelDayBook,
                    IsComoboBook: Eventmaster?.IsComoboBook,
                    IsSessionPass: Eventmaster?.IsSessionPass,
                  }}
                  onBookNowClick={handleBookClick}
                /> */}
                <EventInfoCard
                  EventStartDate={EventStartDate}
                  EventEndDate={EventEndDate}
                  Event_Time_Duration={Event_Time_Duration}
                  EventAddress={EventAddress}
                  Eventmaster={Eventmaster}
                  MoreInformation={MoreInformation}
                  BookingOptions={{
                    IsSingelDayBook: Eventmaster?.IsSingelDayBook,
                    IsComoboBook: Eventmaster?.IsComoboBook,
                    IsSessionPass: Eventmaster?.IsSessionPass,
                  }}
                  onBookNowClick={handleBookClick}
                />
                <TicketOptionDialog
                  open={openOption}
                  onClose={() => setOption(false)}
                  onSelect={handleSelect}
                  eventMaster={Eventmaster}
                />
                <Box mt={4}>
                  <TicketFeatureCard />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Container>

      {/* Sticky Buy Button */}

      {/* <Grid item size={{ xs: 12, md: 12, lg: 12 }} sx={{ display: { xs: "block", sm: "block", md: "none", lg: "none" }, zIndex: 10, p: 0 }}>
        <Box sx={{ position: "fixed", bottom: 0, backgroundColor: "white", color: "black", p: 3 }}>
          <Button
            variant="contained"
            size="large"
            onClick={() => onBookNowClick=(handleBookClick)}
            sx={{
              backgroundColor: "#942FFA",
              "&:hover": {
                backgroundColor: "#7c27d3",
              },
            }}
          >
          { isCombo ? "onBookNowClick" : "Book Now" }
          </Button>
        </Box>
      </Grid> */}
    </>
  );
}
