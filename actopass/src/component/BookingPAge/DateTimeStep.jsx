import React from "react";
import { Box, Button, Skeleton, Typography } from "@mui/material";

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
  if (isSeasonPass) return null;

  return (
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
                  variant={selectedCombo === combo ? "contained" : "outlined"}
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

      {/* Date/Time Selection */}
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
              </Typography>
              <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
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
                        disabled={
                          selectedPass !== "Single Day Pass" &&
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
              {selectedDates.length === (selectedCombo?.TicketQty || 1) && (
                <>
                  <Typography variant="h6" fontWeight="bold" mt={3} mb={1}>
                    Select Time
                  </Typography>
                  <Box display="flex" gap={2} flexWrap="wrap">
                    {dateTimeData
                      .find((event) => event.EventMasterid === selectedVenue)
                      ?.EventTime.map((timeObj) => (
                        <Button
                          key={timeObj.DisplayTime}
                          variant={
                            selectedTime === timeObj.DisplayTime
                              ? "contained"
                              : "outlined"
                          }
                          onClick={() => {
                            setSelectedTime(timeObj.DisplayTime);
                          }}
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
  );
};

export default DateTimeStep;
