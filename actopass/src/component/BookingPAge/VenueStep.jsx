import React from "react";
import {
  Box,
  Checkbox,
  FormControlLabel,
  Skeleton,
  Typography,
} from "@mui/material";

const VenueStep = ({
  isVenuesLoading,
  venueData,
  selectedVenue,
  setSelectedVenue,
  setSelectedDate,
  setSelectedTime,
}) => {
  return (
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
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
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
                        <Typography variant="subtitle2" color="text.secondary">
                          {venue.EventFromDate === venue.EventToDate
                            ? venue.EventFromDate
                            : `${venue.EventFromDate} to ${venue.EventToDate}`}{" "}
                          | {venue.Event_Time_Duration}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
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
  );
};

export default VenueStep;
