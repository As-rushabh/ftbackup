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
                      gap: 2,
                      p: 2,
                      mb:1,
                      borderRadius: 2,
                      cursor: "pointer",
                      backgroundColor: isSelected
                        ? theme.palette.secondary.main
                        : "#f9f9f9",
                      borderLeft: `4px solid ${
                        isSelected ? theme.palette.primary.main : "transparent"
                      }`,
                      boxShadow: isSelected
                        ? "0 5px 5px rgba(148, 47, 250, 0.15)"
                        : "none",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        backgroundColor: isSelected
                          ? theme.palette.primary.light
                          : theme.palette.custom.venueHoverBg,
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
                        fontWeight={700}
                        fontSize="15px"
                        color="text.primary"
                      >
                        {venue.EventName}
                      </Typography>

                      <Typography fontSize="13px" color="text.secondary">
                        {venue.EventFromDate === venue.EventToDate
                          ? venue.EventFromDate
                          : `${venue.EventFromDate} to ${venue.EventToDate}`}{" "}
                        | {venue.Event_Time_Duration}
                      </Typography>

                      <Typography
                        fontSize="13px"
                        color="text.secondary"
                        fontWeight={isSelected ? 600 : 500}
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
