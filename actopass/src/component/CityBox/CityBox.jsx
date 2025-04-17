import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  Typography,
  Box,
  Button,
  TextField,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CityGrid from "./CityGrid";

// Assume this is coming from an API
const allCities = [
  { name: "Surat", image: "/actopass/src/images/City/surat.png" },
  { name: "Ahmedabad", image: "/assets/cities/delhi.svg" },
  { name: "Pune", image: "/assets/cities/bengaluru.svg" },
  { name: "Delhi", image: "/assets/cities/hyderabad.svg" },
  { name: "Mumbai", image: "/assets/cities/chandigarh.svg" },
  { name: "Bangalore", image: "/assets/cities/ahmedabad.svg" },
  { name: "Hyderabad", image: "/assets/cities/pune.svg" },
  { name: "Chandigarh", image: "/assets/cities/chennai.svg" },
  { name: "Chennai", image: "/assets/cities/kolkata.svg" },
  { name: "Kochin", image: "/assets/cities/kochi.svg" },
  { name: "kolkata", image: "/assets/cities/kochi.svg" },
  { name: "Goa", image: "/assets/cities/kochi.svg" },
];

const otherCities = [
  "Aalo",
  "Abohar",
  "Abu Road",
  "Achampet",
  "Acharapakkam",
  "Addanki",
  "Adilabad",
  "Adimali",
  "Adipur",
  "Adoni",
  "Agar Malwa",
  "Agartala",
  "Agripalli",
  "Agra",
  "Ahmednagar",
  "Ahmedgarh",
  "Ahore",
  "Aizawl",
  "Ajmer",
  "Akaltara",
  "Akbarpur",
  "Akividu",
  "Akluj",
  "Akola",
  "Akot",
  "Alakode",
  "Alangudi",
  "Alangulam",
  "Alapuzha",
  "Alathur",
  "Alibaug",
  "Aligarh",
  "Alipurduar",
  "Almora",
  "Alsisar (Rajasthan)",
];
export default function CitySelector() {
  const [city, setCity] = useState("Mumbai");
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredCities, setFilteredCities] = useState(allCities);
  const [showAllCities, setShowAllCities] = useState(false);
  // Filter logic (can be used after API too)
  useEffect(() => {
    const filtered = allCities.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredCities(filtered);
  }, [search]);

  const handleSelectCity = (cityName) => {
    setCity(cityName);
    setOpen(false);
    setSearch("");
    setShowAllCities(false);
  };

  return (
    <>
      {/* Custom display */}
      <Box
        onClick={() => setOpen(true)}
        sx={{
          display: "inline-flex",
          alignItems: "center",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: 500,
          fontFamily: "'Poppins', sans-serif",
          color: "#000",
        }}
      >
        {city}
        <ExpandMoreIcon sx={{ fontSize: 20, ml: 0.5 }} />
      </Box>

      {/* Dialog Popup */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>Select Your City</DialogTitle>
        <DialogContent>
          {/* Search bar */}
          <TextField
            fullWidth
            placeholder="Search for your city"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            variant="outlined"
            size="small"
            sx={{ mb: 3 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              sx: {
                borderRadius: "10px",
                backgroundColor: "#f5f5f5",
                fontFamily: "'Poppins', sans-serif",
              },
            }}
          />

          {/* Detect location */}
          <Box display="flex" alignItems="center" mb={2}>
            <LocationOnIcon color="error" sx={{ mr: 1 }} />
            <Typography
              color="error"
              fontWeight={500}
              sx={{ cursor: "pointer" }}
            >
              Detect my location
            </Typography>
          </Box>

          {/* City Grid */}
          <CityGrid
            allCities={filteredCities}
            onSelect={(city) => handleSelectCity(city)}
          />

          {/* Other Cities List */}
          {showAllCities && (
            <Box mt={3}>
              <Typography
                variant="subtitle1"
                align="center"
                gutterBottom
                sx={{ color: "#333", fontWeight: 500, marginbottom: "10px" }}
              >
                Other Cities
              </Typography>

              <Grid container spacing={1}>
                {otherCities.map((city, index) => (
                  <Grid item size={{ xs: 6, sm: 2, md: 2 }} key={index}>
                    <Typography
                      sx={{
                        fontSize: "13px",
                        color: "#666",
                        cursor: "pointer",
                        "&:hover": { color: "#000" },
                      }}
                      onClick={() => handleSelectCity(city)}
                    >
                      {city}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
          {/* Toggle Other Cities */}
          <Box mt={3} textAlign="center">
            <Button
              onClick={() => setShowAllCities(!showAllCities)}
              variant="text"
              disableRipple
              sx={{
                color: "#0f8ff2",
                textTransform: "none",
                fontWeight: 500,
                fontSize: "14px",
                minWidth: 0,
                p: 0,
                "&:hover": {
                  backgroundColor: "transparent",
                  textDecoration: "underline",
                },
              }}
            >
              {showAllCities ? "Hide All Cities" : "View All Cities"}
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
