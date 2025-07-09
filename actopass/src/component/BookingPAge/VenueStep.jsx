import React from "react";
import { Box, Skeleton, Typography, useTheme } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import VideocamIcon from "@mui/icons-material/Videocam";

const VenueStep = ({
  isVenuesLoading,
  venueData,
  selectedVenue,
  setSelectedVenue,
  setSelectedDate,
  setSelectedTime,
}) => {
  const theme = useTheme();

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
              <Typography
                variant="h6"
                fontWeight="bold"
                textAlign="center"
                gutterBottom
                sx={{
                  color: theme.palette.text.primary,
                  py: 1,
                  display: "inline-block",
                  mx: "auto",
                }}
              >
                {cityData.CityName}
              </Typography>

              {cityData.SubDetails.map((venue) => {
                const isSelected = selectedVenue === venue.EventMasterid;

                return (
                  <Box
                    key={venue.EventMasterid}
                    onClick={() => {
                      setSelectedVenue(venue.EventMasterid);
                      setSelectedDate("");
                      setSelectedTime("");
                    }}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1.5,
                      p: 1.5,
                      mb: 1.5,
                      borderRadius: 2,
                      cursor: "pointer",
                      backgroundColor: isSelected
                        ? theme.palette.secondary.main
                        : "#f9f9f9",
                      borderLeft: `4px solid ${
                        isSelected ? theme.palette.primary.main : "transparent"
                      }`,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        backgroundColor: isSelected
                          ? theme.palette.primary.light 
                          : "#f0f0f0", 
                      },
                    }}
                  >
                    {/* Left Icon */}
                    <Box
                      mt={0.5}
                      color={
                        isSelected
                          ? theme.palette.primary.main
                          : theme.palette.text.secondary
                      }
                    >
                      {venue.EventType === "Online" ? (
                        <VideocamIcon fontSize="small" />
                      ) : (
                        <LocationOnIcon fontSize="small" />
                      )}
                    </Box>

                    {/* Right Text */}
                    <Box>
                      <Typography
                        fontWeight="bold"
                        fontSize="14px"
                        color="text.primary"
                      >
                        {venue.EventName}
                      </Typography>

                      <Typography
                        variant="subtitle2"
                        color="text.secondary"
                        fontSize="13px"
                      >
                        {venue.EventFromDate === venue.EventToDate
                          ? venue.EventFromDate
                          : `${venue.EventFromDate} to ${venue.EventToDate}`}{" "}
                        | {venue.Event_Time_Duration}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        fontWeight={isSelected ? 600 : 500}
                        fontSize="13px"
                      >
                        {venue.EventAddress}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          ))}
    </>
  );
};

export default VenueStep;
