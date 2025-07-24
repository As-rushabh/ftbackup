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
// import { useGetEventsDetailsQuery } from "../Redux/Apislice/CityWiseSearch";
// import ShareMenu from "../../component/EventDetails/ShareMenu";
import parse from "html-react-parser";
import { convert } from "html-to-text";
// import EventInfoCard from "../../component/EventDetails/EventInfoCard";
import Artist_Organizer from "../../component/EventDetails/Artist&Organizer";
import EventAccordion from "../../component/EventDetails/EventAccordion";
import { TermsDialog } from "../../component/EventDetails/TermsDialog";
import { NoteAccordion } from "../../component/EventDetails/NoteAccordion";
import TicketOptionDialog from "../../component/EventDetails/TicketOptionDialog";
import EventBooking from "../../component/EventDetails/EventBooking";
import { useTrackVisitorMutation } from "../../Redux/Apislice/visitorsTracking";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { setTrackingId } from "../../Redux/Slice/trackingSlice";
import { useDispatch } from "react-redux";
import { images } from "../../component/image";
import TicketFeatureCard from "../../component/EventDetails/TicketFeatureCard";
import { useGetEventsDetailsQuery } from "../../Redux/Apislice/CityWiseSearch";
import Navratrithinbanner from "../../component/Navratri/Navratrithinbanner";

import suvarn from "./Navratri.module.css";
import CrossMarquee from "./CrossMarquee";
import NavratriInfo from "../../component/Navratri/NavratriInfo";
import Navratrisharemenu from "../../component/Navratri/Navratrisharemenu";
import CountdownTimer from "./Navratricountdown";
import Paylateimg from "./Paylateimg";
import Scrolldown from "../Navratri/Scrolldown";
import PremiumServices from "./PremiumServices";
import { keyframes } from "@emotion/react";
import PriceTable from "./PriceTable";
import MapSection from "./MapSection";
import ImageSlider from "../../component/Navratri/ImageSlider";
import FAQSection from "../../component/Navratri/NavratriFAQ";
import OrgImageSlider from "../../component/Navratri/OrgImageSlider";
import LottieSlider from "../../component/Navratri/LottieSlider";
import GifSection from "../../component/Navratri/GifSection";
import FullWidthLottie from "./LottieHeader";
import KhelaiyaLottie from "../../component/Navratri/KhelaiyaLottie";
import khelaiyalottiejson from "../../images/NavratriLottie/khelaiya.json"
// LOTTIE ARTIST SLIDER
// import SuvarnnavLottieSlider from "../../component/Navratri/SuvarnnavLottieSlider";
// import animation1 from "../../images/NavratriLottie/purva.json";
// import animation2 from "../../images/NavratriLottie/rani.json";
// import animation3 from "../../images/NavratriLottie/ub.json";
// import animation4 from "../../images/NavratriLottie/purva.json";
// import animation5 from "../../images/NavratriLottie/purva.json";
// import animation6 from "../../images/NavratriLottie/purva.json";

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
export default function Navratridetails() {
  
  // MARQUEE TEXTS
  const marqueeTexts = [
    "Suvarn Navratri 2025",
    "Best Garba Night in Surat",
    "Early Bird Passes Open",
    "Experience the Vibe",
    "Book Your Dandiya Now",
  ];

  const faqData = [
    {
      question: "What is your return policy?",
      answer: "You can return products within 30 days of purchase.",
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we ship to most countries worldwide.",
    },
    {
      question: "How can I track my order?",
      answer:
        "You will receive a tracking link via email once your order ships.",
    },
  ];

  // ORGANIZER IMAGES
  const sampleImages = [
    "./src/images/Navratriimages/org01.png",
    "./src/images/Navratriimages/org02.png",
    "./src/images/Navratriimages/org03.png",
    "./src/images/Navratriimages/org04.png",
    "./src/images/Navratriimages/org05.png",
  ];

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
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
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

  const { eventMasterId } = useParams();
  // const location = useLocation();
  // const { eventMasterId } = location.state || {};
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

    const payload = {
      EventMasterId: eventMasterId,
      DeviceUniqueId,
      DeviceType,
      IpAddress,
      Mobile_LoginId,
      IsClickOnEvent: true,
      // IsNewCustomer: true,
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
    EventImage: Eventmaster?.EventMainImage,
    ticketDayType: {
      IsSingelDayBook: Eventmaster?.IsSingelDayBook,
      IsComoboBook: Eventmaster?.IsComoboBook,
      IsSessionPass: Eventmaster?.IsSessionPass,
    },
    EventMasterQuestionShow: Eventmaster?.EventMasterQuestionShow,
  });
  const eventData = buildEventData();

  const handleSelect = (option) => {
    const eventData = {
      ...buildEventData(),
      selectedPass: option,
    };

    // localStorage.setItem(
    //   "bookingSession",
    //   JSON.stringify({ selectedPass: option, eventData })
    // );

    navigate(`/event/${Eventmaster?.EventMasterid}/booking-flow`, {
      state: { selectedPass: option, eventData },
    });

    setOption(false);
  };

  // const handleSelect = (option) => {
  //   navigate("/event/booking-flow", {
  //     state: {
  //       eventMasterId: Eventmaster?.EventMasterid,
  //       selectedPass: option,
  //       eventData,
  //     },
  //   });
  //   setOption(false);
  // };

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
      <Box sx={{ backgroundColor: "#481277", pb: 6 }}>
        <FullWidthLottie />
        {/* Name of Event */}
        <Box
          maxWidth="100%"
          className={suvarn.gradientText}
          sx={{
            width: "100%",
            backgroundColor: "#481277 !important",
            pb: 2,
            pt: 2,
            // px: 2,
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
            {/* LEFT: Thumbnail + Title */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                minWidth: 0,
              }}
            >
              {/* Title */}
              <Typography
                variant="h6"
                fontWeight={600}
                sx={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: "100%",
                  //   color: "text.primary",
                  color: "white",
                }}
              >
                {Eventmaster?.EventName || "No Event Title Found"}
              </Typography>
            </Box>

            {/* RIGHT: Share Icon */}
            <Navratrisharemenu />
          </Container>
        </Box>
        <Box
          sx={{
            // backgroundImage: `url(${images.suvarnfaqbg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              {/* Left Section */}
              <Grid size={{ xs: 12, md: 12 }} spacing={5} mt={2}>
                <Grid container spacing={10} rowSpacing={5}>
                  {/* Event Image */}
                  <Grid size={{ xs: 12, md: 5 }}>
                    <Box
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
                        // boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                        boxShadow:
                          "rgba(255, 255, 255, 0.35) 0px 10px 15px -3px, rgba(255, 255, 255, 0.31) 0px 4px 6px -2px",
                        backgroundColor: "#f9f9f9",
                        border: "3px solid #ffffffe9",
                      }}
                    />
                  </Grid>

                  {/* Event Info */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Stack spacing={2}>
                      {/* vendor name */}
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
                          // m: { xs: '0 auto !important' },
                          fontFamily: "baltster !important",
                        }}
                      >
                        Weone's Presenting
                        {/* {EventName || "Event Name"} */}
                      </Typography>
                      <Typography
                        variant={isMdUp ? "h4" : "h5"}
                        fontWeight={700}
                        sx={{
                          lineHeight: "max-content",
                          fontFamily: "baltster !important",
                          // fontSize: "26px",
                          fontWeight: "unset !important",
                          color: "white",
                          // letterSpacing: "2px",
                        }}
                      >
                        {EventName || "Event Name"}
                      </Typography>

                      {/* Sub-details Compact Layout -address */}
                      <Stack spacing={1.5} sx={{ mt: "12px" }}>
                        {/* City & Venue */}
                        {(CityName || EventAddress) && (
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={{ xs: 1, md: 2 }}
                            my={2}
                            sx={{ flexWrap: "wrap" }}
                          >
                            {/* <LocationOnIcon fontSize="small" color="action" /> */}

                            <Typography
                              variant="body2"
                              color="white"
                              // color="text.secondary"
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
                          spacing={1}
                          flexWrap="wrap"
                          my={2}
                          sx={{ marginTop: "24px !important" }}
                        >
                          {/* More Info Pills */}
                          {MoreInformation?.length > 0 &&
                            MoreInformation.map((info) => (
                              <Stack
                                key={info.MoreInformationid}
                                direction="row"
                                alignItems="center"
                                spacing={{ xs: 1, md: 2 }}
                                sx={{
                                  // backgroundColor: "#f9fafb",
                                  // border: "1px solid #fff",
                                  background:
                                    "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
                                  border: "2px solid transparent !important",
                                  // borderRadius: "10px !important",
                                  px: 1.4,
                                  py: 0.5,
                                  borderRadius: "999px",
                                  // boxShadow: "inset 0 0 0 1px #e2e8f0",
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
                        <Stack
                          direction="row"
                          spacing={1}
                          rowGap={1}
                          flexWrap="wrap"
                          my={2}
                          sx={{ marginTop: "24px !important" }}
                        >
                          {/* Event Date Chip */}
                          {(EventStartDate || EventEndDate) && (
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={{ xs: 1, md: 2 }}
                              sx={{
                                //   backgroundColor: "#f3f4f6",
                                //   border: "1px solid #fff",
                                background:
                                  "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
                                border: "2px solid transparent !important",
                                //   borderRadius: "10px !important",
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

                          {/* Duration Chip */}
                          {Event_Time_Duration && (
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={{ xs: 1, md: 2 }}
                              sx={{
                                //   backgroundColor: "#f3f4f6",
                                //   border: "1px solid #fff",
                                background:
                                  "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
                                border: "2px solid transparent !important",
                                //   borderRadius: "10px !important",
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
                      <CountdownTimer targetDate="2025-09-22T00:00:00" />
                    </Stack>
                    <Box
                      sx={{
                        // position: "sticky",
                        // top: isMdOrLg ? `${top}px` : 0,
                        //   backgroundColor: "#fff",
                        //   borderRadius: 2,
                        //   p: { xs: 0, sm: 3 },
                        mt: 3,
                        // mb: { xs: 3, md: 0 },
                        //   backgroundColor: "#f8f9fa",
                        //   boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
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
                        onBookNowClick={handleBookClick}
                      />

                      <TicketOptionDialog
                        open={openOption}
                        onClose={() => setOption(false)}
                        onSelect={handleSelect}
                        eventMaster={Eventmaster}
                      />

                      {/* <Box mt={4}>
                  <TicketFeatureCard />
                </Box> */}
                    </Box>
                  </Grid>
                </Grid>
              </Grid>

              {/* Right Sidebar */}
              {/* <Grid size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  position: "sticky",
                  top: isMdOrLg ? `${top}px` : 0,
                    backgroundColor: "#fff",
                    borderRadius: 2,
                    p: { xs: 0, sm: 3 },
                    mb: { xs: 3, md: 0 },
                    backgroundColor: "#f8f9fa",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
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
            </Grid>
          </Container>
        </Box>

        {/* <GifSection />
        <KhelaiyaLottie
          animationData={khelaiyalottiejson}
          position="absolute"
          top="90%"
          left="210px"
          width={{ xs: 100, sm: 150, md: 200 }}
          height={{ xs: 100, sm: 150, md: 200 }}
        />
        <KhelaiyaLottie
          animationData={khelaiyalottiejson}
          position="absolute"
          top="70%"
          right="10px"
          width={{ xs: 100, sm: 150, md: 200 }}
          height={{ xs: 100, sm: 150, md: 200 }}
        /> */}

        {/* THIN BANNER */}
        {/* <Navratrithinbanner /> */}
        {/* <GifSection /> */}
        <LottieSlider />
        <Paylateimg />

        <Scrolldown />
        <PriceTable />
        <Box sx={{ width: "100%", textAlign: "center" }}>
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
            onBookNowClick={handleBookClick}
          />
        </Box>
        <MapSection image={images.navratrimap} />
        {/* Organizer */}
        <OrgImageSlider
          direction="rtl"
          speed={200} // ← Increase the value to slow it down
          title="Sponsors"
          subheading="Meet Our Amazing Sponsors"
        />
        {/* Premium Service */}
        <PremiumServices />
        {/* CROSS MARQUEE */}
        <CrossMarquee
          items={marqueeTexts}
          bgColor="#ffbf00"
          textColor="#000"
          speed={60}
        />
        {/* Suvarn Flashback */}
        <ImageSlider
          direction="rtl"
          speed={80}
          title="Suvarn Flashback"
          subheading="Last Year’s Vibe. This Year’s Hype."
        />
        <ImageSlider direction="ltr" speed={80} />
        {/* Faqs */}
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Get answers to common queries"
          faqs={faqData}
          backgroundImage={images.suvarnfaqbg}
        />
        <Box sx={{ width: "100%", textAlign: "center" }}>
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
            onBookNowClick={handleBookClick}
          />
        </Box>
      </Box>
    </>
  );
}
