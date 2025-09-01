import React, { useEffect, useState, useCallback } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Box,
  Button,
  TextField,
  InputAdornment,
  Grid,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Autocomplete from "@mui/material/Autocomplete";
import { TbCurrentLocation } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import { useGetCityQuery } from "../../Redux/Apislice/City";
import { setCity } from "../../Redux/Slice/citySlice";
import CityGrid from "./CityGrid";
import { images } from "../image";
import { useThemeColors } from "../../utils/ThemeContext";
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

export default function CitySelector({ isExplorePage }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredCities, setFilteredCities] = useState(allCities || []);
  const [showAllCities, setShowAllCities] = useState(false);
  const [location, setLocation] = useState(null);
  const [geoError, setGeoError] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const { data: otherCities, error, isLoading } = useGetCityQuery();
  const dispatch = useDispatch();
  const city = useSelector((state) => state.city.selectedCity);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const formatCityName = useCallback(
    (value) =>
      value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : "",
    []
  );
  const { cityText } = useThemeColors();
  // Filter cities when search changes
  // useEffect(() => {
  //   if (otherCities) {
  //     if (search === "") {
  //       setFilteredCities(otherCities);
  //     } else {
  //       const filtered = otherCities.filter((c) =>
  //         c.CityName.toLowerCase().includes(search.toLowerCase())
  //       );
  //       setFilteredCities(filtered);
  //     }
  //   }
  // }, [search, otherCities]);
  useEffect(() => {
    if (!otherCities) return;
    const timeout = setTimeout(() => {
      const filtered = search
        ? otherCities.filter((c) =>
            c.CityName.toLowerCase().includes(search.toLowerCase())
          )
        : otherCities;
      setFilteredCities(filtered);
    }, 150);
    return () => clearTimeout(timeout);
  }, [search, otherCities]);

  const handleSelectCity = (cityName) => {
    dispatch(setCity(cityName));
    setOpen(false);
    setSearch("");
    setShowAllCities(false);
  };

  // Get location only on button click
  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setIsLocating(true);
      setGeoError(null);

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
              {
                headers: {
                  "User-Agent": "YourAppName/1.0 (your@email.com)",
                },
              }
            );

            if (!res.ok) throw new Error("Geocoding failed");
            const data = await res.json();

            //  Prefer city → town → village → municipality
            const detectedCity =
              data.address?.city ||
              data.address?.town ||
              data.address?.village ||
              data.address?.municipality ||
              data.address?.state_district;

            if (detectedCity) {
              const formattedCity = detectedCity.toLowerCase();
              dispatch(setCity(formattedCity));
              setLocation(formatCityName(detectedCity));
              setOpen(false);
              setSearch("");
              setShowAllCities(false);
            } else {
              setGeoError("City not found from location");
            }
          } catch (err) {
            setGeoError("Error detecting your location");
            console.error("Geolocation error:", err);
          } finally {
            setIsLocating(false);
          }
        },
        (err) => {
          setGeoError("Please enable location access");
          setIsLocating(false);
          console.error("Geolocation error:", err);
        },
        { timeout: 10000 }
      );
    } else {
      setGeoError("Geolocation is not supported");
    }
  };

  return (
    <>
      {/* Top Display */}
      <Typography
        onClick={() => setOpen(true)}
        variant="subtitle1"
        sx={{
          display: "inline-flex",
          alignItems: "center",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: 500,
          // color: { xs: "primary.contrastText", md: "text.primary" },
          color: cityText,
        }}
      >
        {formatCityName(city)}
        {!isExplorePage && <ExpandMoreIcon sx={{ fontSize: 20, ml: 0.5 }} />}
      </Typography>

      {/* Dialog */}
      <Dialog
        open={open}
        aria-labelledby="city-selector-dialog-title"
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
          variant="h6"
          sx={{
            fontWeight: 500,
            // fontSize: "20px",
            px: 3,
            pt: 3,
          }}
          id="city-selector-dialog-title"
        >
          Select Your City
        </DialogTitle>

        <DialogContent sx={{ px: 3, pb: 3 }}>
          {/* Search */}
          <Autocomplete
            aria-label="Search for city"
            freeSolo
            options={otherCities?.map((c) => formatCityName(c.CityName)) || []}
            inputValue={formatCityName(search)}
            onInputChange={(e, val) => setSearch(val.toLowerCase())}
            onChange={(e, val) => {
              if (val) handleSelectCity(val.toLowerCase());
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
          />

          {/* Detect Location Button */}
          <Button
            mt={2}
            onClick={handleGetLocation}
            variant="outlined"
            size="small"
            disabled={isLocating}
            sx={{
              borderColor: "#d9d9d9",
              color: "#9e9e9e",
              backgroundColor: "#fafafa",
              "&:hover": {
                borderColor: "#bdbdbd",
                backgroundColor: "#f5f5f5",
                color: "#333",
              },
              "&.Mui-disabled": {
                borderColor: "#e0e0e0",
                color: "#bdbdbd",
                backgroundColor: "#fafafa",
              },
              textTransform: "none",
              fontWeight: 500,
              borderRadius: "8px",
              marginTop: "10px",
            }}
            startIcon={<TbCurrentLocation />}
          >
            {isLocating ? "Detecting..." : "Detect My Location"}
          </Button>

          {/* Only show CityGrid & Other Cities on larger screens */}
          {/* {!isMobile && ( */}
          <>
            <CityGrid allCities={allCities} onSelect={handleSelectCity} />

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
                  }}
                >
                  Other Cities
                </Typography>
                <hr
                  style={{
                    border: "none",
                    borderTop: "1px solid #e0e0e0",
                    margin: "3px 0 20px",
                  }}
                />
                <Grid container spacing={2}>
                  {otherCities?.slice(0, 30).map((city) => (
                    <Grid size={{ xs: 6, sm: 3, md: 2 }} key={city.CityId}>
                      <Typography
                        onClick={() =>
                          handleSelectCity(city.CityName.toLowerCase())
                        }
                        sx={{
                          fontSize: "12px",
                          color: "#666",
                          cursor: "pointer",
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

            {/* Toggle Cities */}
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
                  "&:hover": {
                    backgroundColor: "transparent",
                    textDecoration: "underline",
                  },
                }}
              >
                {showAllCities ? "Hide All Cities" : "View All Cities"}
              </Button>
            </Box>
          </>
          {/* )} */}
        </DialogContent>
      </Dialog>
    </>
  );
}
