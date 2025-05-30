import React from "react";
import {
  Container,
  Typography,
  TextField,
  MenuItem,
  Button,
  Grid,
  Box,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";

const countryCodes = [
  { code: "+91", label: "India" },
  { code: "+1", label: "USA" },
  { code: "+44", label: "UK" },
  // Add more countries as needed
];

export default function Form() {
  const [countryCode, setCountryCode] = React.useState("+91");

  return (
    <Box
      sx={{
        border: "1px solid #ddd",
        p: 4,
        maxWidth: { xs: "100%", sm: "100%", md: "80%"},
        mx: "auto",
        mt: 6,
        mb: 6,
      }}
    >
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Enhance your ticket sales today
      </Typography>

      <Grid spacing={2} alignItems="center">
        <Grid item size={{ xs: 12 }} mb={3}>
          <TextField label="Your Name" fullWidth required />
        </Grid>

        <Grid item size={{ xs: 2.5, md: 8 }} mb={3}>
          <TextField label="Your Email" fullWidth required type="email" />
        </Grid>
        
        <Grid container spacing={2} mb={3}>
          <Grid item size={{ xs: 2 }}>
            <FormControl fullWidth required sx={{ width: "100%" }}>
              <InputLabel>Country</InputLabel>
              <Select
                value={countryCode}
                label="Country"
                onChange={(e) => setCountryCode(e.target.value)}
              >
                {countryCodes.map((c) => (
                  <MenuItem key={c.code} value={c.code}>
                    {c.label} {c.code}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item size={{ xs: 5 }}>
            <TextField
              label="Your Number"
              required
              type="tel"
              sx={{ width: "100%" }}
            />
          </Grid>
          <Grid item size={{ xs: 5 }}>
            <TextField
              label="What is the expected event date?"
              type="date"
              fullWidth
              required
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>

        <Grid item mb={3}>
          <TextField
            label="Which city are you planning the event in?"
            fullWidth
            required
          />
        </Grid>
  
        <Grid item mb={3}>
          <TextField
            label="Event details (please share additional info)"
            fullWidth
            required
            multiline
            minRows={3}
          />
        </Grid>

        <Grid item md="auto" mb={3}>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#000",
              color: "#fff",
              fontWeight: "bold",
              width: "100%",
              px: 4,
              py: 1.5,
              boxShadow: 2,
              "&:hover": {
                backgroundColor: "#222",
              },
            }}
          >
            SUBMIT
          </Button>
        </Grid>
      </Grid>

      <Box mt={3} textAlign="center">
        <Typography variant="body2" color="text.secondary">
          Sales Forms Powered by Actopass
        </Typography>
      </Box>
    </Box>
  );
}
