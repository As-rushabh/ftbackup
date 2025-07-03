import { CalendarMonth, LocationOn } from "@mui/icons-material";
import {
  Box,
  Button,
  Paper,
  Stack,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";

export default function EventInfoCard({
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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const isCombo =
    Eventmaster.IsComoboBook === "true" ||
    Eventmaster.IsComoboBook === true ||
    Eventmaster.IsSessionPass === true ||
    Eventmaster.IsSessionPass === "true";

  return (
    <Paper
      elevation={1}
      sx={{
        borderRadius: 3,
        p: 2.5,
        boxShadow: "none",
        border: `1px solid ${theme.palette.primary.main}`,
        backgroundColor: "#fff",
      }}
    >
      {/* Info Items */}
      <Stack spacing={1.5} mb={2}>
        {/* Event Dates */}
        <Stack direction="row" spacing={1} alignItems="center">
          <CalendarMonth fontSize="small" color="primary" />
          <Typography variant="body2" fontWeight={500}>
            {EventDaysType === "single" || !EventEndDate
              ? EventStartDate
              : `${EventStartDate} - ${EventEndDate}`}
          </Typography>
        </Stack>

        {/* Dynamic Extra Info */}
        {Array.isArray(MoreInformation) &&
          MoreInformation.map((info) => (
            <Stack
              key={info.MoreInformationid}
              direction="row"
              spacing={1}
              alignItems="center"
            >
              <Box
                component="img"
                src={info.IconImagePath}
                alt="icon"
                sx={{
                  width: 20,
                  height: 20,
                  filter:
                    "invert(27%) sepia(99%) saturate(1000%) hue-rotate(262deg) brightness(102%) contrast(98%)",
                }}
              />
              <Typography variant="body2">{info.DeatilsMoreInfo}</Typography>
            </Stack>
          ))}

        {/* Address */}
        <Stack direction="row" spacing={1} alignItems="center">
          <LocationOn fontSize="small" color="primary" />
          <Typography variant="body2">{EventAddress}</Typography>
        </Stack>
      </Stack>

      {/* Divider */}
      <Box sx={{ borderTop: "1px solid #e0e0e0", my: 2 }} />

      {/* Price + Button Section */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        alignItems={isMobile ? "stretch" : "flex-end"}
        justifyContent="space-between"
      >
        {/* Price Info */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2" color="text.secondary" mb={0.5}>
            Price From
          </Typography>
          <Typography variant="h6" fontWeight={600}>
            ₹{Eventmaster?.MinumPrice || 0}
          </Typography>
          <Typography
            fontWeight={600}
            color={isCombo ? "#3bb83b" : "primary.main"}
            fontSize="14px"
          >
            {isCombo ? "Best price guaranteed" : "Best Seats Available"}
          </Typography>
        </Box>

        {/* Action Button */}
        <Box sx={{ flex: 1, minWidth: 180 }}>
          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={() => onBookNowClick(BookingOptions)}
            sx={{
              borderRadius: 2,
              py: 1.5,
              textTransform: "none",
              fontWeight: 600,
              backgroundColor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
              "&:hover": {
                backgroundColor: theme.palette.primary.dark,
              },
            }}
          >
            {isCombo ? "Select Tickets" : "Book Now"}
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
}
