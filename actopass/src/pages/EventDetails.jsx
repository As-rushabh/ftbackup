import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
  IconButton,
  Tooltip,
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

  const { data, isLoading } = useGetEventsDetailsQuery({
    eventMasterId,
  });
  const Eventmaster = data?.[0];
  // Early return if loading
  if (isLoading) {
    return (
      <Box>
        <Skeleton variant="rectangular" width="100%" height={300} />
      </Box>
    );
  }

  // Early return if no event found
  if (!Eventmaster) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography variant="h6" color="error">
          No event data found
        </Typography>
        <Button onClick={() => navigate(-1)} variant="outlined">
          Go Back
        </Button>
      </Box>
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
        <Grid item size={{ xs: 12, md: 8 }}>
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
                {EventName || "Event Name Not Available"}
              </Typography>
            </Tooltip>

            <ShareMenu />
          </Box>

          <Box
            component="img"
            src={
              EventMainImage?.length > 0
                ? EventMainImage  || Eventmaster?.EventMaster_multipleImage?.[0]
                : images.defaultEventImage
            }
            alt="Event Poster Image"
            sx={{
              width: "100%",
              aspectRatio: "16 / 9",
              objectFit: "fill",
              borderRadius: 2,
            }}
          />

          <Box mt={2}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              gap={2}
            >
              {/* Tags */}

              <Stack direction={{ xs: "column", md: "row" }} spacing={1}>
                <Chip label="Stand up Comedy" color="" />
                <Chip label="Comedy Shows" color="" />
                <Chip label="Live Event" color="" />
              </Stack>
              {/* Interested Section */}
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
          </Box>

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

          {/* Render Artist_Organizer only if data exists */}
          {Organizer && ArtistMaster && (
            <Artist_Organizer
              Organizer={Organizer}
              ArtistMaster={ArtistMaster}
            />
          )}

          {/* Render Terms & Conditions section only if data exists */}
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

          {/* Render the NoteAccordion only if Note exists */}
          {Note && <NoteAccordion Note={Note} />}

          {/* Render EventAccordion only if EventAddress and MapUrl exist */}

          <EventAccordion EventAddress={EventAddress} MapUrl={MapUrl} />
        </Grid>

        {/* Right side */}
        <Grid item size={{ xs: 12, md: 4 }}>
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
              onBookNowClick={() =>
                navigate(`/event/${Eventmaster?.EventMasterid}/booking-flow`, {
                  state: {
                    eventData: {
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
                    },
                  },
                })
              }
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
