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
} from "@mui/material";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { MdCurrencyRupee } from "react-icons/md";
const steps = ["Venue", "Date & Time", "Tickets"];

const venues = [
  {
    City: "Surat",
    name: "City Hall",
    heading: "Bharat Leading Startup",
    venue: "Dumas Road ,Opp Airport,surat,dumas,gujarat,394550",
    dates: {
      "2025-05-01": ["6:00 PM", "8:00 PM"],
      "2025-05-02": ["7:00 PM"],
    },
    capacity: 500,
    type: "Concert Hall",
    rating: 4.5,
    Hours: "9:00 AM - 6:00 PM",
  },
  {
    City: "Navsari",
    name: "Grand Theater",
    heading: "Bharat Leading Startup",
    dates: {
      "2025-05-03": ["5:00 PM", "9:00 PM"],
      "2025-05-04": ["6:30 PM"],
    },
    capacity: 800,
    type: "Movie Theater",
    rating: 4.7,
    Hours: "10:00 AM - 11:00 PM",
  },
];
const tickets = [
  { name: "Balcony 2nd Deck", price: 999, fastFilling: true },
  { name: "Balcony 1st Deck", price: 1299 },
  { name: "Silver", price: 1499, fastFilling: true },
  { name: "Gold", price: 1999 },
  { name: "Platinum", price: 2499 },
  { name: "Diamond", price: 2999 },
];
export default function BookingFlow() {
  const { id } = useParams();
  const [activeStep, setActiveStep] = useState(0);
  const [selectedVenue, setSelectedVenue] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedTicket, setSelectedTicket] = useState("");
  const [selectedTickets, setSelectedTickets] = useState({});
  const totalTickets = Object.values(selectedTickets).reduce(
    (sum, qty) => sum + qty,
    0
  );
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
    if (activeStep === 2) return !!selectedTicket;
    return true;
  };

  const resetFlow = () => {
    setActiveStep(0);
    setSelectedVenue("");
    setSelectedDate("");
    setSelectedTime("");
    setSelectedTicket("");
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" textAlign="center" mb={3}>
        Booking for Event ID: {id}
      </Typography>

      <Stepper
        activeStep={activeStep}
        alternativeLabel
        sx={{
          mb: 4,
          ".MuiStepIcon-root.Mui-completed": {
            color: "#a84fff",
          },
          ".MuiStepIcon-root.Mui-active": {
            color: "#a84fff",
          },
        }}
      >
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Card
        elevation={4}
        sx={{
          maxWidth: 600,
          mx: "auto",
          p: 3,
          borderRadius: 4,
          backgroundColor: "#fff",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.05)",
        }}
      >
        {/* Step 1: Venue */}
        {activeStep === 0 && (
          <>
            <Typography variant="h6" mb={2}>
              Choose a Venue
            </Typography>

            {Array.from(
              new Map(venues.map((v) => [v.City || "Other", []])).keys()
            ).map((city) => (
              <Box key={city} sx={{ mb: 3 }}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  {city}
                </Typography>

                {venues
                  .filter((v) => (v.City || "Other") === city)
                  .map((venue) => (
                    <Box
                      key={venue.name}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        border: "1px solid #ddd",
                        borderRadius: 2,
                        p: 2,
                        mb: 1,
                        backgroundColor:
                          selectedVenue === venue.name ? "#e0f7fa" : "#fff",
                      }}
                    >
                      <Box>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedVenue === venue.name}
                              onChange={() => {
                                setSelectedVenue(venue.name);
                                setSelectedDate("");
                                setSelectedTime("");
                              }}
                              sx={{
                                "&.Mui-checked": { color: "#a84fff" }, // Updated color
                                "&:hover": {
                                  backgroundColor: "#fbe9e7",
                                  borderRadius: 1,
                                },
                              }}
                            />
                          }
                          label={
                            <Box>
                              <Typography fontWeight="bold">
                                {venue.name}
                              </Typography>
                              <Typography
                                variant="subtitle2"
                                color="text.secondary"
                              >
                                {venue.heading}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {venue.venue}
                              </Typography>
                            </Box>
                          }
                        />
                      </Box>

                      {/* Arrow to proceed to the next step */}
                      <Box sx={{ cursor: "pointer" }}>
                        <Typography
                          variant="body2"
                          color="primary"
                        ></Typography>
                      </Box>
                    </Box>
                  ))}
              </Box>
            ))}
          </>
        )}

        {/* Step 2: Date & Time */}
        {activeStep === 1 && (
          <>
            <Typography variant="h6" fontWeight="bold" mb={2} color="#212121">
              Select Date
            </Typography>

            <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
              {Object.keys(
                venues.find((v) => v.name === selectedVenue)?.dates || {}
              ).map((date) => (
                <Button
                  key={date}
                  variant={selectedDate === date ? "contained" : "outlined"}
                  onClick={() => {
                    setSelectedDate(date);
                    setSelectedTime("");
                  }}
                  sx={{
                    backgroundColor:
                      selectedDate === date ? "#32cd32" : "transparent",
                    color: selectedDate === date ? "#fff" : "#333",
                    borderColor: "#32cd32",
                    borderRadius: 2,
                    fontWeight: 500,
                    textTransform: "none",
                    px: 3,
                    py: 1,
                    "&:hover": {
                      backgroundColor:
                        selectedDate === date
                          ? "#28a745"
                          : "rgba(50, 205, 50, 0.1)",
                    },
                  }}
                >
                  {new Date(date).toLocaleDateString("en-GB", {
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
                  {venues
                    .find((v) => v.name === selectedVenue)
                    ?.dates[selectedDate]?.map((time) => (
                      <Button
                        key={time}
                        variant={
                          selectedTime === time ? "contained" : "outlined"
                        }
                        onClick={() => setSelectedTime(time)}
                        sx={{
                          backgroundColor:
                            selectedTime === time ? "#32cd32" : "transparent",
                          color: selectedTime === time ? "#fff" : "#333",
                          borderColor: "#32cd32",
                          borderRadius: 2,
                          fontWeight: 500,
                          textTransform: "none",
                          px: 3,
                          py: 1,
                          "&:hover": {
                            backgroundColor:
                              selectedTime === time
                                ? "#28a745"
                                : "rgba(50, 205, 50, 0.1)",
                          },
                        }}
                      >
                        {time}
                      </Button>
                    ))}
                </Box>
              </>
            )}
          </>
        )}

        {/* Step 3: Tickets */}
        {activeStep === 2 && (
          <>
            <Typography variant="h6" fontWeight="bold" mb={1}>
              Select Tickets
            </Typography>
            <Typography variant="body2" mb={2} color="textSecondary">
              You can add up to 10 tickets only
            </Typography>

            <Stack spacing={2}>
              {tickets.map((ticket) => {
                const quantity = selectedTickets[ticket.name] || 0;
                const isAdded = quantity > 0;

                return (
                  <Box
                    key={ticket.name}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    px={2}
                    py={1.5}
                    borderRadius={2}
                    boxShadow={2}
                    bgcolor="#fff"
                    border="1px solid #e0e0e0"
                  >
                    {/* Ticket Info */}
                    <Box>
                      <Typography fontWeight="bold">
                        {ticket.name.toUpperCase()}
                      </Typography>

                      <Typography variant="body2" color="textSecondary">
                        <Box
                          component="span"
                          display="flex"
                          alignItems="center"
                          fontWeight={500}
                        >
                          <MdCurrencyRupee
                            style={{ fontSize: "1rem", marginRight: 2 }}
                          />
                          {ticket.price.toLocaleString("en-IN")}
                          {ticket.fastFilling && (
                            <span
                              style={{
                                color: "#d2691e",
                                fontWeight: 500,
                                marginLeft: 4,
                              }}
                            >
                              | Fast Filling
                            </span>
                          )}
                        </Box>
                      </Typography>
                    </Box>

                    {/* Quantity Buttons or Add */}
                    {!isAdded ? (
                      <Button
                        variant="outlined"
                        color="error"
                        onClick={() =>
                          setSelectedTickets((prev) => ({
                            ...prev,
                            [ticket.name]: 1,
                          }))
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
                          sx={{ minWidth: 32, px: 1 }}
                        >
                          −
                        </Button>
                        <Typography>{quantity}</Typography>
                        <Button
                          variant="outlined"
                          onClick={() =>
                            setSelectedTickets((prev) => ({
                              ...prev,
                              [ticket.name]: quantity + 1,
                            }))
                          }
                          disabled={totalTickets >= 10}
                          sx={{ minWidth: 32, px: 1 }}
                        >
                          +
                        </Button>
                      </Box>
                    )}
                  </Box>
                );
              })}
            </Stack>
          </>
        )}

        {/* Navigation Buttons */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
          <Button disabled={activeStep === 0} onClick={handleBack}>
            Back
          </Button>
          {activeStep < steps.length - 1 ? (
            <Button
              variant="contained"
              disabled={!isStepValid()}
              onClick={handleNext}
              sx={{
                backgroundColor: "#a84fff", // Updated color
                "&:hover": { backgroundColor: "#9c4fff" },
                px: 4,
                borderRadius: 3,
              }}
            >
              Next
            </Button>
          ) : (
            <Button
              variant="contained"
              color="success"
              disabled={!isStepValid()}
              onClick={resetFlow}
              sx={{
                backgroundColor: "#a84fff", // Updated color
                "&:hover": { backgroundColor: "#9c4fff" },
              }}s
            >
              Confirm Booking
            </Button>
          )}
        </Box>
      </Card>
    </Box>
  );
}
