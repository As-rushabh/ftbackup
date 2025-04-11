import React from "react";
import {
  Box,
  TextField,
  Typography,
  Button,
  MenuItem,
  Container,
  Stack,
} from "@mui/material";

const MobilePrefixes = [
  { code: "+91", label: "India (+91)" },
  { code: "+1", label: "USA (+1)" },
  { code: "+44", label: "UK (+44)" },
];

export default function EventsForm() {
  const [mobilePrefix, setMobilePrefix] = React.useState("+91");

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          mt: 5,
          p: 3,
          borderRadius: 2,

          bgcolor: "#fff",
          textAlign: "center",
        }}
      >
        <Typography
          variant="h6"
          fontWeight="bold"
          gutterBottom
          sx={{ color: "rgb(166, 164, 164)" }}
        >
          Take Your Event to the Next Level – Get Started!
        </Typography>

        <Stack spacing={2} mt={3}>
          <TextField
            fullWidth
            label="Full Name"
            type="text"
            variant="outlined"
          />
          <TextField
            type="email"
            fullWidth
            label="Email ID"
            variant="outlined"
          />
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              select
              label="Country Code"
              value={mobilePrefix}
              onChange={(e) => setMobilePrefix(e.target.value)}
              sx={{ width: "30%" }}
            >
              {MobilePrefixes.map((option) => (
                <MenuItem key={option.code} value={option.code}>
                  {option.code}
                </MenuItem>
              ))}
            </TextField>

            <TextField label="Mobile Number" variant="outlined" fullWidth />
          </Box>

          <TextField fullWidth label="City" variant="outlined" />
        </Stack>

        <Button
          variant="contained"
          size="large"
          sx={{
            mt: 4,
            bgcolor: "#000",
            color: "#fff",
            fontWeight: "bold",
            px: 5,
            py: 1.5,
            textTransform: "none",
            borderRadius: 1,
            boxShadow: "7px 7px 0px #aaa",
            transition: "all 0.3s ease", // smooth animation
            "&:hover": {
              bgcolor: "#111",
              boxShadow: "5px 5px 0px #888", // slightly lifted shadow
            },
          }}
        >
          Get Started
        </Button>
      </Box>
    </Container>
  );
}
