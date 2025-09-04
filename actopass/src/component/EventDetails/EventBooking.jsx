import {
  AccessTime,
  CalendarMonth,
  LocationOn,
  People,
  Theaters,
  Timelapse,
  Translate,
} from "@mui/icons-material";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";

export default function EventBooking({
  EventStartDate,
  EventEndDate,
  Event_Time_Duration,
  EventAddress,
  Eventmaster,
  onBookNowClick,
  MoreInformation,
  EventDaysType,
  BookingOptions,
}) {
  return (
    <Paper
      elevation={1}
      sx={{
        borderRadius: "16px",   
        mx: "auto",
        boxShadow: "none"
       
      }}
    >
      <Stack spacing={1}>
        <Stack direction="row" spacing={1} alignItems="center">
        
          <Typography>
            {EventDaysType === "single" || !EventEndDate
              ? EventStartDate
              : `${EventStartDate} - ${EventEndDate}`}
          </Typography>
        </Stack>

        {/* Dynamically render MoreInformation items */}
        {Array.isArray(MoreInformation) &&
          MoreInformation.map((info) => (
            <Stack
              key={info.MoreInformationid}
              direction="row"
              spacing={1}
              alignItems="center"
            >
              <Box
                sx={{
                  width: 20,
                  height: 20,
                  position: "relative",
                  display: "inline-block",
                }}
              >
                {/* Base PNG Image */}
                <Box
                  component="img"
                  src={info.IconImagePath}
                  alt="info-icon"
                  sx={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    fill: "currentColor",
                    filter:
                      "invert(27%) sepia(99%) saturate(1000%) hue-rotate(262deg) brightness(102%) contrast(98%)",
                  }}
                />
              </Box>

              <Typography>{info.DeatilsMoreInfo}</Typography>
            </Stack>
          ))}
        {/* 
             <Stack direction="row" spacing={1} alignItems="center">
          <Timelapse fontSize="small" sx={{ color: "#942FFA" }} />
          <Typography>1 hour 30 minutes</Typography>
        </Stack>
        
        <Stack direction="row" spacing={1} alignItems="center">
          <People fontSize="small" sx={{ color: "#942FFA" }} />
          <Typography>Age Limit - 16yrs +</Typography>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center">
          <Translate fontSize="small" sx={{ color: "#942FFA" }} />
          <Typography>Hindi</Typography>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center">
          <Theaters fontSize="small" sx={{ color: "#942FFA" }} />
          <Typography>Comedy</Typography>
        </Stack> */}

        <Stack direction="row" spacing={1} alignItems="center">
          <LocationOn fontSize="small" sx={{ color: "#942FFA" }} />
          <Typography>{EventAddress}</Typography>
        </Stack>
      </Stack>
    </Paper>
  );
}