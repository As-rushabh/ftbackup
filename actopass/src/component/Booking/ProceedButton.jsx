import { useMediaQuery, useTheme, Button, Box } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
const ProceedButton = ({ onProceedClick, clicked }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const buttonEl = (
    <Button
      variant="contained"
      fullWidth
      onClick={onProceedClick}
      disabled={clicked}
      sx={{
        height: 50,
        fontWeight: 600,
        borderRadius: 2,
        bgcolor: "primary.main",
        "&:hover": { bgcolor: "primary.dark" },
        boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.08)",
      }}
    >
      {clicked ? <CircularProgress size={24} /> : "Proceed to Pay"}
    </Button>
  );

  return isMobile ? (
    <Box
      sx={{
        position: "fixed",
        bottom: { xs: 0, sm: 0 },
        left: 0,
        right: 0,
        bgcolor: "white",
        px: 2,
        py: 1.5,
        boxShadow: "0 -2px 8px rgba(0,0,0,0.12)",
        zIndex: 30,
      }}
    >
      {buttonEl}
    </Box>
  ) : (
    <Box mt={2}>{buttonEl}</Box>
  );
};

export default ProceedButton;
