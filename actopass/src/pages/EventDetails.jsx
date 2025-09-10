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
  Divider,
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
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { setTrackingId } from "../Redux/Slice/trackingSlice";
import { useDispatch } from "react-redux";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { setBookingFlowData } from "../Redux/Slice/bookingSlice";
import EventMediaSlider from "../component/EventDetails/EventMediaSlider";
import { trackEvent } from "../utils/facebook";
function EventChip({ icon, label }) {
  return (
    <Chip
      icon={icon}
      label={label}
      sx={{
        backgroundColor: "#e9e9e9",
        fontWeight: 500,
      }}
    />
  );
}
// Old AboutEvent component

// function AboutEvent({ text }) {
//   const plainText = convert(text || "", { wordwrap: false });

//   return (
//     <Box>
//       <Typography variant="h6" fontWeight={600} gutterBottom>
//         Description
//       </Typography>

//       <Typography
//         component="div"
//         variant="body2"
//         sx={{
//           whiteSpace: "pre-wrap",
//           fontSize: "1rem",
//           letterSpacing: "normal",
//           lineHeight: 1.5,
//           backgroundRepeat: "no-repeat",
//           boxSizing: "inherit",
//         }}
//       >
//         {plainText || "Description not available"}
//       </Typography>
//     </Box>
//   );
// }

// New AboutEvent component with HTML parsing
function AboutEvent({ text }) {
  return (
    <Box>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Description
      </Typography>

      <Typography
        component="div"
        variant="body2"
        sx={{
          whiteSpace: "normal", // Allow HTML content to wrap properly
          fontSize: "1rem",
          letterSpacing: "normal",
          lineHeight: 1.5,
          backgroundRepeat: "no-repeat",
          boxSizing: "inherit",
        }}
        dangerouslySetInnerHTML={{
          __html: text || "Description not available",
        }}
      />
    </Box>
  );
}

export default function EventDetails() {
  const themes = useTheme();
  const isMobile = useMediaQuery(themes.breakpoints.down("sm"));

  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  React.useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 150);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const { eventMasterId } = useParams();
  const [clickedAdd, setClickedAdd] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [openOption, setOption] = useState(false);
  const { data, isLoading } = useGetEventsDetailsQuery({ eventMasterId });
  const Eventmaster = data?.[0];
  const { CityName, MinumPrice } = Eventmaster || {};
  const dispatch = useDispatch();
  const { DeviceUniqueId, DeviceType, IpAddress, Mobile_LoginId } = useSelector(
    (state) => state.tracking
  );
  const [trackVisitor] = useTrackVisitorMutation();
  const { EventName } = Eventmaster || {};
  const handleBookClick = (eventData) => {
    const {
      IsComoboBook,
      IsSessionPass,
      IsSingelDayBook,
      EventName,
      EventMasterid,
      MinumPrice,
    } = eventData || {};

    const enabledOptions = [
      IsSingelDayBook && "Single Day Pass",
      IsComoboBook && "Combo Pass",
      IsSessionPass && "Session Pass",
    ].filter(Boolean);

    if (enabledOptions.length === 1) {
      const selected = enabledOptions[0];
      handleSelect(selected);
      setClickedAdd(true);
    } else {
      setOption(true);
    }
  };
  // facebook init pixel
  useEffect(() => {
    if (!clickedAdd) return;

    if (selectedOption && EventName && eventMasterId) {
      trackEvent("AddToCart", {
        content_category: "Event Booking",
        content_ids: [eventMasterId],
        content_name: EventName,
        ticket_type: selectedOption,
        value: Number(MinumPrice) || 0,
        currency: "INR",
        content_type: "product",
        ...(user?.FullName && { user_name: user.FullName }),
        ...(user?.Email && { email: user.Email }),
        ...(user?.MobileNo && { mobile: user.MobileNo }),
      });
    }

    setClickedAdd(false);
  }, [clickedAdd]);

  useEffect(() => {
    if (!Eventmaster?.OrganizerLoginid) return;

    const payload = {
      EventMasterId: eventMasterId,
      DeviceUniqueId,
      DeviceType,
      IpAddress,
      Mobile_LoginId,
      IsClickOnEvent: true,
      IsNewCustomer: user?.IsNewCustomer,
      IsClickOnVenues: false,
      IsClickOnDateTime: false,
      IsClickOnTicketType: false,
      IsClickOnCheckout: false,
      IsFinalBooking: false,
      OrganizerLoginId: Eventmaster.OrganizerLoginid,
      ChangeAPI: 2,
    };

    trackVisitor(payload)
      .unwrap()
      .then((res) => {
        if (res?.id) {
          dispatch(setTrackingId(res.id));
        }
      })
      .catch((err) => {
        console.error("Visitor tracking failed:", err);
      });
  }, [
    Eventmaster?.OrganizerLoginid,
    eventMasterId,
    DeviceUniqueId,
    DeviceType,
    IpAddress,
    Mobile_LoginId,
  ]);

  // facebook init pixel
  const trackViewContent = () => {
    if (!eventMasterId || !EventName) return;
    trackEvent("ViewContent", {
      content_ids: [eventMasterId],
      content_name: EventName,
      content_type: "product",
    });
  };

  // fire once when event data is ready
  useEffect(() => {
    if (EventName) {
      trackViewContent();
    }
  }, [EventName]);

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
    EventImage: Eventmaster?.EventMainImage,
    ticketDayType: {
      IsSingelDayBook: Eventmaster?.IsSingelDayBook,
      IsComoboBook: Eventmaster?.IsComoboBook,
      IsSessionPass: Eventmaster?.IsSessionPass,
    },
    EventMasterQuestionShow: Eventmaster?.EventMasterQuestionShow,
    PaymentGatWayType: Eventmaster?.PaymentGatWayType,
    PhonepeDetails: Eventmaster?.PhonepeDetails,
    RozarPayDetails: Eventmaster?.RozarPayDetails,
  });
  const eventData = buildEventData();

  const handleSelect = (option) => {
    setSelectedOption(option);
    const eventData = {
      ...buildEventData(),
      selectedPass: option,
    };
    dispatch(setBookingFlowData({ eventData, selectedPass: option }));
    navigate(`/event/${Eventmaster?.EventMasterid}/booking-flow`, {
      state: { selectedPass: option, eventData },
    });

    setOption(false);
  };

  if (isLoading || !Eventmaster) {
    return (
      <Container sx={{ py: 4 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 8 }}>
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

          <Grid size={{ xs: 12, md: 4 }}>
            <Skeleton variant="rectangular" height={300} />
            <Box mt={4}>
              <Skeleton variant="rounded" height={300} />
            </Box>
          </Grid>
        </Grid>
      </Container>
    );
  }

  const {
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
    EventMaster_multipleImage,
    PaymentGatWayType,
    PhonepeDetails,
    RozarPayDetails,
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
      {/* Name of Event */}
      <Box
        maxWidth="100%"
        sx={{
          width: "100%",
          backgroundColor: "white",
          py: 1.5,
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
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          {/* LEFT: Back Button (Mobile) + Title */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              minWidth: 0,
              flex: 1,
            }}
          >
            {/* ✅ Show Back Button Only on Mobile */}
            {isMobile && (
              <IconButton
                onClick={() => navigate(-1)}
                size="small"
                sx={{
                  bgcolor: "#f5f5f5",
                  borderRadius: "50%",
                  boxShadow: "0px 1px 3px rgba(0,0,0,0.2)",
                }}
              >
                <ArrowBackIcon fontSize="small" />
              </IconButton>
            )}

            {/* Title */}
            <Typography
              variant="h6"
              fontWeight={600}
              sx={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: "100%",
                color: "text.primary",
              }}
            >
              {Eventmaster?.EventName || "No Event Title Found"}
            </Typography>
          </Box>

          {/* RIGHT: Share Icon */}
          <ShareMenu />
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Left Section */}
          <Grid size={{ xs: 12, md: 8 }} sx={{ mb: 3 }}>
            <Grid container spacing={3}>
              {/* Event Image */}
              <Grid size={{ xs: 12, md: 5 }}>
                {/* <Box
                  component="img"
                  src={EventMainImage || images.nofound}
                  alt={EventName || "Event Image"}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = images.nofound;
                  }}
                  sx={{
                    aspectRatio: "3 / 4",
                    objectFit: "cover",
                    borderRadius: 2,
                    width: "100%",
                    borderBottom: "1px solid #eee",
                    display: "block",
                  }}
                /> */}
                <EventMediaSlider media={EventMaster_multipleImage} />
              </Grid>

              {/* Event Info */}
              <Grid size={{ xs: 12, md: 7 }}>
                <Stack spacing={2}>
                  {/* Event Name */}
                  <Typography variant="h5" fontWeight={700}>
                    {EventName || "Event Name"}
                  </Typography>

                  {/* Sub-details Compact Layout */}
                  <Stack spacing={1.5}>
                    {/* City & Venue */}
                    {(CityName || EventAddress) && (
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        my={2}
                        sx={{ flexWrap: "wrap" }}
                      >
                        {/* <LocationOnIcon fontSize="small" color="action" /> */}

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {CityName}
                          {CityName && EventAddress ? " • " : ""}
                          {EventAddress || "Venue info unavailable"}
                        </Typography>
                      </Stack>
                    )}

                    {/* More Information + Timing (combined in a single row feel) */}
                    <Stack
                      direction="row"
                      rowGap={1}
                      columnGap={1}
                      flexWrap="wrap"
                      my={2}
                    >
                      {/* More Info Pills */}
                      {MoreInformation?.length > 0 &&
                        MoreInformation.map((info) => (
                          <Stack
                            key={info.MoreInformationid}
                            direction="row"
                            alignItems="center"
                            spacing={0.6}
                            sx={{
                              backgroundColor: "#f9fafb",
                              px: 1.4,
                              py: 0.5,
                              borderRadius: "999px",
                              boxShadow: "inset 0 0 0 1px #e2e8f0",
                            }}
                          >
                            {info.IconImagePath && (
                              <Box
                                component="img"
                                src={info.IconImagePath}
                                alt={info.DeatilsMoreInfo}
                                sx={{
                                  width: 16,
                                  height: 16,
                                  objectFit: "contain",
                                }}
                              />
                            )}
                            <Typography
                              variant="caption"
                              sx={{ color: "#1e293b", fontWeight: 500 }}
                            >
                              {info.DeatilsMoreInfo}
                            </Typography>
                          </Stack>
                        ))}
                    </Stack>
                    <Stack direction="row" spacing={1} flexWrap="wrap" my={2}>
                      {/* Event Date Chip */}
                      {(EventStartDate || EventEndDate) && (
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={0.8}
                          sx={{
                            backgroundColor: "#f3f4f6",
                            px: 1.4,
                            py: 0.5,
                            borderRadius: "999px",
                          }}
                        >
                          <CalendarMonthIcon
                            sx={{ fontSize: 18, color: "#a5a5a5" }}
                          />
                          <Typography
                            variant="caption"
                            fontWeight={500}
                            sx={{ color: "#1e293b" }}
                          >
                            {EventDaysType === "single" || !EventEndDate
                              ? EventStartDate
                              : `${EventStartDate} - ${EventEndDate}`}
                          </Typography>
                        </Stack>
                      )}

                      {/* Duration Chip */}
                      {Event_Time_Duration && (
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={0.8}
                          sx={{
                            backgroundColor: "#f3f4f6",
                            px: 1.4,
                            py: 0.5,
                            borderRadius: "999px",
                          }}
                        >
                          <AccessTimeIcon
                            sx={{ fontSize: 18, color: "#a5a5a5" }}
                          />
                          <Typography
                            variant="caption"
                            fontWeight={500}
                            sx={{ color: "#1e293b" }}
                          >
                            {Event_Time_Duration}
                          </Typography>
                        </Stack>
                      )}
                    </Stack>
                  </Stack>
                </Stack>
              </Grid>

              {/* Tags */}
              {Eventmaster?.TagMaster?.length > 0 && (
                <Grid size={{ xs: 12 }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    useFlexGap
                    flexWrap="wrap"
                    sx={{
                      mt: { xs: 1, md: 0 },
                      mb: { xs: 1, md: 0 },
                    }}
                  >
                    {Eventmaster.TagMaster.map((tag) => (
                      <Chip
                        key={tag.TagMasterId}
                        label={tag.TagName}
                        sx={{
                          backgroundColor: "#f4edff",
                          color: "#7c27d3",
                          fontWeight: 500,
                          fontSize: { xs: "12px", md: "13px" },
                          px: 1.5,
                          py: 0.5,
                          borderRadius: "6px",
                        }}
                      />
                    ))}
                  </Stack>
                </Grid>
              )}

              {/* Description */}
              <Grid size={{ xs: 12 }}>
                <AboutEvent
                  text={EventDescription || "Description not available"}
                  isExpanded={isExpanded}
                  toggleReadMore={toggleReadMore}
                />
              </Grid>

              {/* Venue Info & Map */}
              <Grid size={{ xs: 12 }}>
                <EventAccordion
                  EventAddress={EventAddress}
                  MapUrl={MapUrl}
                  media={Eventmaster?.EventMaster_Venu_multipleImage}
                />
              </Grid>

              {/* Artist & Organizer */}
              {Organizer && ArtistMaster && (
                <Grid size={{ xs: 12 }}>
                  <Artist_Organizer
                    Organizer={Organizer}
                    ArtistMaster={ArtistMaster}
                  />
                </Grid>
              )}

              {/* Terms & Conditions */}
              {TermsConditions && (
                <Grid size={{ xs: 12 }}>
                  <Box
                    display="flex"
                    alignItems="center"
                    sx={{ cursor: "pointer" }}
                    onClick={handleToggle}
                    p={0}
                  >
                    <Typography fontWeight={600} variant="h6" m={0}>
                      Terms & Conditions
                    </Typography>
                    <ChevronRightIcon />
                  </Box>

                  <Dialog
                    open={open}
                    onClose={handleToggle}
                    fullWidth
                    maxWidth="sm"
                    PaperProps={{
                      sx: {
                        borderRadius: 3,
                        p: 3,
                      },
                    }}
                  >
                    <TermsDialog
                      handleToggle={handleToggle}
                      TermsConditions={TermsConditions}
                    />
                  </Dialog>
                </Grid>
              )}

              {/* Note */}
              {Note && (
                <Grid size={{ xs: 12 }}>
                  <NoteAccordion Note={Note} m={0} />
                </Grid>
              )}
            </Grid>
          </Grid>

          {/* Right Sidebar */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              sx={{
                position: "sticky",
                top: isMdOrLg ? `${top}px` : 0,

                borderRadius: 2,
                p: { xs: 0, sm: 3 },
                mb: { xs: 3, md: 3 },
                backgroundColor: "#f8f9fa",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
            >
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
                onBookNowClick={() => handleBookClick(Eventmaster)}
              />

              <TicketOptionDialog
                open={openOption}
                onClose={() => setOption(false)}
                onSelect={handleSelect}
                eventMaster={Eventmaster}
              />

              <Box sx={{ mt: { xs: 0, sm: 3, md: 4 } }}>
                <TicketFeatureCard />
              </Box>
            </Box>
          </Grid>
        </Grid>
        <Box sx={{ display: { xs: "block", sm: "block", md: "none" } }}>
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
            onBookNowClick={() => handleBookClick(Eventmaster)}
          />
        </Box>
      </Container>
    </>
  );
}
