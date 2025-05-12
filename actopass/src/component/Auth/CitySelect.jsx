import { useState, useEffect } from "react";
import {
  TextField,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  FormHelperText,
} from "@mui/material";

const CitySelect = ({
  cities,
  citiesLoading,
  registerError,
  cityId,
  setCityId,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // Handle open state of the dropdown
  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  // Filter cities based on the search term
  const filteredCities = cities?.filter((city) =>
    city.CityName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (!citiesLoading) {
      setIsOpen(true);
    }
  }, [citiesLoading]);

  return (
    <FormControl fullWidth sx={{ mt: 2 }} error={!cityId && !!registerError}>
      <InputLabel>City</InputLabel>

      <Select
        value={cityId}
        label="City"
        onChange={(e) => setCityId(e.target.value)}
        MenuProps={{
          PaperProps: {
            style: {
              maxHeight: 300,
              overflow: "auto",
            },
          },
        }}
        displayEmpty
        open={isOpen}
        onOpen={handleOpen}
        onClose={handleClose}
      >
        {/* Show loading or filtered cities */}
        {citiesLoading ? (
          <MenuItem disabled>Loading...</MenuItem>
        ) : cities?.length > 0 ? (
          filteredCities.map((city) => (
            <MenuItem key={city.CityId} value={city.CityId}>
              {city.CityName}
            </MenuItem>
          ))
        ) : (
          <MenuItem disabled>No cities available</MenuItem>
        )}
      </Select>

      {/* Show register error if city is not selected */}
      {!cityId && registerError && (
        <FormHelperText>{registerError}</FormHelperText>
      )}
    </FormControl>
  );
};

export default CitySelect;
