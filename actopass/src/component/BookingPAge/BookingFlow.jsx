import {
  Box,
  Button,
  Card,
  Checkbox,
  FormControlLabel,
  Divider,
  Step,
  StepLabel,
  Stepper,
  Typography,
  Stack,
  Grid,
  Accordion,
  AccordionSummary,
  DialogTitle,
  DialogContent,
  DialogActions,
  Dialog,
  AccordionDetails,
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import CloseIcon from "@mui/icons-material/Close";
import StepIcon from "@mui/material/StepIcon";

import Skeleton from "@mui/material/Skeleton";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import { MdCurrencyRupee } from "react-icons/md";
import { skipToken } from "@reduxjs/toolkit/query";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  useGetComboQtyDetailsQuery,
  useGetComboTypeDetailsQuery,
  useGetEventsDateTimeQuery,
  useGetListofVenuesQuery,
  useGetSessionTypeDetailsQuery,
  useGetTicketTypeQuery,
} from "../../Redux/Apislice/CityWiseSearch";
import { images } from "../image";

const steps = ["Venue", "Date & Time", "Tickets"];

export default function BookingFlow() {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedVenue, setSelectedVenue] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedDates, setSelectedDates] = useState([]); // Array of dates

  const [selectedTickets, setSelectedTickets] = useState({});
  const [selectedCombo, setSelectedCombo] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  console.log(selectedCombo);

  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const location = useLocation();
  const { selectedPass, eventData } = location.state || {};

  console.log("Selected Pass:", selectedPass);
  console.log("Event Data:", eventData);

  const { data: venueData = [], isLoading: isVenuesLoading } =
    useGetListofVenuesQuery({
      eventMasterId: eventData?.EventMasterid,
      OrganizerLoginid: eventData?.OrganizerLoginid,
    });

  //  Get DateTime Data (based on selected venue)
  const { data: dateTimeData = [], isLoading: isDateTimeLoading } =
    useGetEventsDateTimeQuery(
      selectedVenue ? { eventMasterId: selectedVenue } : skipToken
    );

  // Get ComboQty Data only if Combo Pass is selected
  const {
    data: ComboQtyData = [],
    isLoading: isComboQtyLoading,
    error,
  } = useGetComboQtyDetailsQuery(
    selectedPass === "Combo Pass" && eventData?.EventMasterid
      ? eventData?.EventMasterid
      : skipToken
  );

  const { data: ticketTypeData = [], isLoading: isTicketTypeLoading } =
    useGetTicketTypeQuery({
      eventMasterId: eventData?.EventMasterid,
    });

  const { data: comboTypeDetails, isLoading: isComboTypeLoading } =
    useGetComboTypeDetailsQuery(
      selectedVenue && selectedCombo?.ComboQtyId
        ? { eventMasterId: selectedVenue, comboQtyId: selectedCombo.TicketQty }
        : skipToken
    );

  const { data: sessionTypeDetails, isLoading: isSessionTypeLoading } =
    useGetSessionTypeDetailsQuery(selectedVenue ? selectedVenue : skipToken);
  const ticketOptions =
    selectedPass === "Combo Pass"
      ? comboTypeDetails || []
      : selectedPass === "Season Pass"
      ? sessionTypeDetails || []
      : ticketTypeData || [];

  const ticketData = ticketTypeData.map((ticket) => ({
    name: ticket.TicketType,
    price: ticket.Price,
    available: ticket.AvailableTicket,
    fastFilling: ticket.AvailableTicket > 0 && ticket.AvailableTicket <= 10,
    isSoldOut: ticket.AvailableTicket === 0,
    SubDetails: ticket.SubDetails || [],
    TicketTypeid: ticket.TicketTypeid,
  }));
  // const totalTickets = useMemo(
  //   () => Object.values(selectedTickets).reduce((sum, qty) => sum + qty, 0),
  //   [selectedTickets]
  // );

  const totalTickets = Object.values(selectedTickets).reduce(
    (sum, qty) => sum + qty,
    0
  );

  const totalAmount = Object.entries(selectedTickets).reduce(
    (sum, [ticketName, qty]) => {
      const ticket = ticketData?.find((t) => t.name === ticketName);
      return ticket ? sum + ticket.price * qty : sum;
    },
    0
  );

  const DEFAULT_EVENT_IMAGE = "https://example.com/default-event.png";
  const isSeasonPass = selectedPass === "Season Pass";
  useEffect(() => {
    if (
      venueData.length > 0 &&
      venueData[0].SubDetails?.length > 0 &&
      !selectedVenue
    ) {
      setSelectedVenue(venueData[0].SubDetails[0].EventMasterid);
    }
  }, [venueData, selectedVenue]);
  // useEffect(() => {
  //   if (
  //     selectedPass === "Combo Pass" &&
  //     selectedCombo?.TicketQty &&
  //     selectedVenue &&
  //     dateTimeData.length > 0 &&
  //     selectedDates.length === 0 &&
  //     !selectedTime
  //   ) {
  //     const filteredDates = dateTimeData.filter(
  //       (d) => d.EventMasterid === selectedVenue
  //     );

  //     const uniqueDates = [
  //       ...new Map(
  //         filteredDates.map((item) => [item.EventDate, item])
  //       ).values(),
  //     ];

  //     if (uniqueDates.length >= selectedCombo.TicketQty) {
  //       const initialDates = uniqueDates
  //         .slice(0, selectedCombo.TicketQty)
  //         .map((d) => d.EventDate);
  //       const firstTime = uniqueDates[0]?.EventTime?.[0]?.DisplayTime || "";

  //       setSelectedDates(initialDates);
  //       setSelectedTime(firstTime);
  //     }
  //   }
  // }, [
  //   selectedPass,
  //   selectedCombo,
  //   selectedVenue,
  //   dateTimeData,
  //   selectedDates,
  //   selectedTime,
  // ]);

  const handleNext = () => {
    if (activeStep === 0 && isSeasonPass) {
      setActiveStep((prevStep) => prevStep + 2);
    } else {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    if (activeStep === 2 && isSeasonPass) {
      setActiveStep((prevStep) => prevStep - 2);
    } else {
      setActiveStep((prevStep) => prevStep - 1);
    }
  };

  const isStepValid = () => {
    if (activeStep === 0) {
      return !!selectedPass;
    }

    if (activeStep === 1) {
      if (isSeasonPass) return true;

      if (selectedPass === "Combo Pass") {
        return (
          !!selectedCombo && selectedDates.length === selectedCombo.TicketQty
          // Removed `!!selectedTime`
        );
      }

      if (selectedPass === "Single Day Pass") {
        return selectedDates.length === 1 && !!selectedTime;
      }

      return false;
    }

    if (activeStep === 2) {
      return totalTickets > 0;
    }

    return true;
  };

  const resetFlow = () => {
    const totalAmount = Object.entries(selectedTickets).reduce(
      (sum, [ticketName, qty]) => {
        const ticket = ticketData.find((t) => t.name === ticketName);
        return ticket ? sum + ticket.price * qty : sum;
      },
      0
    );

    const convertTo24HourFormat = (time12h) => {
      const [time, modifier] = time12h.split(" ");
      let [hours, minutes] = time.split(":").map(Number);

      if (modifier === "PM" && hours !== 12) hours += 12;
      if (modifier === "AM" && hours === 12) hours = 0;

      return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
        2,
        "0"
      )}:00`;
    };

    const formatToISO = (dateStr, timeStr) => {
      const convertTo24HourFormat = (time12h) => {
        const [time, modifier] = time12h.split(" ");
        let [hours, minutes] = time.split(":").map(Number);
        if (modifier === "PM" && hours !== 12) hours += 12;
        if (modifier === "AM" && hours === 12) hours = 0;
        return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
          2,
          "0"
        )}:00`;
      };

      try {
        const parsedDate = new Date(dateStr);
        const yyyy = parsedDate.getFullYear();
        const mm = String(parsedDate.getMonth() + 1).padStart(2, "0");
        const dd = String(parsedDate.getDate()).padStart(2, "0");
        const isoDate = `${yyyy}-${mm}-${dd}`;
        const time24 = convertTo24HourFormat(timeStr);

        return `${isoDate}T${time24}`;
      } catch (error) {
        console.error("Invalid date/time:", error);
        return new Date().toISOString().split(".")[0];
      }
    };

    const bookingData = {
      EventMasterid: eventData?.EventMasterid,
      OrganizerLoginId: eventData?.OrganizerLoginid || 0,
      TotalTicketQty: totalTickets,
      BookingDate: formatToISO(selectedDate || selectedDates[0], selectedTime),

      SubDeatils: ticketData
        .map((ticket) => {
          const quantity = selectedTickets[ticket.name] || 0;
          return {
            EventMasterid: eventData?.EventMasterid,
            OrganizerLoginId: eventData?.OrganizerLoginId || 0,
            BookingQty: quantity,
            TicketTypeid: ticket.TicketTypeid,
            EventMaster_Seatins: "",
            ticketPrice: ticket.price,
            total: ticket.price * quantity,
          };
        })
        .filter((ticket) => ticket.BookingQty > 0),

      eventName: eventData?.EventName,
      ticketPrice: totalAmount,
      // bookingFee: 41.22,
      // total: totalAmount + 41.22,
      total: totalAmount,
      ticketType: Object.keys(selectedTickets).join(", "),
      ticketQty: totalTickets,
      venue: venueData
        .flatMap((city) => city.SubDetails)
        .find((v) => v.EventMasterid === selectedVenue)?.EventAddress,
      date: selectedDates.length > 1 ? selectedDates.join(", ") : selectedDate,
      time: selectedTime,

      ticketDetails: ticketData.map((ticket) => {
        const quantity = selectedTickets[ticket.name] || 0;
        return {
          ticketName: ticket.name,
          ticketPrice: ticket.price,
          quantity,
          total: ticket.price * quantity,
        };
      }),
      EventImage: {
        Event_FilePath:
          eventData?.EventImage?.Event_FilePath || DEFAULT_EVENT_IMAGE,
      },
    };

    const eventMasterId = eventData?.EventMasterid;

    if (eventMasterId) {
      navigate(`/event/booking-summary/${eventMasterId}`, {
        state: bookingData,
      });
    } else {
      console.error("EventMasterId is missing.");
    }

    setActiveStep(0);
    setSelectedVenue("");
    setSelectedDate("");
    setSelectedTime("");
    setSelectedTickets({});
  };
  const handleCloseClick = () => {
    setOpen(true);
  };
  const handleCancelConfirm = () => {
    setOpen(false);
    // navigate(`/event/${Eventmaster?.EventMasterid}/booking-flow`);
    navigate(-1);
  };

  const handleCancelDismiss = () => {
    setOpen(false);
  };

  const toggleDateSelection = (date) => {
    const isSelected = selectedDates.includes(date);
    const limit = selectedCombo?.TicketQty || 1;

    if (isSelected) {
      setSelectedDates((prev) => prev.filter((d) => d !== date));
    } else if (selectedDates.length < limit) {
      setSelectedDates((prev) => [...prev, date]);
    }
  };

  return (
    <Box sx={{ px: 0, py: 2 }}>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mb={2}
        px={2}
      >
        {/* Left: Logo */}
        <Box display="flex" alignItems="center" gap={1}>
          <Box
            component="img"
            src={images.logo}
            alt="Logo"
            sx={{ height: "auto", maxWidth: "100%", objectFit: "contain" }}
          />
        </Box>

        {/* Center: Back + Title + Cancel */}
        <Box display="flex" alignItems="center" gap={1}>
          {/* Back Arrow */}
          <IconButton onClick={() => navigate(-1)}>
            <ArrowBackIosNewIcon />
          </IconButton>

          {/* Event Title */}
          {eventData?.EventName && (
            <Typography variant="h6" fontWeight="600" textAlign="center">
              {eventData.EventName}
            </Typography>
          )}

          {/* Cancel Button */}
          <IconButton onClick={handleCloseClick}>
            <CloseIcon />
          </IconButton>
          {/* Confirmation Dialog */}
          <Dialog
            open={open}
            onClose={handleCancelDismiss}
            maxWidth="xs"
            fullWidth
            PaperProps={{
              sx: {
                boxShadow: "0px 10px 40px rgba(25, 118, 210, 0.2)",
                borderRadius: 2,
              },
            }}
          >
            <DialogTitle sx={{ textAlign: "center" }}>
              <Typography fontWeight="bold">Cancel Transaction?</Typography>
            </DialogTitle>
            <DialogContent>
              <Typography textAlign="center" color="text.secondary">
                Upon canceling, you will be taken to the event detail page.
              </Typography>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
              <Button
                variant="outlined"
                color="primary"
                onClick={handleCancelConfirm}
              >
                Yes, Cancel
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={handleCancelDismiss}
              >
                No
              </Button>
            </DialogActions>
          </Dialog>
        </Box>

        {/* Right spacer to balance layout visually */}
        <Box sx={{ width: 40 }} />
      </Box>
      <Divider
        sx={{
          borderColor: "#0000001f",
          borderBottomWidth: 1,
          marginBottom: 5,
        }}
      />

      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 5 }}>
        {steps.map((label, index) => (
          <Step key={label}>
            <StepLabel
              StepIconComponent={(props) => (
                <StepIcon
                  {...props}
                  style={{
                    pointerEvents:
                      isSeasonPass && index === 1 ? "none" : "auto",
                    opacity: isSeasonPass && index === 1 ? 0.4 : 1,
                  }}
                />
              )}
              optional={
                isSeasonPass && index === 1 ? (
                  <Typography variant="caption" color="textSecondary">
                    Skipped
                  </Typography>
                ) : null
              }
            >
              {label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>

      <Card
        elevation={4}
        sx={{
          maxWidth: 610,
          mx: "auto",
          p: 3,
          borderRadius: 4,
          backgroundColor: "#fff",
        }}
      >
        {/* Step 1: Venue */}
        {activeStep === 0 && (
          <>
            {isVenuesLoading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <Box key={i} sx={{ mb: 3 }}>
                    <Skeleton variant="text" width={120} height={24} />
                    <Skeleton
                      variant="rectangular"
                      height={60}
                      sx={{ borderRadius: 2, mt: 1 }}
                    />
                    <Skeleton
                      variant="rectangular"
                      height={60}
                      sx={{ borderRadius: 2, mt: 1 }}
                    />
                  </Box>
                ))
              : venueData.map((cityData) => (
                  <Box key={cityData.CityId} sx={{ mb: 3 }}>
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      gutterBottom
                    >
                      {cityData.CityName}
                    </Typography>

                    {cityData.SubDetails.map((venue) => (
                      <Box
                        key={venue.EventMasterid}
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          borderRadius: 2,
                          p: 2,
                          mb: 1,
                          backgroundColor:
                            selectedVenue === venue.EventMasterid
                              ? "#dbf0ff"
                              : "#fff",
                          border:
                            selectedVenue === venue.EventMasterid
                              ? "1px solid #1976d2"
                              : "1px solid #ddd",
                          transition: "all 0.2s",
                          "&:hover": {
                            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                            backgroundColor: "#f0faff",
                          },
                        }}
                      >
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedVenue === venue.EventMasterid}
                              onChange={() => {
                                setSelectedVenue(venue.EventMasterid);
                                setSelectedDate("");
                                setSelectedTime("");
                              }}
                            />
                          }
                          label={
                            <Box>
                              <Typography fontWeight="bold">
                                {venue.EventName}
                              </Typography>
                              <Typography
                                variant="subtitle2"
                                color="text.secondary"
                              >
                                {venue.EventFromDate === venue.EventToDate
                                  ? venue.EventFromDate
                                  : `${venue.EventFromDate} to ${venue.EventToDate}`}{" "}
                                | {venue.Event_Time_Duration}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {venue.EventAddress}
                              </Typography>
                            </Box>
                          }
                        />
                      </Box>
                    ))}
                  </Box>
                ))}
          </>
        )}

        {/* Step 2: Date & Time (Hidden if season pass) */}
        {activeStep === 1 && !isSeasonPass && (
          <>
            {/* Combo Pass: Select combo quantity */}
            {selectedPass === "Combo Pass" && (
              <>
                <Typography variant="h6" fontWeight="bold" mb={2}>
                  Select Combo Quantity
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={2}>
                  {isComboQtyLoading ? (
                    Array.from({ length: 2 }).map((_, i) => (
                      <Skeleton
                        key={i}
                        variant="rectangular"
                        width={120}
                        height={60}
                      />
                    ))
                  ) : ComboQtyData?.length ? (
                    ComboQtyData.map((combo, index) => (
                      <Button
                        key={index}
                        variant={
                          selectedCombo === combo ? "contained" : "outlined"
                        }
                        onClick={() => setSelectedCombo(combo)}
                        sx={{ px: 4, py: 1, minWidth: 150 }}
                      >
                        {combo.TicketQty} Tickets
                      </Button>
                    ))
                  ) : (
                    <Typography>No combo data found</Typography>
                  )}
                </Box>
              </>
            )}

            {/* Date/Time Selection: For Single Day Pass or Combo Pass with selected combo */}
            {(selectedPass === "Single Day Pass" ||
              (selectedPass === "Combo Pass" && selectedCombo)) && (
              <>
                {isDateTimeLoading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <Box key={i} sx={{ mb: 3 }}>
                      <Skeleton variant="text" width={120} height={24} />
                      <Skeleton
                        variant="rectangular"
                        height={60}
                        sx={{ borderRadius: 2, mt: 1 }}
                      />
                      <Skeleton
                        variant="rectangular"
                        height={60}
                        sx={{ borderRadius: 2, mt: 1 }}
                      />
                    </Box>
                  ))
                ) : (
                  <>
                    <Typography variant="h6" fontWeight="bold" mb={2} mt={2}>
                      Select Date
                      {/* <Box
                        component="span"
                        sx={{
                          color: "secondary.main",
                          fontWeight: "bold",
                          display: "inline",
                        }}
                      >
                        {selectedCombo?.TicketQty || 1} Dates
                      </Box> */}
                    </Typography>

                    <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
                      {dateTimeData
                        .filter(
                          (event) => event.EventMasterid === selectedVenue
                        )
                        .map((event) => {
                          const date = event.EventDate;
                          const isSelected = selectedDates.includes(date);
                          return (
                            <Button
                              key={date}
                              variant={isSelected ? "contained" : "outlined"}
                              onClick={() => toggleDateSelection(date)}
                              disabled={
                                !isSelected &&
                                selectedDates.length >=
                                  (selectedCombo?.TicketQty || 1)
                              }
                            >
                              {new Date(date).toLocaleDateString("en-GB", {
                                weekday: "short",
                                day: "2-digit",
                                month: "short",
                              })}
                            </Button>
                          );
                        })}
                    </Box>

                    {/* Show Time options only after all dates selected */}
                    {selectedDates.length ===
                      (selectedCombo?.TicketQty || 1) && (
                      <>
                        <Typography
                          variant="h6"
                          fontWeight="bold"
                          mt={3}
                          mb={1}
                        >
                          Select Time
                        </Typography>

                        <Box display="flex" gap={2} flexWrap="wrap">
                          {dateTimeData
                            .find(
                              (event) => event.EventMasterid === selectedVenue
                            )
                            ?.EventTime.map((timeObj) => (
                              <Button
                                key={timeObj.DisplayTime}
                                variant={
                                  selectedTime === timeObj.DisplayTime
                                    ? "contained"
                                    : "outlined"
                                }
                                onClick={() =>
                                  setSelectedTime(timeObj.DisplayTime)
                                }
                              >
                                {timeObj.DisplayTime}
                              </Button>
                            ))}
                        </Box>
                      </>
                    )}
                  </>
                )}
              </>
            )}
          </>
        )}

        {/* Step 3: Tickets */}
        {activeStep === 2 && (
          <>
            <Typography variant="h6" fontWeight="bold" mb={1} color="#333">
              Select Tickets
            </Typography>
            <Typography variant="body2" mb={2} color="textSecondary">
              You can add up to 10 tickets only
            </Typography>
            {isTicketTypeLoading ? (
              <Stack spacing={2}>
                {[...Array(3)].map((_, i) => (
                  <Skeleton
                    key={i}
                    variant="rectangular"
                    height={100}
                    sx={{ borderRadius: 2 }}
                  />
                ))}
              </Stack>
            ) : (
              <Stack spacing={2}>
                {ticketOptions.toUpperCase?.map((ticket) => {
                  const quantity = selectedTickets[ticket.name] || 0;
                  const isAdded = quantity > 0;

                  return (
                    <Box
                      key={ticket.name}
                      display="flex"
                      justifyContent="space-between"
                      alignItems="flex-start"
                      px={2}
                      py={1.5}
                      borderRadius={2}
                      boxShadow="0 2px 6px rgba(0, 0, 0, 0.06)"
                      bgcolor="#fafafa"
                      border="1px solid #e0e0e0"
                    >
                      {/* Left Section */}
                      <Box flexGrow={1} pr={2}>
                        <Typography fontWeight="bold" color="#212121">
                          {ticket.name.toUpperCase()}
                        </Typography>

                        {/* Ticket Price and Fast Filling */}
                        <Box display="flex" alignItems="center" mt={0.5}>
                          <Typography
                            variant="body2"
                            fontWeight={500}
                            color="text.secondary"
                          >
                            <MdCurrencyRupee
                              style={{
                                fontSize: "1rem",
                                marginRight: 4,
                                verticalAlign: "middle",
                              }}
                            />
                            {ticket.price.toLocaleString("en-IN")} / person
                          </Typography>
                          {ticket.fastFilling && (
                            <Typography
                              variant="body2"
                              color="#ff5722"
                              ml={1}
                              fontWeight={500}
                            >
                              | Fast Filling
                            </Typography>
                          )}
                        </Box>

                        {/* Date and Time */}
                        {(selectedDate || selectedTime) && (
                          <Box mt={0.5}>
                            {selectedDate && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                📅{" "}
                                {new Date(selectedDate).toLocaleDateString(
                                  "en-GB",
                                  {
                                    weekday: "short",
                                    day: "2-digit",
                                    month: "short",
                                  }
                                )}
                              </Typography>
                            )}
                            {selectedTime && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                ml={1}
                              >
                                🕒 {selectedTime}
                              </Typography>
                            )}
                          </Box>
                        )}

                        {/* Accordion for SubDetails */}
                        {ticket.SubDetails?.length > 0 && (
                          <Accordion
                            elevation={0}
                            sx={{
                              mt: 0,
                              bgcolor: "#f9f9f9",

                              "&:before": { display: "none" },
                              "& .MuiAccordionSummary-root": {
                                minHeight: 40,
                                px: 0,
                              },
                              "& .MuiAccordionDetails-root": {
                                p: 0,
                              },
                            }}
                          >
                            <AccordionSummary
                              expandIcon={false}
                              sx={{
                                px: 1,

                                "& .MuiAccordionSummary-content": {
                                  margin: 0,
                                  fontSize: "0.85rem",
                                  fontWeight: 600,
                                  color: "#8e24aa",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                },
                              }}
                            >
                              <Box display="flex" alignItems="center" gap={1}>
                                <ConfirmationNumberIcon
                                  sx={{ fontSize: "1rem", color: "#d81b60" }}
                                />
                                <Typography
                                  component="span"
                                  sx={{
                                    fontSize: "0.85rem",
                                    fontWeight: 600,
                                    color: "#8e24aa",
                                  }}
                                >
                                  View Ticket Details
                                </Typography>
                                <ExpandMoreIcon
                                  sx={{ fontSize: "1rem", color: "#8e24aa" }}
                                />
                              </Box>
                            </AccordionSummary>

                            <AccordionDetails>
                              <ul style={{ margin: 0, paddingLeft: 16 }}>
                                {ticket.SubDetails.map((detail, idx) => (
                                  <li
                                    key={idx}
                                    style={{
                                      fontSize: "0.85rem",
                                      color: "#444",
                                      marginBottom: 6,
                                      lineHeight: 1.5,
                                      listStyleType: "disc",
                                    }}
                                  >
                                    {detail.TicketTypeDeatils}
                                  </li>
                                ))}
                              </ul>
                            </AccordionDetails>
                          </Accordion>
                        )}

                        {/* Per-ticket total */}
                        {quantity > 0 && (
                          <Typography
                            variant="body2"
                            fontWeight={500}
                            color="#a84fff"
                            mt={0.5}
                          >
                            {quantity} Ticket{quantity > 1 ? "s" : ""} | Total:{" "}
                            <MdCurrencyRupee
                              style={{
                                fontSize: "0.8rem",
                                verticalAlign: "middle",
                              }}
                            />
                            {(ticket.price * quantity).toLocaleString("en-IN")}
                          </Typography>
                        )}
                      </Box>

                      {/* Right-side Buttons */}
                      <Box display="flex" alignItems="center">
                        {ticket.isSoldOut ? (
                          <Typography color="error" fontWeight={600}>
                            Sold Out
                          </Typography>
                        ) : !isAdded ? (
                          <Button
                            variant="contained"
                            onClick={() => {
                              const total = Object.values(
                                selectedTickets
                              ).reduce((sum, qty) => sum + qty, 0);

                              if (total < 10) {
                                setSelectedTickets((prev) => ({
                                  ...prev,
                                  [ticket.name]: 1,
                                }));
                              } else {
                                alert(
                                  "You can select a maximum of 10 tickets."
                                );
                              }
                            }}
                            sx={{
                              backgroundColor: "#a84fff",
                              color: "#fff",
                              borderRadius: "20px",
                              textTransform: "none",
                              px: 3,
                              py: 1,
                              fontWeight: 600,
                              "&:hover": {
                                backgroundColor: "#922edf",
                              },
                            }}
                            disabled={
                              quantity >= 10 ||
                              totalTickets >= 10 ||
                              quantity >= ticket.available
                            }
                          >
                            Add
                          </Button>
                        ) : (
                          <Box display="flex" alignItems="center" gap={1}>
                            <Button
                              variant="outlined"
                              onClick={() =>
                                setSelectedTickets((prev) => {
                                  const newQty = quantity - 1;
                                  if (newQty <= 0) {
                                    const { [ticket.name]: _, ...rest } = prev;
                                    return rest;
                                  }
                                  return {
                                    ...prev,
                                    [ticket.name]: newQty,
                                  };
                                })
                              }
                              disabled={quantity <= 0}
                              sx={{
                                width: 28,
                                height: 28,
                                minWidth: 28,
                                borderRadius: "50%",
                                borderColor: "#a84fff",
                                color: "#a84fff",
                                fontWeight: "bold",
                                padding: 0,
                                lineHeight: 1,
                                "&:hover": {
                                  borderColor: "#922edf",
                                  backgroundColor: "#f3e5f5",
                                },
                              }}
                            >
                              −
                            </Button>

                            <Typography fontWeight={600}>{quantity}</Typography>

                            <Button
                              variant="outlined"
                              onClick={() =>
                                setSelectedTickets((prev) => ({
                                  ...prev,
                                  [ticket.name]: quantity + 1,
                                }))
                              }
                              disabled={
                                quantity >= 10 ||
                                totalTickets >= 10 ||
                                quantity >= ticket.available
                              }
                              sx={{
                                width: 28,
                                height: 28,
                                minWidth: 28,
                                borderRadius: "50%",
                                borderColor: "#a84fff",
                                color: "#a84fff",
                                fontWeight: "bold",
                                padding: 0,
                                lineHeight: 1,
                                "&:hover": {
                                  borderColor: "#922edf",
                                  backgroundColor: "#f3e5f5",
                                },
                              }}
                            >
                              +
                            </Button>
                          </Box>
                        )}
                      </Box>
                    </Box>
                  );
                })}
              </Stack>
            )}
          </>
        )}

        {/* Navigation Buttons */}
        <Box mt={4}>
          <Grid container alignItems="center" justifyContent="space-between">
            {/* Back Button */}
            <Grid item>
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  px: 3,
                  py: 1,
                }}
              >
                Previous
              </Button>
            </Grid>

            {/* Next or Confirm Button */}
            <Grid item>
              {activeStep < steps.length - 1 ? (
                // "Next" Button when not at the last step
                <Button
                  variant="contained"
                  disabled={!isStepValid()}
                  onClick={handleNext}
                  sx={{
                    backgroundColor: "#a84fff",
                    color: "#fff",
                    borderRadius: "8px",
                    textTransform: "none",
                    px: 4,
                    py: 1,
                    fontWeight: 600,
                    "&:hover": {
                      backgroundColor: "#922edf",
                    },
                  }}
                >
                  Next
                </Button>
              ) : (
                <>
                  {/* Show Total Amount only when booking confirmation is needed */}
                  {totalTickets > 0 && (
                    <Box display="flex" alignItems="center" gap={2}>
                      <Typography fontWeight={600}>
                        Total:{" "}
                        <MdCurrencyRupee style={{ verticalAlign: "middle" }} />
                        {Object.entries(selectedTickets)
                          .reduce((sum, [ticketName, qty]) => {
                            const ticket = ticketData.find(
                              (t) => t.name === ticketName
                            );
                            return ticket ? sum + ticket.price * qty : sum;
                          }, 0)
                          .toLocaleString("en-IN")}
                      </Typography>

                      <Button
                        variant="contained"
                        onClick={resetFlow}
                        disabled={
                          selectedPass !== "Season Pass" &&
                          (!selectedDates.length || !selectedTime)
                        }
                        sx={{
                          backgroundColor: "#a84fff",
                          color: "#fff",
                          borderRadius: "8px",
                          textTransform: "none",
                          px: 4,
                          py: 1,
                          fontWeight: 600,
                          "&:hover": {
                            backgroundColor: "#922edf",
                          },
                        }}
                      >
                        Proceed to Pay
                      </Button>
                    </Box>
                  )}
                </>
              )}
            </Grid>
          </Grid>
        </Box>
      </Card>
    </Box>
  );
}
