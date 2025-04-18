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
  Snackbar,
  Alert,
  CircularProgress,
  Popper,
} from "@mui/material";

import Grid from "@mui/material/GridLegacy";
import SearchIcon from "@mui/icons-material/Search";
import { TbCurrentLocation } from "react-icons/tb";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CityGrid from "./CityGrid";
import { images } from "../image";
import { useGetCityQuery } from "../../Redux/Apislice/City";
import Autocomplete from "@mui/material/Autocomplete";
import { useDispatch, useSelector } from "react-redux";
import { setCity } from "../../Redux/Slice/citySlice";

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

export default function CitySelector() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredCities, setFilteredCities] = useState(allCities || []);
  const [showAllCities, setShowAllCities] = useState(false);
  const [location, setLocation] = useState(null);
  const [Error, setError] = useState(null);
  const [showErrorToast, setShowErrorToast] = useState(false);
  const { data: otherCities, error, isLoading } = useGetCityQuery();
  const dispatch = useDispatch();
  const selectedCity = useSelector((state) => state.city.selectedCity);
  const city = useSelector((state) => state.city.selectedCity);
  const formatCityName = (value) => {
    if (!value) return "";
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  };

  useEffect(() => {
    if (otherCities?.length) {
      dispatch(setCity(otherCities[0].CityName.toLowerCase()));
    }
  }, [otherCities]);
  useEffect(() => {
    if (otherCities) {
      if (search === "") {
        setFilteredCities(otherCities);
      } else {
        const filtered = otherCities.filter((c) =>
          c.CityName.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredCities(filtered);
      }
    }
  }, [search, otherCities]);

  const handleSelectCity = (cityName) => {
    dispatch(setCity(cityName));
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
  useEffect(() => {
    if (error) {
      setShowErrorToast(true);
    }
  }, [error]);

  // if (isLoading)
  //   return (
  //     <Box textAlign="center" mt={4}>
  //       <CircularProgress />
  //     </Box>
  //   );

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
        {formatCityName(city)}
        <ExpandMoreIcon sx={{ fontSize: 20, ml: 0.5 }} />
      </Box>

      {/* Dialog Popup */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="md"
        PaperProps={{
          sx: {
            mt: 2,
            borderRadius: "12px",
            border: "2px solid #ddd",
          },
        }}
        sx={{
          "& .MuiDialog-container": {
            alignItems: "flex-start",
          },
        }}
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
          <Autocomplete
            freeSolo
            options={
              otherCities?.map((city) => formatCityName(city.CityName)) || []
            }
            inputValue={formatCityName(search)}
            onInputChange={(event, newInputValue) => {
              setSearch(newInputValue.toLowerCase());
            }}
            onChange={(event, value) => {
              if (value) handleSelectCity(value.toLowerCase());
            }}
            sx={{
              "& .MuiAutocomplete-inputRoot": {
                padding: "8px 8px !important",

                fontFamily: "'Poppins', sans-serif",
                borderRadius: "10px",
                backgroundColor: "#f5f5f5",
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#dddd",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#d0d0d0",
                },
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#e0e0e0",
              },
              "& input": {
                padding: "8px 0",
              },
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Search for your city"
                variant="outlined"
                size="small"
                InputProps={{
                  ...params.InputProps,
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}
            ListboxComponent={(props) => (
              <ul
                {...props}
                style={{
                  fontFamily: "'Poppins', sans-serif",
                }}
              />
            )}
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
              {Error ? Error : location ? location : "Detect my location"}
            </Typography>
          </Box> */}

          {/* City Grid */}
          <CityGrid allCities={allCities} onSelect={handleSelectCity} />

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
              <hr
                style={{
                  border: "none",
                  borderTop: "1px solid #e0e0e0", // light gray
                  margin: "3px 0  20px",
                }}
              />

              <Grid container spacing={2} justifyContent="left">
                {otherCities.slice(0, 30).map((city) => (
                  <Grid item xs={6} sm={3} md={2} key={city.CityId}>
                    <Typography
                      onClick={() =>
                        handleSelectCity(city.CityName.toLowerCase())
                      }
                      sx={{
                        fontSize: "12px",
                        color: "#666",
                        cursor: "pointer",
                        fontFamily: "'Poppins', sans-serif",
                        textAlign: "left",
                        "&:hover": { color: "#8466f1", fontWeight: 500 },
                      }}
                    >
                      {city.CityName}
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
      {/* <Snackbar
        open={showErrorToast}
        autoHideDuration={4000}
        onClose={() => setShowErrorToast(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setShowErrorToast(false)}
          severity="error"
          sx={{ width: "100%" }}
        >
          Failed to load city list!
        </Alert>
      </Snackbar> */}
    </>
  );
}
