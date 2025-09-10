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
import parse from "html-react-parser";
import { convert } from "html-to-text";
import { useDispatch } from "react-redux";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { images } from "../../component/image";
import { useGetPremiumEventsQuery } from "../../Redux/Apislice/CityWiseSearch";

// Custom Components
import Navratrisharemenu from "../../component/Navratri/Navratrisharemenu";
import CountdownTimer from "./Navratricountdown";
import Scrolldown from "../Navratri/Scrolldown";
import PremiumServices from "./PremiumServices";
import PriceTable from "./PriceTable";
import MapSection from "./MapSection";
import ImageSlider from "../../component/Navratri/ImageSlider";
import FAQSection from "../../component/Navratri/NavratriFAQ";
import OrgImageSlider from "../../component/Navratri/OrgImageSlider";
import LottieSlider from "../../component/Navratri/LottieSlider";
import FullWidthLottie from "./LottieHeader";
import KhelaiyaLottie from "../../component/Navratri/KhelaiyaLottie";
import CrossMarquee from "./CrossMarquee";
import NavratriInfo from "../../component/Navratri/NavratriInfo";

// Styles
import suvarn from "./Navratri.module.css";

// Lottie Files
import khelaiyalottiejson from "../../images/NavratriLottie/khelaiya.json";
import TicketOptionDialog from "../../component/EventDetails/TicketOptionDialog";
import { useTrackVisitorMutation } from "../../Redux/Apislice/visitorsTracking";
import { setTrackingId } from "../../Redux/Slice/trackingSlice";
import PopupButton from "../../component/Navratri/PopupButton";
import EventMediaSlider from "../../component/EventDetails/EventMediaSlider";
import { trackEvent } from "../../utils/facebook";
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

function AboutEvent({ text }) {
  const plainText = convert(text || "", { wordwrap: false });

  return (
    <Box>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Description
      </Typography>

      <Box
        component="div"
        sx={{
          whiteSpace: "pre-wrap",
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
export default function Navratridetails() {
  const marqueeTexts = [
    "Fast Ticket Navratri 2025",
    "Best Garba Night in Surat",
    "Early Bird Passes Open",
    "Experience the Vibe",
    "Book Your Dandiya Now",
  ];

  const [selectedOption, setSelectedOption] = useState("");
  const [clickedAdd, setClickedAdd] = useState(false);
  const { eventMasterId } = useParams();
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [openOption, setOption] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const isMdOrLg = useMediaQuery(theme.breakpoints.up("md"));
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  const [top, setTop] = useState(0);
  const { DeviceUniqueId, DeviceType, IpAddress, Mobile_LoginId } = useSelector(
    (state) => state.tracking
  );
  const { data, isLoading } = useGetPremiumEventsQuery({ eventMasterId });
  const dispatch = useDispatch();
  const eventSection = data?.data?.find(
    (section) => section?.SectionName === "EventDetails"
  );
  const Eventmaster = eventSection?.EventData || {};
  const { isAuthenticated, user } = useSelector((state) => state.auth);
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
    CityName,
    MinumPrice,
    EventMaster_Venu_multipleImage,
    EventMaster_multipleImage,
  } = Eventmaster;

  // facebook init pixel
  useEffect(() => {
    if (EventName && eventMasterId) {
      trackEvent("ViewContent", {
        content_ids: [eventMasterId],
        content_name: EventName,
        content_type: "product",
      });
    }
  }, [EventName, eventMasterId]);

  const ticketSection = data?.data?.find(
    (section) => section?.SectionName === "TicketDateTime"
  );

  const venueSection = data?.data?.find(
    (section) => section.SectionName === "VenuDetailes"
  );
  const venueImageUrl = venueSection?.ticketsData?.[0]?.Event_FilePath || "";

  const EventMaster_Sponsor = data?.data?.find(
    (section) => section?.SectionName === "SponsorDetailes"
  );
  const sponsorList = EventMaster_Sponsor?.ticketsData || [];

  const PerminumServices =
    data?.data?.find((section) => section.SectionName === "PerminumServices")
      ?.PerminumServices || [];
  const EventFlashBacks =
    data?.data?.find((section) => section.SectionName === "EventFlashBack")
      ?.EventFlashBacks || [];

  const EventFAQs =
    data?.data?.find((section) => section.SectionName === "EventFAQ")
      ?.EventFAQs || [];
  // Scroll effects
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 150);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
  const [trackVisitor] = useTrackVisitorMutation();

  const handleBookClick = () => {
    const { IsComoboBook, IsSessionPass, IsSingelDayBook } = Eventmaster || {};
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
    if (selectedOption && EventName && eventMasterId) {
      trackEvent("AddToCart", {
        content_category: "Event Navaratri",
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
      setClickedAdd(false);
    }
  }, [selectedOption, EventName, eventMasterId, MinumPrice]);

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

  const handleSelect = (option) => {
    setSelectedOption(option);
    const eventData = {
      ...buildEventData(),
      selectedPass: option,
    };

    navigate(`/event/${Eventmaster?.EventMasterid}/booking-flow`, {
      state: { selectedPass: option, eventData },
    });

    setOption(false);
  };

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

  if (isLoading || !Eventmaster) {
    return (
      <Box sx={{ backgroundColor: "#481277", pb: 6 }}>
        {/* Full Width Lottie Placeholder */}
        <Skeleton variant="rectangular" width="100%" height={100} />

        <Container maxWidth="lg">
          {/* Sticky Header Skeleton */}
          <Box
            sx={{
              position: "sticky",
              top: 0,
              zIndex: 11,
              backgroundColor: "#481277",
              py: 2,
              px: 2,
            }}
          >
            <Skeleton variant="text" width="40%" height={32} />
          </Box>
          <Grid container spacing={4} mt={2}>
            {/* Event Main Image Skeleton */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Skeleton
                variant="rectangular"
                width="100%"
                sx={{
                  aspectRatio: "3 / 4",
                  borderRadius: 4,
                }}
                height={500}
              />
            </Grid>

            {/* Event Info Skeleton */}
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={2}>
                <Skeleton variant="text" width="60%" height={40} />
                <Skeleton variant="text" width="80%" height={30} />
                <Skeleton variant="text" width="70%" height={25} />
                <Skeleton variant="text" width="90%" height={25} />
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {[1, 2, 3].map((i) => (
                    <Skeleton
                      key={i}
                      variant="rounded"
                      width={100}
                      height={30}
                      sx={{ borderRadius: 999 }}
                    />
                  ))}
                </Stack>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {[1, 2].map((i) => (
                    <Skeleton
                      key={i}
                      variant="rounded"
                      width={150}
                      height={30}
                      sx={{ borderRadius: 999 }}
                    />
                  ))}
                </Stack>
                <Skeleton variant="text" width="40%" height={30} />
              </Stack>
            </Grid>
          </Grid>

          {/* Navratri Info Card Placeholder */}
          <Box mt={6}>
            <Skeleton
              variant="rectangular"
              height={300}
              sx={{ borderRadius: 4 }}
            />
          </Box>

          {/* Artist Slider */}
          <Box mt={6}>
            <Skeleton variant="text" width="30%" height={32} />
            <Skeleton variant="rectangular" height={180} />
          </Box>

          {/* Ticket Table */}
          <Box mt={6}>
            <Skeleton variant="text" width="30%" height={32} />
            <Skeleton
              variant="rectangular"
              height={200}
              sx={{ borderRadius: 2 }}
            />
          </Box>

          {/* Map Section */}
          <Box mt={6}>
            <Skeleton variant="text" width="30%" height={32} />
            <Skeleton variant="rectangular" height={250} />
          </Box>

          {/* Sponsors */}
          <Box mt={6}>
            <Skeleton variant="text" width="30%" height={32} />
            <Skeleton variant="rectangular" height={80} />
          </Box>

          {/* Premium Services */}
          <Box mt={6}>
            <Skeleton variant="text" width="30%" height={32} />
            <Skeleton variant="rectangular" height={160} />
          </Box>

          {/* FAQs */}
          <Box mt={6}>
            <Skeleton variant="text" width="40%" height={36} />
            <Skeleton variant="text" width="60%" height={26} />
            {[...Array(3)].map((_, index) => (
              <Skeleton
                key={index}
                variant="rectangular"
                height={60}
                sx={{ my: 2, borderRadius: 2 }}
              />
            ))}
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <>
      <Box sx={{ backgroundColor: "#481277", pb: 6 }}>
        {/* Animated Header */}
        <FullWidthLottie />
        {/* Sticky Event Name Header */}
        <Box
          className={suvarn.gradientText}
          sx={{
            width: "100%",
            backgroundColor: "#481277 !important",
            pb: 2,
            pt: 2,
            position: "sticky",
            top: 0,
            zIndex: 11,
            transition: "box-shadow 0.1s ease-in-out",
            boxShadow: scrolled
              ? "rgb(255 255 255 / 36%) 0px 2px 5px -1px, rgb(255 255 255 / 36%) 0px 1px 3px -1px"
              : "none",
          }}
        >
          <Container
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                minWidth: 0,
              }}
            >
              <Typography
                variant="h6"
                fontWeight={600}
                sx={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: "100%",
                  color: "white",
                }}
              >
                {EventName || "No Event Title Found"}
              </Typography>
            </Box>

            <Box
              sx={{
                display: {
                  xs: "none !important",
                  sm: "none !important",
                  md: "none !important",
                },
              }}
            >
              <PopupButton
                heading="Join as a Khelaiya!"
                subheading="Excited to be a part of the Garba nights?
                          Register as a Khelaiya only through our mobile app.
                          Download now and secure your pass!"
                images={[
                  {
                    src: images.playstoreimg,
                    link: "https://play.google.com/store/apps/details?id=com.actopass&amp;pcampaignid=web_share",
                  },
                  {
                    src: images.appstoreimg,
                    link: "https://apps.apple.com/in/app/fast-tickets/id6504971466",
                  },
                ]}
              />
            </Box>

            <Box sx={{ display: { xs: "block", sm: "block", md: "block" } }}>
              <Navratrisharemenu />
            </Box>
          </Container>
        </Box>
        {/* Main Content */}
        <Box sx={{ backgroundSize: "cover", backgroundPosition: "center" }}>
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              <Grid size={{ xs: 12, md: 12 }} spacing={5} mt={2}>
                <Grid container spacing={10} rowSpacing={5}>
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
                        width: "100%",
                        aspectRatio: "3 / 4",
                        objectFit: "cover",
                        borderRadius: 4,
                        boxShadow:
                          "rgba(255, 255, 255, 0.35) 0px 10px 15px -3px, rgba(255, 255, 255, 0.31) 0px 4px 6px -2px",
                        backgroundColor: "#f9f9f9",
                        border: "3px solid #ffffffe9",
                      }}
                    /> */}
                    <EventMediaSlider media={EventMaster_multipleImage} />
                  </Grid>

                  {/* Event Info */}
                  <Grid size={{ xs: 12, md: 6.5 }}>
                    <Stack spacing={2}>
                      {/* Vendor Name */}
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Typography
                          variant={isMdUp ? "h5" : "h6"}
                          fontWeight={700}
                          color="#fff"
                          sx={{
                            width: "max-content",
                            maxWidth: "100%",
                            py: 1,
                            px: 3,

                            background:
                              "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
                            border: "3px solid transparent !important",
                            borderRadius: "25px !important",
                            fontWeight: "unset",
                            fontFamily: "baltster !important",
                          }}
                        >
                          {Organizer?.OrganizerCompanyName ||
                            "Weone's Presenting"}
                        </Typography>
                        {/* <Navratrisharemenu /> */}
                      </Box>

                      {/* Event Title */}
                      <Typography
                        variant={isMdUp ? "h4" : "h5"}
                        fontWeight={700}
                        sx={{
                          lineHeight: "max-content",
                          fontFamily: "baltster !important",
                          fontWeight: "unset !important",
                          color: "white",
                        }}
                      >
                        {EventName || "Event Name"}
                      </Typography>

                      {/* Sub-details */}
                      <Stack spacing={1.5} sx={{ mt: "16px" }}>
                        {/* City & Venue */}
                        {(CityName || EventAddress) && (
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={{ xs: 1, md: 2 }}
                            my={2}
                            sx={{ flexWrap: "wrap" }}
                          >
                            <Typography
                              variant="body2"
                              color="white"
                              sx={{ wordBreak: "break-word" }}
                            >
                              {CityName}
                              {CityName && EventAddress ? " • " : ""}
                              {EventAddress || "Venue info unavailable"}
                            </Typography>
                          </Stack>
                        )}

                        {/* More Information */}
                        <Stack
                          direction="row"
                          rowGap={1}
                          columnGap={1}
                          flexWrap="wrap"
                          my={2}
                          sx={{ marginTop: "24px !important" }}
                        >
                          {MoreInformation?.map((info) => (
                            <Stack
                              key={info.MoreInformationid}
                              direction="row"
                              alignItems="center"
                              spacing={{ xs: 1, md: 2 }}
                              sx={{
                                background:
                                  "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
                                border: "2px solid transparent !important",
                                px: 1.4,
                                py: 0.5,
                                borderRadius: "999px",
                              }}
                            >
                              {info.IconImagePath && (
                                <Box
                                  component="img"
                                  src={info.IconImagePath}
                                  alt={info.DeatilsMoreInfo}
                                  sx={{
                                    width: 24,
                                    height: 24,
                                    objectFit: "contain",
                                  }}
                                />
                              )}
                              <Typography
                                variant="caption"
                                sx={{ color: "#ffffffff", fontWeight: 500 }}
                              >
                                {info.DeatilsMoreInfo}
                              </Typography>
                            </Stack>
                          ))}
                        </Stack>

                        {/* Date & Time */}
                        <Stack
                          direction="row"
                          rowGap={1}
                          columnGap={1}
                          flexWrap="wrap"
                          my={{ xs: 1, md: 2 }}
                          sx={{ marginTop: "24px !important" }}
                        >
                          {/* Event Date */}
                          {(EventStartDate || EventEndDate) && (
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={{ xs: 1, md: 2 }}
                              sx={{
                                background:
                                  "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
                                border: "2px solid transparent !important",
                                px: 1.4,
                                py: 0.5,
                                borderRadius: "999px",
                              }}
                            >
                              <CalendarMonthIcon
                                sx={{ fontSize: 24, color: "#aaaaaa" }}
                              />
                              <Typography
                                variant="caption"
                                fontWeight={500}
                                sx={{ color: "#ffffffff" }}
                              >
                                {EventDaysType === "single" || !EventEndDate
                                  ? EventStartDate
                                  : `${EventStartDate} - ${EventEndDate}`}
                              </Typography>
                            </Stack>
                          )}

                          {/* Duration */}
                          {Event_Time_Duration && (
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={{ xs: 1, md: 2 }}
                              sx={{
                                background:
                                  "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
                                border: "2px solid transparent !important",
                                px: 1.4,
                                py: 0.5,
                                borderRadius: "999px",
                              }}
                            >
                              <AccessTimeIcon
                                sx={{ fontSize: 24, color: "#aaaaaa" }}
                              />
                              <Typography
                                variant="caption"
                                fontWeight={500}
                                sx={{ color: "#ffffffff" }}
                              >
                                {Event_Time_Duration}
                              </Typography>
                            </Stack>
                          )}
                        </Stack>
                      </Stack>

                      {/* Countdown Timer */}
                      <CountdownTimer targetDate="2025-09-22T00:00:00" />
                    </Stack>

                    {/* Booking Info */}
                    <Box sx={{ mt: 3, width: "100%" }}>
                      <NavratriInfo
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
                        sx={{ width: "100%", maxWidth: "100%", m: "0 auto" }}
                      />

                      {/* <TicketOptionDialog
                        open={openOption}
                        onClose={() => setOption(false)}
                        onSelect={handleSelect}
                        eventMaster={Eventmaster}
                      /> */}
                    </Box>
                    <Box
                      sx={{
                        mt: 2,
                        width: "100% !important",
                        display: {
                          xs: "none !important",
                          sm: "none !important",
                          md: "none !important",
                        },
                      }}
                    >
                      <PopupButton
                        // sx={{ width: "35% !important" }}
                        heading="Join as a Khelaiya!"
                        subheading="Excited to be a part of the Garba nights?
                          Register as a Khelaiya only through our mobile app.
                          Download now and secure your pass!"
                        images={[
                          {
                            src: images.playstoreimg,
                            link: "https://play.google.com/store/apps/details?id=com.actopass&amp;pcampaignid=web_share",
                          },
                          {
                            src: images.appstoreimg,
                            link: "https://apps.apple.com/in/app/fast-tickets/id6504971466",
                          },
                        ]}
                      />
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </Box>
        {/* Additional Sections */}
        {ArtistMaster && (
          <LottieSlider artists={ArtistMaster} eventMasterId={eventMasterId} />
        )}
        {/* Price Table */}
        <PriceTable ticketsData={ticketSection?.ticketsData || []} />;
        {/* Scroll Down Indicator */}
        <Scrolldown />
        {/* Secondary Booking Section */}
        <Box
          sx={{
            width: { xs: "90%", sm: "40%", md: "30%" },
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <NavratriInfo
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
        {/* Map Section */}
        <MapSection imageList={EventMaster_Venu_multipleImage} />
        {/* Sponsors */}
        <OrgImageSlider
          direction="rtl"
          speed={200}
          title="Sponsors"
          subheading="Meet Our Amazing Sponsors"
          sponsorList={sponsorList}
        />
        {/* Premium Services */}
        <PremiumServices services={PerminumServices} />
        {/* Cross Marquee */}
        <CrossMarquee
          items={marqueeTexts}
          bgColor="#facc15"
          textColor="#000"
          speed={60}
        />
        {/* Flashback Images */}
        <ImageSlider
          direction="rtl"
          speed={80}
          title="Fast Ticket Flashback"
          subheading="Last Year's Vibe. This Year's Hype."
          images={EventFlashBacks.map((item) => item.ImagePath)}
        />
        {/* Venue Images */}
        <ImageSlider
          direction="ltr"
          speed={80}
          images={EventFlashBacks.map((item) => item.ImagePath)}
        />
        {/* FAQs */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Get answers to common queries"
          faqs={EventFAQs}
          backgroundImage={images.suvarnfaqbg}
        />
        {/* Final Booking Section */}
        <Box
          sx={{
            width: { xs: "90%", sm: "40%", md: "30%" },
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <NavratriInfo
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
        </Box>
      </Box>
    </>
  );
}
