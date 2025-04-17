import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Box,
  Button,
  TextField,
  InputAdornment,
} from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import SearchIcon from "@mui/icons-material/Search";
import { TbCurrentLocation } from "react-icons/tb";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CityGrid from "./CityGrid";
import { images } from "../image";

// Assume this is coming from an API
const allCities = [
  { name: "Surat", image: images.surat },
  { name: "Ahmedabad", image: images.Ahmedabad },
  { name: "Pune", image: images.Pune },
  { name: "Delhi", image: images.Delhi },
  { name: "Mumbai", image: images.Mumbai },
  { name: "Bangalore", image: images.Bangalore },
  { name: "Hyderabad", image: images.Hyderabad },
  { name: "Chandigarh", image: images.Chandigarh },
  { name: "Chennai", image: images.Chennai },
  { name: "Kolkata", image: images.kolkata },
  { name: "Kochin", image: images.Kochin },
  { name: "Goa", image: images.Goa },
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
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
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
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`Lat: ${latitude}, Lon: ${longitude}`);
        },
        (err) => {
          setError("Unable to retrieve location");
        }
      );
    } else {
      setError("Geolocation is not supported by this browser");
    }
  }, []);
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
        <DialogTitle
          sx={{
            fontWeight: 600,
            fontSize: "20px",
            fontFamily: "'Poppins', sans-serif",
            px: 3,
            pt: 3,
          }}
        >
          Select Your City
        </DialogTitle>

        <DialogContent sx={{ px: 3, pb: 3 }}>
          {/* Search bar */}
          <TextField
            fullWidth
            placeholder="Search for your city"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            variant="outlined"
            size="small"
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                backgroundColor: "#f5f5f5",
                fontFamily: "'Poppins', sans-serif",
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#d0d0d0",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#8466f1",
                },
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#e0e0e0",
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
          />

          {/* Detect location */}
          {/* <Box
            display="flex"
            alignItems="center"
            gap={1}
            mb={3}
            sx={{ cursor: "pointer" }}
          >
            <TbCurrentLocation color="#8466f1" size={20} />
            <Typography
              color="#8466f1"
              fontWeight={500}
              fontSize="14px"
              onClick={() => {
                // Optional: trigger manual location fetch
              }}
            >
              {error ? error : location ? location : "Detect my location"}
            </Typography>
          </Box> */}

          {/* City Grid */}
          <CityGrid allCities={filteredCities} onSelect={handleSelectCity} />

          {/* Other Cities List */}
          {showAllCities && (
            <Box mt={4}>
              <Typography
                variant="subtitle1"
                align="center"
                gutterBottom
                sx={{
                  color: "#333",
                  fontWeight: 600,
                  fontSize: "16px",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                Other Cities
              </Typography>

              <Grid container spacing={2} justifyContent="center">
                {otherCities.map((city, index) => (
                  <Grid item xs={6} sm={3} md={2} key={index}>
                    <Typography
                      onClick={() => handleSelectCity(city)}
                      sx={{
                        fontSize: "14px",
                        color: "#666",
                        cursor: "pointer",
                        fontFamily: "'Poppins', sans-serif",
                        textAlign: "center",
                        "&:hover": { color: "#000", fontWeight: 500 },
                      }}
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
                color: "#8466f1",
                textTransform: "none",
                fontWeight: 500,
                fontSize: "14px",
                fontFamily: "'Poppins', sans-serif",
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
