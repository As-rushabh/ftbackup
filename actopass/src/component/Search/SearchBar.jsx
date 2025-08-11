// import React, { useState, useEffect } from "react";
// import { TextField, InputAdornment, IconButton, Box } from "@mui/material";
// import SearchIcon from "@mui/icons-material/Search";
// import CloseIcon from "@mui/icons-material/Close";

// const SearchBar = ({
//   onSearch,
//   onFocus,
//   onCancel,
//   inputValue,
//   setInputValue,
// }) => {
//   const [debouncedValue, setDebouncedValue] = useState("");

//   // Debounce effect
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedValue(inputValue);
//     }, 300);
//     return () => clearTimeout(timer);
//   }, [inputValue]);

//   useEffect(() => {
//     if (debouncedValue.trim()) {
//       onSearch(debouncedValue.trim());
//     }
//   }, [debouncedValue, onSearch]);

//   const handleCancel = () => {
//     setInputValue("");
//     setDebouncedValue("");
//     onSearch("");
//     onCancel();
//   };

//   return (
//     <Box sx={{ width: "100%", maxWidth: 600 }}>
//       <TextField
        
//         fullWidth
//         variant="outlined"
//         type="text"
//         placeholder="Search for Events, Parties, and Live Shows..."
//         value={inputValue}
//         onChange={(e) => setInputValue(e.target.value)}
//         onFocus={onFocus}
//         autoComplete="off"
//         sx={{
//           backgroundColor: "#fff",
//           borderRadius: 2,
//           boxShadow: 1,
//         }}
//         InputProps={{
//           startAdornment: (
//             <InputAdornment position="start">
//               <SearchIcon color="action" />
//             </InputAdornment>
//           ),
//           endAdornment: inputValue ? (
//             <InputAdornment position="end">
//               <IconButton onClick={handleCancel}>
//                 <CloseIcon />
//               </IconButton>
//             </InputAdornment>
//           ) : null,
//         }}
//       />
//     </Box>
//   );
// };

// export default SearchBar;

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
  const [placeholder, setPlaceholder] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const placeholderTexts = [
    "Navaratri Events...",
    "Live Concerts or Events...",
    "Standup Comedy...",
  ];

  // Typing animation effect
  useEffect(() => {
    const currentText = placeholderTexts[textIndex];
    const updatedText = isDeleting
      ? currentText.substring(0, charIndex - 1)
      : currentText.substring(0, charIndex + 1);

    setPlaceholder(updatedText);

    let typingSpeed = 120;
    let delayAfterFullText = 2000;
    let delayAfterDelete = 1000;

    const isTypingComplete = !isDeleting && updatedText === currentText;
    const isDeletingComplete = isDeleting && updatedText === "";

    const timer = setTimeout(
      () => {
        if (isTypingComplete) {
          setIsDeleting(true);
        } else if (isDeletingComplete) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % placeholderTexts.length);
        } else {
          setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
        }
      },
      isTypingComplete
        ? delayAfterFullText
        : isDeletingComplete
        ? delayAfterDelete
        : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, textIndex]);

  // Debounce search input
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
    <Box sx={{ width: "100%", maxWidth: { xs: "100%", sm: "100%", md: "600px" } }}>
      <TextField
        fullWidth
        variant="outlined"
        type="text"
        placeholder={placeholder}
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
