import React from "react";
import {
  Box,
  Skeleton,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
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
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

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
                      p: 2,
                      mb: 2,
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
                          : theme.palette.custom?.venueHoverBg || "#f2f2f2",
                      },
                    }}
                  >
                    {/* Desktop Layout */}
                    {!isMobile && (
                      <Box>
                        {/* Row 1: Icon + Event Name */}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            mb: 0.5,
                          }}
                        >
                          {venue.EventType === "Online" ? (
                            <VideocamIcon
                              fontSize="small"
                              sx={{
                                color: isSelected
                                  ? theme.palette.primary.main
                                  : theme.palette.text.secondary,
                                mr: 1,
                              }}
                            />
                          ) : (
                            <LocationOnIcon
                              fontSize="small"
                              sx={{
                                color: isSelected
                                  ? theme.palette.primary.main
                                  : theme.palette.text.secondary,
                                mr: 1,
                              }}
                            />
                          )}
                          <Typography
                            fontWeight={700}
                            fontSize="15px"
                            color="text.primary"
                          >
                            {venue.EventName}
                          </Typography>
                        </Box>

                        {/* Row 2: Dates + Duration */}
                        <Typography
                          fontSize="13px"
                          color="text.secondary"
                          sx={{ mb: 0.5, pl: 3.5 }}
                        >
                          {venue.EventFromDate &&
                          venue.EventFromDate.trim() !== ""
                            ? venue.EventFromDate === venue.EventToDate
                              ? venue.EventToDate
                              : `${venue.EventFromDate} to ${venue.EventToDate}`
                            : venue.EventToDate}{" "}
                          | {venue.Event_Time_Duration}
                        </Typography>

                        {/* Row 3: Address */}
                        <Typography
                          fontSize="13px"
                          color="text.secondary"
                          fontWeight={isSelected ? 600 : 500}
                          sx={{ pl: 3.5 }}
                        >
                          {venue.EventAddress}
                        </Typography>
                      </Box>
                    )}

                    {/* Mobile Layout */}
                    {isMobile && (
                      <Box>
                        {/* Row 1: Icon + Event Name */}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            mb: 0.5,
                          }}
                        >
                          {venue.EventType === "Online" ? (
                            <VideocamIcon
                              fontSize="small"
                              sx={{
                                color: isSelected
                                  ? theme.palette.primary.main
                                  : theme.palette.text.secondary,
                                mr: 1,
                              }}
                            />
                          ) : (
                            <LocationOnIcon
                              fontSize="small"
                              sx={{
                                color: isSelected
                                  ? theme.palette.primary.main
                                  : theme.palette.text.secondary,
                                mr: 1,
                              }}
                            />
                          )}
                          <Typography
                            fontWeight={700}
                            fontSize="15px"
                            color="text.primary"
                          >
                            {venue.EventName}
                          </Typography>
                        </Box>

                        {/* Row 2: Dates + Duration */}
                        <Typography
                          fontSize="13px"
                          color="text.secondary"
                          sx={{ mb: 0.5 }}
                        >
                          {venue.EventFromDate &&
                          venue.EventFromDate.trim() !== ""
                            ? venue.EventFromDate === venue.EventToDate
                              ? venue.EventToDate
                              : `${venue.EventFromDate} to ${venue.EventToDate}`
                            : venue.EventToDate}
                          <br sx={{ display: { xs: "block", md: "none" } }} />|{" "}
                          {venue.Event_Time_Duration}
                        </Typography>

                        {/* Row 3: Address */}
                        <Typography
                          fontSize="13px"
                          color="text.secondary"
                          fontWeight={isSelected ? 600 : 500}
                        >
                          {venue.EventAddress}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                );
              })}
            </Box>
          ))}
    </>
  );
};

export default VenueStep;
