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
} from "@mui/material";
import { useParams } from "react-router-dom";
import { useState } from "react";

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

export default function BookingFlow() {
  const { id } = useParams();
  const [activeStep, setActiveStep] = useState(0);
  const [selectedVenue, setSelectedVenue] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedTicket, setSelectedTicket] = useState("");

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

      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Card
        elevation={3}
        sx={{
          maxWidth: 600,
          mx: "auto",
          p: 3,
          borderRadius: 3,
          backgroundColor: "#f9f9f9",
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
                            />
                          }
                          label={
                            <Box>
                              <Typography fontWeight="bold">
                                {venue.name}
                              </Typography>
                              <Typography
                                variant="h6"
                                fontWeight="bold"
                                color="text.secondary"
                              >
                                {venue.heading || "Heading not available"}
                              </Typography>

                              {Object.keys(venue.dates).length > 0 && (
                                <Box>
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                  >
                                    <strong>
                                      {Object.keys(venue.dates)[0]}
                                    </strong>
                                  </Typography>
                                </Box>
                              )}
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {venue.venue || "Address not available"}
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
            <Typography variant="h6" mb={2}>
              Select Date
            </Typography>
            {Object.keys(
              venues.find((v) => v.name === selectedVenue)?.dates || {}
            ).map((date) => (
              <FormControlLabel
                key={date}
                control={
                  <Checkbox
                    checked={selectedDate === date}
                    onChange={() => {
                      setSelectedDate(date);
                      setSelectedTime("");
                    }}
                    sx={{
                      color: selectedDate === date ? "blue" : "initial",
                    }}
                  />
                }
                label={date}
              />
            ))}

            {selectedDate && (
              <>
                <Typography variant="h6" mt={3} mb={1}>
                  Available Times
                </Typography>
                {venues
                  .find((v) => v.name === selectedVenue)
                  ?.dates[selectedDate]?.map((time) => (
                    <FormControlLabel
                      key={time}
                      control={
                        <Checkbox
                          checked={selectedTime === time}
                          onChange={() => setSelectedTime(time)}
                          sx={{
                            color: selectedTime === time ? "blue" : "initial",
                          }}
                        />
                      }
                      label={time}
                    />
                  ))}
              </>
            )}
          </>
        )}
        {/* Step 3: Tickets */}
        {activeStep === 2 && (
          <>
            <Typography variant="h6" mb={2}>
              Select Your Ticket Type
            </Typography>

            <FormControlLabel
              control={
                <Checkbox
                  checked={selectedTicket === "Silver"}
                  onChange={() => setSelectedTicket("Silver")}
                />
              }
              label="Silver - ₹300"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={selectedTicket === "Gold"}
                  onChange={() => setSelectedTicket("Gold")}
                />
              }
              label="Gold - ₹500"
            />
          </>
        )}

        {/* Navigation Buttons */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
          <Button disabled={activeStep === 0} onClick={handleBack}>
            Back
          </Button>
          {activeStep < steps.length - 1 ? (
            <Button
              variant="contained"
              disabled={!isStepValid()}
              onClick={handleNext}
            >
              Next
            </Button>
          ) : (
            <Button
              variant="contained"
              color="success"
              disabled={!isStepValid()}
              onClick={resetFlow}
            >
              Confirm Booking
            </Button>
          )}
        </Box>
      </Card>
    </Box>
  );
}
