import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
    <Box mt={4}>
      <Typography
        variant="h5"
        fontWeight={600}
        gutterBottom
        sx={{ fontFamily: "DM Sans, sans-serif" }}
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
  const { eventMasterId } = useParams();
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [openOption, setOption] = useState(false);
  const { data, isLoading } = useGetEventsDetailsQuery({
    eventMasterId,
  });
  const Eventmaster = data?.[0];
  const handleBookClick = () => {
    const { IsComoboBook, IsSessionPass, IsSingelDayBook } = Eventmaster || {};
    const enabledOptions = [
      IsSingelDayBook && "Single Day Pass",
      IsComoboBook && "Combo Pass",
      IsSessionPass && "Session Pass",
    ].filter(Boolean);

    // Show modal only if multiple options are enabled
    if (enabledOptions.length === 1) {
      // If only one option, proceed directly
      handleSelect(enabledOptions[0]);
    } else {
      // If more than one (especially combo + session), show option modal
      setOption(true);
    }
  };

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
  });
  const eventData = buildEventData();

  const handleSelect = (option) => {
    navigate(`/event/${Eventmaster?.EventMasterid}/booking-flow`, {
      state: {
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

  return (
    <Container sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Left side */}
        <Grid item size={{ xs: 12, md: 8, lg: 8 }}>
          {/* main section */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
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

          <Box
            component="img"
            src={EventMainImage || images.defaultEventImage}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = images.defaultEventImage;
            }}
            alt={EventName || "Event Image"}
            sx={{
              width: "100%",
              aspectRatio: "16 / 9",
              objectFit: "contain",
              borderRadius: 2,
            }}
          />

          {/* <Box mt={2}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              gap={2}
            >
          
              <Stack direction={{ xs: "column", md: "row" }} spacing={1}>
                <Chip label="Stand up Comedy" color="" />
                <Chip label="Comedy Shows" color="" />
                <Chip label="Live Event" color="" />
              </Stack>
            
              <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={1}
                alignItems="center"
              >
                <ThumbUp color="primary" />
                <Typography>79.2k are interested</Typography>
                <Button variant="outlined" size="small">
                  I'm Interested
                </Button>
              </Stack>
            </Box>
          </Box> */}

          {/* About section */}
          <AboutEvent
            text={EventDescription || "Description not available"}
            isExpanded={isExpanded}
            toggleReadMore={toggleReadMore}
          />

          {/* TIMING SECTION */}

          <Box display="flex" gap={1} flexWrap="wrap" mt={4} mb={2}>
            <EventChip icon={<CalendarMonthIcon />} label={EventStartDate} />

            {EventDaysType !== "single" && EventEndDate && (
              <EventChip icon={<CompareArrowsIcon />} label={EventEndDate} />
            )}

            <EventChip icon={<AccessTimeIcon />} label={Event_Time_Duration} />
          </Box>

          {/* You Should Know */}
          {Organizer && ArtistMaster && (
            <Artist_Organizer
              Organizer={Organizer}
              ArtistMaster={ArtistMaster}
            />
          )}
          {TermsConditions && (
            <Box
              display="flex"
              alignItems="center"
              sx={{ cursor: "pointer" }}
              onClick={handleToggle}
              mt={4}
              mb={2}
            >
              <Typography fontWeight={600}>Terms & Conditions</Typography>
              <ChevronRightIcon />
            </Box>
          )}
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
          {Note && <NoteAccordion Note={Note} />}

          {EventAddress && MapUrl && (
            <EventAccordion EventAddress={EventAddress} MapUrl={MapUrl} />
          )}
        </Grid>

        {/* Right side */}
        <Grid item size={{ xs: 12, md: 4, lg: 4 }}>
          <Box
            sx={{
              position: "sticky",
              top: 40,
              boxShadow: 0,
              backgroundColor: "#fff",
              zIndex: 10,
            }}
          >
            <EventInfoCard
              EventStartDate={EventStartDate}
              EventEndDate={EventEndDate}
              Event_Time_Duration={Event_Time_Duration}
              EventAddress={EventAddress}
              Eventmaster={Eventmaster}
              MoreInformation={MoreInformation}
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
        </Grid>
      </Grid>
    </Container>
  );
}
