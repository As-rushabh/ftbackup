import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  Stack,
  Typography,
  Box,
} from "@mui/material";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

// Reusable button component
const TicketOptionButton = ({ icon, title, subtitle, onClick }) => (
  <Button
    fullWidth
    variant="outlined"
    onClick={onClick}
    sx={{
      justifyContent: "flex-start",
      textAlign: "left",
      borderRadius: 2,
      borderWidth: 2,
      px: 2,
      py: 1.5,
      transition: "all 0.3s",
      color: "text.primary", // default color
      "&:hover": {
        background: "linear-gradient(90deg, #2196f3 0%, #21cbf3 100%)",
        borderColor: "transparent",
        color: "#fff", // this applies to direct text
        "& .MuiTypography-root": {
          color: "#fff", // this ensures both title & subtitle turn white
        },
      },
    }}
  >
    <Box display="flex" alignItems="center" gap={2}>
      {icon}
      <Box>
        <Typography fontWeight="bold">{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      </Box>
    </Box>
  </Button>
);

// Main dialog component
export default function TicketOptionDialog({
  open,
  onClose,
  onSelect,
  eventMaster,
}) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle
        sx={{ fontWeight: "bold", textAlign: "center", fontSize: "1.2rem" }}
      >
        Select a Ticket Type
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          {eventMaster?.IsSingelDayBook && (
            <TicketOptionButton
              icon={<CalendarTodayIcon />}
              title="One-Day Pass"
              subtitle="Access for a single day"
              onClick={() => onSelect("Single Day Pass")}
            />
          )}
          {eventMaster?.IsComoboBook && (
            <TicketOptionButton
              icon={<EventAvailableIcon />}
              title="Flexi Pass"
              subtitle="Select multiple days"
              onClick={() => onSelect("Combo Pass")}
            />
          )}
          {eventMaster?.IsSessionPass && (
            <TicketOptionButton
              icon={<AccessTimeIcon />}
              title="Session Pass"
              subtitle="Full season access"
              onClick={() => onSelect("Session Pass")}
            />
          )}
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
