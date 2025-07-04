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
    <>
      <Paper
        elevation={2}
        sx={{
          borderRadius: 3,
          p: 3,
          pb: isMobile ? 10 : 4, 
          backgroundColor: "#fff",
          border: `1px solid ${theme.palette.divider}`,
          position: "relative",
        }}
      >
        {/* Info Section */}
        <Stack spacing={2}>
          {/* Event Date */}
          <Stack direction="row" spacing={1} alignItems="center">
            <CalendarMonth fontSize="small" color="primary" />
            <Typography variant="body2" fontWeight={500}>
              {EventDaysType === "single" || !EventEndDate
                ? EventStartDate
                : `${EventStartDate} - ${EventEndDate}`}
            </Typography>
          </Stack>

          {/* Address */}
          <Stack direction="row" spacing={1} alignItems="center">
            <LocationOn fontSize="small" color="primary" />
            <Typography variant="body2" color="text.primary">
              {EventAddress || "Venue info not available"}
            </Typography>
          </Stack>

          {/* Divider */}
          <Box sx={{ borderTop: "1px solid #e0e0e0", my: 2 }} />

          {/* Price Info */}
          <Box>
            <Typography variant="body2" color="text.secondary" mb={0.5}>
              Price From
            </Typography>
            <Typography variant="h6" fontWeight={700}>
              ₹{Eventmaster?.MinumPrice || 0}
            </Typography>
            <Typography
              fontWeight={600}
              fontSize="14px"
              sx={{
                color: isCombo ? "#3bb83b" : theme.palette.primary.main,
              }}
            >
              {isCombo ? "Best price guaranteed" : "Best seats available"}
            </Typography>
          </Box>
        </Stack>
      </Paper>

      {/* Floating Button only on mobile */}
      {isMobile && (
        <Box
          sx={{
            position: "fixed",
            bottom: 0,
            left: 0,
            width: "100%",
            zIndex: 1200,
            px: 2,
            py: 1.5,
            backgroundColor: "#fff",
            borderTop: "1px solid #e0e0e0",
          }}
        >
          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={() => onBookNowClick(BookingOptions)}
            sx={{
              borderRadius: 2,
              py: 1.4,
              fontWeight: 600,
              fontSize: "15px",
              textTransform: "none",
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
      )}

      {/* Inline Button on desktop */}
      {!isMobile && (
        <Box mt={2}>
          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={() => onBookNowClick(BookingOptions)}
            sx={{
              borderRadius: 2,
              py: 1.4,
              fontWeight: 600,
              fontSize: "15px",
              textTransform: "none",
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
      )}
    </>
  );
}
