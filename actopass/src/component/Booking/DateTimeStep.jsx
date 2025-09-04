import React from "react";
import { Box, Button, Skeleton, Typography, useTheme } from "@mui/material";

const DateTimeStep = ({
  isSeasonPass,
  selectedPass,
  selectedCombo,
  selectedVenue,
  selectedDates,
  selectedTime,
  ComboQtyData,
  isComboQtyLoading,
  isDateTimeLoading,
  dateTimeData,
  setSelectedCombo,
  toggleDateSelection,
  setSelectedTime,
  setSelectedDate,
  setSelectedDates,
  setSelectedEventDate,
}) => {
  const theme = useTheme();

  if (isSeasonPass) return null;
  const isDisabled = selectedPass === "Session Pass";
  const selectedEvent = dateTimeData
    ?.filter((event) => event.EventMasterid === selectedVenue)
    .find((event) => event.EventDate === selectedDates[0])
    ?.EventTime.find((timeObj) => timeObj.DisplayTime === selectedTime);

  React.useEffect(() => {
    if (selectedEvent?.EventDate) {
      setSelectedEventDate(selectedEvent.EventDate);
    }
  }, [selectedEvent, setSelectedEventDate]);

  // 🟢 Default date/time for first render (Single / Season / etc.)
  React.useEffect(() => {
    if (dateTimeData && dateTimeData.length > 0 && selectedDates.length === 0) {
      const venueEvents = dateTimeData.filter(
        (event) => event.EventMasterid === selectedVenue
      );

      if (venueEvents.length > 0) {
        const firstDate = venueEvents[0]?.EventDate;
        const firstTime = venueEvents[0]?.EventTime?.[0]?.DisplayTime;

        if (firstDate) {
          setSelectedDates([firstDate]);
          setSelectedDate(firstDate);
        }
        if (firstTime) {
          setSelectedTime(firstTime);
        }
        setSelectedEventDate(firstDate);
      }
    }
  }, [dateTimeData, selectedVenue, selectedDates.length]);

  // 🟢 When Combo is selected, auto-pick N dates
  React.useEffect(() => {
    if (
      selectedPass === "Combo Pass" &&
      selectedCombo &&
      dateTimeData &&
      dateTimeData.length > 0
    ) {
      const venueEvents = dateTimeData.filter(
        (event) => event.EventMasterid === selectedVenue
      );

      const limit = selectedCombo?.TicketQty || 1;
      const defaultDates = venueEvents.slice(0, limit).map((e) => e.EventDate);
      const firstDate = venueEvents[0]?.EventDate;
      const firstTime = venueEvents[0]?.EventTime?.[0]?.DisplayTime;

      if (defaultDates.length > 0) {
        setSelectedDates(defaultDates);
        setSelectedDate(firstDate);
      }
      if (firstTime) {
        setSelectedTime(firstTime);
      }
      setSelectedEventDate(firstDate);
    }
  }, [selectedPass, selectedCombo, dateTimeData, selectedVenue]);

  return (
    <>
      {/* Combo Quantity */}
      {selectedPass === "Combo Pass" && (
        <Box
          display="flex"
          sx={{
            overflowX: { xs: "scroll" },
            scrollbarWidth: { xs: "block", md: "none" },
            flexWrap: { xs: "nowrap", sm: "wrap", md: "wrap" },
          }}
          gap={2}
        >
          {/* 🔄 Loading skeletons */}
          {isComboQtyLoading ? (
            Array.from({ length: 2 }).map((_, i) => (
              <Skeleton
                key={i}
                variant="rectangular"
                width={120}
                height={60}
                sx={{ borderRadius: 2 }}
              />
            ))
          ) : ComboQtyData?.length > 0 ? (
            /* ✅ Combo Qty Buttons */
            ComboQtyData.map((combo, index) => {
              const isSelected = selectedCombo === combo;
              return (
                <Button
                  key={index}
                  variant={isSelected ? "contained" : "outlined"}
                  onClick={() => setSelectedCombo(combo)}
                  sx={{
                    width: { xs: "30%", sm: "32%", md: "auto" },
                    px: 3,
                    py: 1.2,
                    borderRadius: "10px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    textTransform: "uppercase",
                    minWidth: 120,
                    borderColor: isSelected
                      ? theme.palette.primary.main
                      : theme.palette.grey[400],
                    backgroundColor: isSelected
                      ? theme.palette.primary.main
                      : "#fff",
                    color: isSelected ? "#fff" : theme.palette.primary.main,
                    boxShadow: isSelected
                      ? "0 4px 12px rgba(148, 47, 250, 0.35)"
                      : "none",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: isSelected
                        ? theme.palette.primary.dark
                        : theme.palette.grey[100],
                      borderColor: theme.palette.primary.main,
                      // transform: "scale(1.05)",
                    },
                  }}
                >
                  {combo.TicketQty} Tickets
                </Button>
              );
            })
          ) : (
            /* ❌ No Data fallback */
            <Box textAlign="center" py={4} width="100%">
              <Typography variant="h6" color="text.secondary" fontWeight={600}>
                No tickets available
              </Typography>
              <Typography variant="body2" color="text.secondary" mt={1}>
                Please check again later.
              </Typography>
            </Box>
          )}
        </Box>
      )}

      {isDisabled && (
        <Typography
          variant="body2"
          color="text.secondary"
          textAlign="center"
          sx={{ mb: 2 }}
        >
          Date & Time selection is fixed for Season Pass and cannot be changed.
        </Typography>
      )}

      {/* Date / Time Selection */}
      {(selectedPass === "Single Day Pass" ||
        (selectedPass === "Combo Pass" && selectedCombo)) && (
        <Box
          sx={{
            opacity: isDisabled ? 0.4 : 1,
            pointerEvents: isDisabled ? "none" : "auto",
            borderRadius: 2,
            backgroundColor: isDisabled
              ? theme.palette.action.hover
              : "transparent",
            p: 0,
            transition: "all 0.3s ease",
          }}
        >
          {isDateTimeLoading ? (
            // loading skeleton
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
          ) : dateTimeData && dateTimeData.length > 0 ? (
            <>
              {/* Date Selection */}
              <Typography
                variant="h6"
                fontWeight="bold"
                textAlign="left"
                gutterBottom
                sx={{ color: theme.palette.text.primary }}
                mb={2}
                mt={2}
              >
                Select Date
              </Typography>

              <Box
                display="flex"
                gap={{ xs: 2, md: 3 }}
                sx={{
                  overflowX: { xs: "scroll" },
                  scrollbarWidth: { xs: "block", md: "none" },
                  flexWrap: { xs: "nowrap", sm: "wrap", md: "wrap" },
                }}
                mb={3}
              >
                {dateTimeData
                  .filter((event) => event.EventMasterid === selectedVenue)
                  .map((event, idx, arr) => {
                    const date = event.EventDate;
                    const dayLabel = arr.length > 1 ? `Day ${idx + 1}` : "";
                    const isSelected = selectedDates.includes(date);

                    return (
                      <Box
                        key={date}
                        textAlign="center"
                        display="flex"
                        flexDirection="column"
                      >
                        {/* 🎨 Day Label as separate badge */}
                        {dayLabel && (
                          <Typography
                            variant="caption"
                            sx={{
                              display: "inline-block",
                              px: 0,
                              py: 0,
                              mb: 0,
                              borderRadius: "8px",
                              fontWeight: 600,
                              fontSize: "0.75rem",
                              color: theme.palette.primary.MainLight,
                            }}
                          >
                            {dayLabel}
                          </Typography>
                        )}

                        {/* Date Button */}
                        <Button
                          variant={isSelected ? "contained" : "outlined"}
                          onClick={() => toggleDateSelection(date, dayLabel)}
                          disabled={isDisabled}
                          sx={{
                            width: { xs: "90px", sm: "150px", md: "auto" },
                            px: { xs: 2, sm: 3, md: 3 },
                            py: 1,
                            borderRadius: 2,
                            fontWeight: 600,
                            borderColor: isSelected
                              ? theme.palette.primary.main
                              : theme.palette.secondary.dark,
                            backgroundColor: isSelected
                              ? theme.palette.primary.main
                              : theme.palette.primary.contrastText,
                            color: isSelected
                              ? theme.palette.primary.contrastText
                              : theme.palette.primary.main,
                            boxShadow: isSelected
                              ? {
                                  xs: "none",
                                  sm: "0 4px 12px rgba(148, 47, 250, 0.35)",
                                }
                              : "none",
                            "&:hover": {
                              backgroundColor: isSelected
                                ? theme.palette.primary.dark
                                : theme.palette.grey[100],
                            },
                          }}
                        >
                          {new Date(date).toLocaleDateString("en-GB", {
                            weekday: "short",
                            day: "2-digit",
                            month: "short",
                          })}
                        </Button>
                      </Box>
                    );
                  })}
              </Box>

              {/* Time Selection */}
              {selectedDates.length === (selectedCombo?.TicketQty || 1) && (
                <>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    textAlign="left"
                    gutterBottom
                    sx={{ color: theme.palette.text.primary }}
                    mt={3}
                    mb={1}
                  >
                    Select Time
                  </Typography>
                  <Box
                    display="flex"
                    gap={2}
                    sx={{
                      overflowX: { xs: "scroll" },
                      scrollbarWidth: { xs: "block", md: "none" },
                      flexWrap: { xs: "nowrap", sm: "wrap", md: "wrap" },
                    }}
                  >
                    {dateTimeData
                      .find((event) => event.EventMasterid === selectedVenue)
                      ?.EventTime.map((timeObj) => {
                        const isSelected = selectedTime === timeObj.DisplayTime;

                        return (
                          <Button
                            key={timeObj.DisplayTime}
                            variant={isSelected ? "contained" : "outlined"}
                            onClick={() => setSelectedTime(timeObj.DisplayTime)}
                            sx={{
                              width: { xs: "130px", sm: "150px", md: "auto" },
                              px: 3,
                              py: 1,
                              borderRadius: 2,
                              borderColor: isSelected
                                ? theme.palette.primary.main
                                : theme.palette.secondary.dark,
                              backgroundColor: isSelected
                                ? theme.palette.primary.main
                                : theme.palette.primary.contrastText,
                              color: isSelected
                                ? theme.palette.primary.contrastText
                                : theme.palette.primary.main,
                              fontWeight: 600,
                              "&:hover": {
                                backgroundColor: isSelected
                                  ? theme.palette.primary.dark
                                  : theme.palette.primary.light,
                              },
                            }}
                          >
                            {timeObj.DisplayTime}
                          </Button>
                        );
                      })}
                  </Box>
                </>
              )}
            </>
          ) : (
            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="center"
              sx={{ my: 4 }}
            >
              🚫 No ticket data available
            </Typography>
          )}
        </Box>
      )}
    </>
  );
};

export default DateTimeStep;
