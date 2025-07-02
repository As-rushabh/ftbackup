import { useState, useEffect } from "react";
import {
  TextField,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  FormHelperText,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setCity } from "../../Redux/Slice/citySlice";

const CitySelect = ({
  cities,
  citiesLoading,
  registerError,
  cityId,
  setCityId,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  const filteredCities = cities?.filter((city) =>
    city.CityName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCityChange = (e) => {
    const selectedId = e.target.value;
    const selectedCity = cities.find((c) => c.CityId === selectedId);
    setCityId(selectedId);

    if (selectedCity) {
      dispatch(setCity(selectedCity.CityName));
      navigate(`/explore?city=${selectedCity.CityName.toLowerCase()}`);
    }
  };

  useEffect(() => {
    if (!citiesLoading) setIsOpen(true);
  }, [citiesLoading]);

  return (
    <FormControl fullWidth sx={{ mt: 2 }} error={!cityId && !!registerError}>
      <InputLabel>City</InputLabel>
      <Select
        value={cityId}
        label="City"
        onChange={handleCityChange}
        open={isOpen}
        onOpen={handleOpen}
        onClose={handleClose}
        MenuProps={{
          PaperProps: {
            style: {
              maxHeight: 300,
              overflow: "auto",
            },
          },
        }}
        displayEmpty
      >
        {citiesLoading ? (
          <MenuItem disabled>Loading...</MenuItem>
        ) : filteredCities.length > 0 ? (
          filteredCities.map((city) => (
            <MenuItem key={city.CityId} value={city.CityId}>
              {city.CityName}
            </MenuItem>
          ))
        ) : (
          <MenuItem disabled>No cities available</MenuItem>
        )}
      </Select>

      {!cityId && registerError && (
        <FormHelperText>{registerError}</FormHelperText>
      )}
    </FormControl>
  );
};

export default CitySelect;
