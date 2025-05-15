import {
  Box,
  Button,
  Card,
  Checkbox,
  FormControlLabel,
  Step,
  StepLabel,
  Stepper,
  Typography,
  Stack,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import Skeleton from "@mui/material/Skeleton";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import { MdCurrencyRupee } from "react-icons/md";
import { skipToken } from "@reduxjs/toolkit/query";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  useGetEventsDateTimeQuery,
  useGetListofVenuesQuery,
  useGetTicketTypeQuery,
} from "../../Redux/Apislice/CityWiseSearch";

const steps = ["Venue", "Date & Time", "Tickets"];

export default function BookingFlow() {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedVenue, setSelectedVenue] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedTickets, setSelectedTickets] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const { eventData } = location.state || {};

  const { data: venueData = [], isLoading: isVenuesLoading } =
    useGetListofVenuesQuery({
      eventMasterId: eventData?.EventMasterid,
      OrganizerLoginid: eventData?.OrganizerLoginid,
    });

  const { data: dateTimeData = [], isLoading: isDateTimeLoading } =
    useGetEventsDateTimeQuery(
      selectedVenue ? { eventMasterId: selectedVenue } : skipToken
    );

  const { data: ticketTypeData = [], isLoading: isTicketTypeLoading } =
    useGetTicketTypeQuery({
      eventMasterId: eventData?.EventMasterid,
    });

  const ticketData = ticketTypeData.map((ticket) => ({
    name: ticket.TicketType,
    price: ticket.Price,
    available: ticket.AvailableTicket,
    fastFilling: ticket.AvailableTicket > 0 && ticket.AvailableTicket <= 10,
    isSoldOut: ticket.AvailableTicket === 0,
    SubDetails: ticket.SubDetails || [],
    TicketTypeid: ticket.TicketTypeid,
  }));
  const totalTickets = useMemo(
    () => Object.values(selectedTickets).reduce((sum, qty) => sum + qty, 0),
    [selectedTickets]
  );

  const DEFAULT_EVENT_IMAGE = "https://example.com/default-event.png";
  useEffect(() => {
    if (
      venueData.length > 0 &&
      venueData[0].SubDetails?.length > 0 &&
      !selectedVenue
    ) {
      setSelectedVenue(venueData[0].SubDetails[0].EventMasterid);
    }
  }, [venueData, selectedVenue]);
  useEffect(() => {
    if (selectedVenue && dateTimeData.length > 0 && !selectedDate) {
      const filtered = dateTimeData.filter(
        (d) => d.EventMasterid === selectedVenue
      );

      if (filtered.length > 0) {
        const firstDate = filtered[0].EventDate;
        const firstTime = filtered[0].EventTime?.[0]?.DisplayTime || "";

        setSelectedDate(firstDate);
        setSelectedTime(firstTime);
      }
    }
  }, [selectedVenue, dateTimeData, selectedDate]);

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep((prev) => prev - 1);
    }
  };

  const isStepValid = () => {
    if (activeStep === 0) return !!selectedVenue;
    if (activeStep === 1) return !!selectedDate && !!selectedTime;
    if (activeStep === 2) return totalTickets > 0;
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
      BookingDate: formatToISO(selectedDate, selectedTime),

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
      date: selectedDate,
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

  return (
    <Box sx={{ p: 4 }}>
      {eventData?.EventName && (
        <Typography variant="h5" textAlign="center" mb={3}>
          {eventData.EventName}
        </Typography>
      )}

      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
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

        {/* Step 2: Date & Time */}
        {activeStep === 1 && selectedVenue && (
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
                <Typography variant="h6" fontWeight="bold" mb={2}>
                  Select Date
                </Typography>
                <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
                  {dateTimeData
                    .filter((event) => event.EventMasterid === selectedVenue)
                    .map((event) => (
                      <Button
                        key={`${event.EventMasterid}-${event.EventDate}`}
                        variant={
                          selectedDate === event.EventDate
                            ? "contained"
                            : "outlined"
                        }
                        onClick={() => {
                          setSelectedDate(event.EventDate);

                          const matchedEvent = dateTimeData.find(
                            (d) =>
                              d.EventMasterid === selectedVenue &&
                              d.EventDate === event.EventDate
                          );
                          setSelectedTime(
                            matchedEvent?.EventTime?.[0]?.DisplayTime || ""
                          );
                        }}
                      >
                        {new Date(event.EventDate).toLocaleDateString("en-GB", {
                          weekday: "short",
                          day: "2-digit",
                          month: "short",
                        })}
                      </Button>
                    ))}
                </Box>

                {selectedDate && (
                  <>
                    <Typography variant="h6" mt={3} mb={1}>
                      Select Time
                    </Typography>
                    <Box display="flex" gap={2} flexWrap="wrap">
                      {dateTimeData
                        .filter(
                          (event) =>
                            event.EventMasterid === selectedVenue &&
                            event.EventDate === selectedDate
                        )
                        .flatMap((event) =>
                          event.EventTime.map((timeObj) => (
                            <Button
                              key={timeObj.EventDate}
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
                          ))
                        )}
                    </Box>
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
                {ticketData.map((ticket) => {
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
                                setSelectedTickets((prev) => ({
                                  ...prev,
                                  [ticket.name]: quantity - 1,
                                }))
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
                Back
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
