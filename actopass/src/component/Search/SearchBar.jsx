import React, { useState, useEffect } from "react";
import { TextField, InputAdornment, IconButton, Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";

const SearchBar = ({
  onSearch,
  onFocus,
  onCancel,
  inputValue,
  setInputValue,
}) => {
  const [debouncedValue, setDebouncedValue] = useState("");

  // Debounce effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, 300);
    return () => clearTimeout(timer);
  }, [inputValue]);

  useEffect(() => {
    if (debouncedValue.trim()) {
      onSearch(debouncedValue.trim());
    }
  }, [debouncedValue, onSearch]);

  const handleCancel = () => {
    setInputValue("");
    setDebouncedValue("");
    onSearch("");
    onCancel();
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 600 }}>
      <TextField
        
        fullWidth
        variant="outlined"
        type="text"
        placeholder="Search for Events, Parties, and Live Shows..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onFocus={onFocus}
        autoComplete="off"
        sx={{
          backgroundColor: "#fff",
          borderRadius: 2,
          boxShadow: 1,
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon color="action" />
            </InputAdornment>
          ),
          endAdornment: inputValue ? (
            <InputAdornment position="end">
              <IconButton onClick={handleCancel}>
                <CloseIcon />
              </IconButton>
            </InputAdornment>
          ) : null,
        }}
      />
    </Box>
  );
};

export default SearchBar;
