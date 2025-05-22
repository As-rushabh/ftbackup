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
        // p: 2,
        // maxWidth: 600,
        mx: "auto",
        boxShadow: "none"
        // border: "1px solid  #ddd",
      }}
    >
      <Stack spacing={1}>
        <Stack direction="row" spacing={1} alignItems="center">
          {/* <CalendarMonth fontSize="small" sx={{ color: "#942FFA" }} /> */}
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

      {/* <Box
        mt={2}
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography mb={0} color="#999999">
            Starting From
          </Typography>

          <Typography mb={0} variant="h6" sx={{ lineHeight: 1 }}>
            ₹{Eventmaster?.MinumPrice || 0}
          </Typography>
          <Typography
            fontWeight={600}
            color="#3bb83b"
            sx={{ fontSize: "14px" }}
          >
            Per person
          </Typography>
        </Box>
        <Button
          variant="contained"
          size="large"
          onClick={() => onBookNowClick(BookingOptions)}
          sx={{
            backgroundColor: "#942FFA",
            "&:hover": {
              backgroundColor: "#7c27d3",
            },
          }}
        >
          Book Now
        </Button>
      </Box> */}
    </Paper>
  );
}