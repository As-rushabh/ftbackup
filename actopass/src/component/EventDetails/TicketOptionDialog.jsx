import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  Stack,
  Typography,
  Box,
  useTheme,
  useMediaQuery,
  Paper,
  Divider,
} from "@mui/material";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ConfirmationNumberRoundedIcon from "@mui/icons-material/ConfirmationNumberRounded";
// Icon wrapper with colored circle
const IconCircle = ({ icon }) => (
  <Box
    className="icon-wrapper"
    sx={{
      width: 44,
      height: 44,
      borderRadius: "50%",
      backgroundColor: "#942FFA",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.3s ease",
    }}
  >
    {icon}
  </Box>
);

// Ticket Option Button
const TicketOptionButton = ({ icon, title, subtitle, onClick, bgColor }) => {
  const theme = useTheme();

  return (
    <Paper
      elevation={3}
      sx={{
        mb: 3,
        borderRadius: 3,
        overflow: "hidden",
        transition: "transform 0.3s ease",
        "&:hover": {
          transform: "scale(1.02)",
        },
      }}
    >
      <Button
        fullWidth
        onClick={onClick}
        sx={{
          justifyContent: "flex-start",
          alignItems: "center",
          textAlign: "left",
          px: 2,
          py: 2,
          borderRadius: 3,

          backgroundColor: "#f8f9fa",
          transition: "all 0.3s",
          "&:hover": {
            background: ` ${theme.palette.primary.main}`,
            color: "#fff",
            "& .MuiTypography-root": {
              color: "#fff",
            },
            "& .icon-wrapper": {
              backgroundColor: "#f8f9fa",
              color: "#942FFA",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
            },
          },
        }}
      >
        <Box display="flex" alignItems="center" gap={2}>
          <IconCircle icon={icon} />
          <Box>
            <Typography fontWeight="bold" fontSize="16px">
              {title}
            </Typography>
            <Typography variant="body2" color="text.primary">
              {subtitle}
            </Typography>
          </Box>
        </Box>
      </Button>
    </Paper>
  );
};

// Main Dialog Component
export default function TicketOptionDialog({
  open,
  onClose,
  onSelect,
  eventMaster,
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      BackdropProps={{
        sx: {
          backgroundColor: "rgba(0, 0, 0, 0.7)",
        },
      }}
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: isMobile ? 2 : 1.5,
        },
      }}
    >
      <DialogTitle
        sx={{
          textAlign: "center",
          px: 2,
          pt: 3,
        }}
      >
        <Stack direction="column" alignItems="center" spacing={1}>
          <ConfirmationNumberRoundedIcon
            sx={{ color: "#942FFA", fontSize: 32 }}
          />
          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{ fontSize: "1.25rem", mt: 0.5 }}
          >
            Select a Ticket Type
          </Typography>
          <Divider sx={{ width: "50%", my: 1 }} />
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ px: 2, textAlign: "center" }}
          >
            Select a pass to proceed with booking.
          </Typography>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ px: {xs: 0.5, md: 2} }}>
        <Stack spacing={2}>
          {eventMaster?.IsSingelDayBook && (
            <TicketOptionButton
              icon={<CalendarTodayIcon />}
              title="One-Day Pass"
              subtitle="Access for a single day"
              onClick={() => onSelect("Single Day Pass")}
              bgColor={theme.palette.primary.main}
            />
          )}
          {eventMaster?.IsComoboBook && (
            <TicketOptionButton
              icon={<EventAvailableIcon />}
              title="Flexi Pass"
              subtitle="Select multiple days"
              onClick={() => onSelect("Combo Pass")}
              bgColor={theme.palette.success.main}
            />
          )}
          {eventMaster?.IsSessionPass && (
            <TicketOptionButton
              icon={<AccessTimeIcon />}
              title="Season Pass"
              subtitle="Full season access"
              onClick={() => onSelect("Session Pass")}
              bgColor={theme.palette.warning.main}
            />
          )}
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
