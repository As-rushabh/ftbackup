import {
  Box,
  Button,
  Paper,
  Stack,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import navratribtn from "./ButtonStyles.module.css";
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
      <Box>
        <Button
          component="button"
          sx={{
            width: { xs: "95%", md: "400px" },
            maxWidth: "100%",
            borderRadius: "40px",
            border: "3px solid #d48900",
            py: 1,
            fontSize: "18px",
            fontFamily: "baltster !important",
            textTransform: "capitalize",
            color: "#481277",
          }}
          className={navratribtn.navratribtn}
          fullWidth
          onClick={() => onBookNowClick(BookingOptions)}
        >
          {isCombo ? "Select Tickets" : "Book Now"}
        </Button>
      </Box>

      {/* ✅ Floating Button for Mobile only */}
      {isMobile && (
        <Box
          sx={{
            position: "fixed",
            bottom: 0,
            left: 0,
            width: "100%",
            zIndex: 1000,
            px: 2,
            py: 1.5,
            backgroundColor: "#481277",
            borderTop: "1px solid #e0e0e0",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            {/* Price Info */}
            <Box>
              <Typography variant="body2" color="text.secondary" mb={0.5}>
                Price From
              </Typography>
              <Typography variant="h6" fontWeight={700} color="#fff">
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

            {/* Book Button */}
            <Button
              variant="contained"
              size="large"
              onClick={() => onBookNowClick(BookingOptions)}
              sx={{
                borderRadius: "40px",
                border: "3px solid #d48900",
                py: 1,
                fontSize: "16px",
                fontFamily: "baltster !important",
                textTransform: "capitalize",
                color: "#481277",
                whiteSpace: "nowrap",
                width: "60%",
              }}
              className={navratribtn.navratribtn}
            >
              {isCombo ? "Select Tickets" : "Book Now"}
            </Button>
          </Box>
        </Box>
      )}
    </>
  );
}
