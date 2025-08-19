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
}) => {
  const theme = useTheme();

  if (isSeasonPass) return null;
  const isDisabled = selectedPass === "Session Pass";
  return (
    <>
      {/* Combo Quantity */}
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
                  sx={{ borderRadius: 2 }}
                />
              ))
            ) : ComboQtyData?.length ? (
              ComboQtyData.map((combo, index) => {
                const isSelected = selectedCombo === combo;
                return (
                  <Button
                    key={index}
                    variant={isSelected ? "contained" : "outlined"}
                    onClick={() => setSelectedCombo(combo)}
                    sx={{
                      width: { xs: "45%", sm: "32%", md: "auto" },
                      px: 3,
                      py: 1.2,
                      borderRadius: "8px",
                      fontWeight: 600,
                      fontSize: "0.85rem",
                      textTransform: "uppercase",
                      minWidth: 120,
                      borderColor: isSelected
                        ? theme.palette.primary.main
                        : theme.palette.secondary.dark,
                      backgroundColor: isSelected
                        ? theme.palette.primary.main
                        : "#ffffff",
                      color: isSelected
                        ? "#ffffff"
                        : theme.palette.primary.main,
                      boxShadow: isSelected
                        ? "0 4px 8px rgba(148, 47, 250, 0.3)"
                        : "none",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        backgroundColor: isSelected
                          ? theme.palette.primary.dark
                          : theme.palette.custom.venueHoverBg,
                        borderColor: theme.palette.primary.main,
                      },
                    }}
                  >
                    {combo.TicketQty} Tickets
                  </Button>
                );
              })
            ) : (
              <Typography>No combo data found</Typography>
            )}
          </Box>
        </>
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
              <Typography
                variant="h6"
                fontWeight="bold"
                textAlign="left"
                gutterBottom
                sx={{
                  color: theme.palette.text.primary,
                }}
                mb={2}
                mt={2}
              >
                Select Date
              </Typography>
              <Box display="flex" gap={{ xs: 1, md: 2 }} flexWrap="wrap" mb={3}>
                {dateTimeData
                  .filter((event) => event.EventMasterid === selectedVenue)
                  .map((event) => {
                    const date = event.EventDate;
                    const isSelected = selectedDates.includes(date);
                    return (
                      <Button
                        key={date}
                        variant={isSelected ? "contained" : "outlined"}
                        onClick={() => toggleDateSelection(date)}
                        disabled={isDisabled}
                        sx={{
                          width: { xs: "45%", sm: "32%", md: "auto" },
                          px: {xs: 2, sm: 3, md: 3},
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
                        {new Date(date).toLocaleDateString("en-GB", {
                          weekday: "short",
                          day: "2-digit",
                          month: "short",
                        })}
                      </Button>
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
                    sx={{
                      color: theme.palette.text.primary,
                    }}
                    mt={3}
                    mb={1}
                  >
                    Select Time
                  </Typography>
                  <Box display="flex" gap={2} flexWrap="wrap">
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
                              width: { xs: "45%", sm: "32%", md: "auto" },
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
          )}
        </Box>
      )}
    </>
  );
};

export default DateTimeStep;
