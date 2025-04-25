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
import ShareIcon from "@mui/icons-material/Share";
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

export default function EventDetails() {
  const { eventMasterId } = useParams();
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const { data, isLoading } = useGetEventsDetailsQuery({
    eventMasterId,
  });
  const Eventmaster = data?.[0];
  console.log(Eventmaster);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!Eventmaster) {
    return <div>No event data found</div>;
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
    Latitude,
    Longitude,
    EventMaster_multipleImage,
    EventMaster_Venu_multipleImage,
  } = Eventmaster;

  const text = EventDescription || "Description not available";

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };
  const handleToggle = () => setOpen(!open);
  const termsList = [
    "Tickets once booked cannot be exchanged or refunded",
    "An Internet handling fee per ticket may be levied. Please check the total amount before payment",
    "We recommend that you arrive at-least 30 minutes prior at the venue for a seamless entry",
    "It is mandatory to wear masks at all times and follow social distancing norms",
    "Please do not purchase tickets if you feel sick",
    "Unlawful resale (or attempted unlawful resale) of a ticket would lead to seizure or cancellation without refund or other compensation",
    "Rights of admission reserved",
    "These terms and conditions are subject to change from time to time at the discretion of the organizer",
    "Entry in the auditorium will not be allowed after 30 minutes from show start timing",
    "Getting seats together is not guaranteed",
    "Use of mobile phone during the show is strictly prohibited",
    "Seating is on first come first serve basis in all categories (unless seat numbers are mentioned)",
  ];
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

            <IconButton>
              <ShareIcon />
            </IconButton>
          </Box>

          <Box
            component="img"
            src={EventMainImage || images.defaultEventImage}
            alt="Event Poster"
            sx={{ width: "100%", borderRadius: 2 }}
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

              <Stack direction="row" spacing={1}>
                <Chip label="Stand up Comedy" color="" />
                <Chip label="Comedy Shows" color="" />
                <Chip label="Live Event" color="" />
              </Stack>
              {/* Interested Section */}
              <Stack direction="row" spacing={1} alignItems="center">
                <ThumbUp color="success" />
                <Typography>79.2k are interested</Typography>
                <Button variant="outlined" size="small">
                  I'm Interested
                </Button>
              </Stack>
            </Box>
          </Box>

          {/* About section */}
          <Box mt={4}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              About The Event
            </Typography>
            <Box>
              <Typography variant="body1">
                {isExpanded ? text : `${text.substring(0, 180)}... `}
                <Link
                  component="button"
                  variant="body2"
                  onClick={toggleReadMore}
                  sx={{ color: "red", fontWeight: 500 }}
                >
                  {isExpanded ? "Read Less" : "Read More"}
                </Link>
              </Typography>
            </Box>
          </Box>

          {/* TIMING SECTION */}
          <Box mt={4}>
            <Typography variant="h6" fontWeight={600} mb={1}>
              Timing
            </Typography>

            <Box display="flex" gap={1} flexWrap="wrap" mb={2}>
              <Chip
                icon={
                  <Box sx={{ color: "#a84fff", display: "flex" }}>
                    <CalendarMonthIcon />
                  </Box>
                }
                label={EventStartDate}
                sx={{
                  backgroundColor: "#e9e9e9",
                  fontWeight: 500,
                }}
              />

              <Chip
                icon={
                  <Box sx={{ color: "#a84fff", display: "flex" }}>
                    <CompareArrowsIcon />
                  </Box>
                }
                label={EventEndDate}
                sx={{
                  backgroundColor: "#e9e9e9",
                  fontWeight: 500,
                }}
              />

              <Chip
                icon={
                  <Box sx={{ color: "#a84fff", display: "flex" }}>
                    <AccessTimeIcon />
                  </Box>
                }
                label={Event_Time_Duration}
                sx={{
                  backgroundColor: "#e9e9e9",
                  fontWeight: 500,
                }}
              />
            </Box>
          </Box>

          <Box mt={4}>
            {/* You Should Know */}
            <Typography variant="h6" fontWeight={600} gutterBottom>
              You Should Know
            </Typography>
            <Paper
              elevation={0}
              sx={{
                display: "flex",
                alignItems: "center",
                bgcolor: "#fff5f0",
                borderRadius: 2,
                px: 2,
                py: 1.5,
                mb: 4,
                maxWidth: 700,
              }}
            >
              <EmojiObjectsIcon sx={{ color: "#ff6f00", mr: 2 }} />
              <Typography>
                Seating is on a first come first serve basis in that respective
                section.
              </Typography>
            </Paper>

            {/* Artists */}
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Artists
            </Typography>
            <Stack direction="row" spacing={4}>
              <Box textAlign="center">
                <Avatar
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMm_ZWhNrKRaWo6VgNrKtTqNDlJX86_nEOrA&s"
                  alt="Ankita Dave"
                  sx={{ width: 100, height: 130, borderRadius: 2 }}
                />
                <Typography fontWeight={600} mt={1}>
                  Ankita Dave
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Actor
                </Typography>
              </Box>
            </Stack>
          </Box>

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
            <DialogTitle
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography variant="h6" fontWeight={700}>
                Terms & Conditions
              </Typography>
              <IconButton onClick={handleToggle}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>

            <DialogContent dividers sx={{ maxHeight: 400 }}>
              <List dense>
                {termsList.map((item, index) => (
                  <ListItem key={index} sx={{ pl: 0 }}>
                    <ListItemText
                      primary={
                        <Typography variant="body2">
                          <strong>{index + 1}.</strong> {item}
                        </Typography>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </DialogContent>
          </Dialog>
          <Box>
            {/* MORE INFORMATION ACCORDION */}
            <Accordion
              defaultExpanded
              elevation={0}
              square
              sx={{
                border: "none",
                boxShadow: "0",
                borderRadius: 2,
                "&::before": {
                  display: "none",
                },
                px: 0,
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{
                  border: "none",
                  boxShadow: "0",
                  borderRadius: 2,
                  "&::before": {
                    display: "none",
                  },
                  px: 0,
                }}
              >
                <Typography fontWeight={600}>More Information</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" mb={1}>
                  Key Points to Note
                </Typography>
                <List dense>
                  {[
                    "No Exchange or Refund: Once booked, tickets cannot be exchanged or refunded under any circumstances.",
                    "Internet Handling Fee: An internet handling fee per ticket may apply. Kindly review the total amount before making the payment.",
                    "Timely Arrival: We recommend arriving at least 30 minutes before the event for a smooth entry experience.",
                    "Health & Safety Compliance: Wearing masks and maintaining social distancing at all times is mandatory during the event.",
                    "Health Advisory: Please refrain from purchasing tickets if you are feeling unwell.",
                    "Prohibition on Resale: Any unlawful resale or attempted resale of tickets may result in their cancellation without refund or compensation.",
                    "Admission Rights: The organizer reserves the right of admission, even after a ticket has been purchased.",
                    "Terms Modifications: These terms and conditions are subject to change at the discretion of the event organizer.",
                    "By purchasing tickets, you agree to abide by these terms and conditions for a safe and enjoyable event experience.",
                  ].map((text, index) => (
                    <ListItem key={index} disablePadding sx={{ mb: 1 }}>
                      <ListItemText primary={`• ${text}`} />
                    </ListItem>
                  ))}
                </List>
              </AccordionDetails>
            </Accordion>
          </Box>
          <Accordion
            defaultExpanded
            sx={{
              border: "none",
              boxShadow: "0",
              borderRadius: 2,
              padding: 0,
              "&::before": {
                display: "none",
              },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{
                border: "none",
                boxShadow: "0",
                borderRadius: 2,
                "&::before": {
                  display: "none",
                },
                px: 0,
              }}
            >
              <Typography fontWeight={600}>Venue Location</Typography>
            </AccordionSummary>

            <AccordionDetails>
              {/* Tag-style Venue Info */}
              <Paper
                elevation={0}
                sx={{
                  border: "1px solid #e0b3ff",
                  backgroundColor: "#f7e8ff",
                  borderRadius: 2,
                  px: 2,
                  py: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                {/* Icon Column */}
                <Box
                  sx={{
                    backgroundColor: "#e0b3ff",
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    minWidth: 100,
                  }}
                >
                  <LocationOnIcon color="secondary" />
                  <Typography variant="body2" fontWeight={600}>
                    Venue
                  </Typography>
                  <Typography variant="body2">Location</Typography>
                </Box>

                {/* Text + Link */}
                <Box>
                  <Tooltip title={EventAddress} placement="top" arrow>
                    <Typography variant="body2" noWrap sx={{ maxWidth: 300 }}>
                      {EventAddress}
                    </Typography>
                  </Tooltip>
                  <Typography
                    variant="body2"
                    color="primary"
                    fontWeight={500}
                    sx={{ mt: 0.5, cursor: "pointer" }}
                  >
                    Find Us on the Map
                  </Typography>
                </Box>
              </Paper>

              {/* Map Embed */}
              <Box mt={3}>
                <iframe
                  title={EventAddress}
                  width="100%"
                  height="300"
                  style={{ border: 0, borderRadius: 16 }}
                  loading="lazy"
                  allowFullScreen
                  src={MapUrl}
                ></iframe>
              </Box>
            </AccordionDetails>
          </Accordion>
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
            <Paper
              elevation={1}
              sx={{
                borderRadius: "16px",
                p: 2,
                maxWidth: 600,
                mx: "auto",
                border: "1px solid  #ddd",
              }}
            >
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <CalendarMonth fontSize="small" sx={{ color: "#a84fff" }} />
                  <Typography>
                    {EventStartDate} - {EventEndDate}
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <AccessTime fontSize="small" sx={{ color: "#a84fff" }} />
                  <Typography>{Event_Time_Duration}</Typography>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <Timelapse fontSize="small" sx={{ color: "#a84fff" }} />
                  <Typography>1 hour 30 minutes</Typography>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <People fontSize="small" sx={{ color: "#a84fff" }} />
                  <Typography>Age Limit - 16yrs +</Typography>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <Translate fontSize="small" sx={{ color: "#a84fff" }} />
                  <Typography>Hindi</Typography>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <Theaters fontSize="small" sx={{ color: "#a84fff" }} />
                  <Typography>Comedy</Typography>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <LocationOn fontSize="small" sx={{ color: "#a84fff" }} />
                  <Typography>{EventAddress}</Typography>
                </Stack>
              </Stack>

              <Box
                mt={2}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography variant="h6">
                    ₹{parseInt(Eventmaster?.MinumPrice) || 0} onwards
                  </Typography>

                  <Typography color="green">Available</Typography>
                </Box>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: "#942FFA",
                    "&:hover": {
                      backgroundColor: "#7c27d3",
                    },
                  }}
                  // onClick={() => navigate(`/event/${id}/booking-flow`)}
                >
                  Book Now
                </Button>
              </Box>
            </Paper>

            <Box mt={4}>
              <TicketFeatureCard />
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
