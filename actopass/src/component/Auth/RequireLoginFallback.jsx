import LockPersonIcon from "@mui/icons-material/LockPerson";
import { Box, Paper, Typography, Button, Stack } from "@mui/material";
import { useDispatch } from "react-redux";
import { openLoginModal } from "../../Redux/Slice/Authslice";

export default function RequireLoginFallback() {
  const dispatch = useDispatch();

  return (
    <Box sx={{ p: 3 }}>
      <Paper
        elevation={6}
        sx={{
          px: { xs: 3, sm: 6 },
          py: { xs: 4, sm: 6 },
          maxWidth: 480,
          mx: "auto",
          textAlign: "center",
          borderRadius: 3,
          background: "linear-gradient(to bottom, #f9f9f9, #ffffff)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        }}
      >
        <Stack spacing={2} alignItems="center">
          <LockPersonIcon sx={{ fontSize: 64, color: "primary.main" }} />

          <Typography variant="h6" fontWeight={600}>
            You're not logged in
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Please log in to access your profile information.
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={() => dispatch(openLoginModal())}
            sx={{ mt: 2, px: 5 }}
          >
            Login / Register
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
