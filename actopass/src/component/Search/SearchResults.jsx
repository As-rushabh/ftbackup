import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  TextField,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { useSearchEventsAndCitiesQuery } from "../../Redux/Apislice/Search";

export default function SearchBox({ navigate, onClose }) {
  const [keyword, setKeyword] = useState("");
  const [showResults, setShowResults] = useState(false);
  const wrapperRef = useRef();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));


  const inputRef = useRef(null);
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // API Call
  const { data, isLoading } = useSearchEventsAndCitiesQuery(
    {
      pageIndex: 1,
      pageSize: 10,
      searchBy: keyword,
    },
    { skip: !keyword }
  );

  const results = data?.data?.UpcomingEventsView || [];

  const handleSearch = (e) => {
    const val = e.target.value;
    setKeyword(val);
    setShowResults(Boolean(val));
  };

  const handleCardClick = (item) => {
    setShowResults(false);
    setKeyword("");

    // Close the drawer on mobile after selection
    if (onClose) {
      onClose();
    }

    if (item?.EventMasterid) {
      const route = item.IsPremium
        ? `/navratri/${item.EventMasterid}`
        : `/event/${item.EventMasterid}`;
      navigate(route, { replace: true });
    }
  };

  const handleViewAll = () => {
    setShowResults(false);
    setKeyword("");

    // Close the drawer on mobile
    if (onClose) {
      onClose();
    }

    navigate(`/search?query=${encodeURIComponent(keyword)}`);
  };

  const handleClearSearch = () => {
    setKeyword("");
    setShowResults(false);
  };

  return (
    <Box
      ref={wrapperRef}
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: 800,
        height: isMobile ? "100%" : "auto",
        p: isMobile ? 2 : 0,
      }}
    >
      {/* Search Input with Close Button for Mobile */}
      <Box sx={{ display: "flex", alignItems: "center", mb: isMobile ? 2 : 0 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search events..."
          value={keyword}
          onChange={handleSearch}
          onFocus={() => keyword && setShowResults(true)}
          inputRef={inputRef}
          InputProps={{
            startAdornment: (
              <SearchIcon sx={{ color: "action.active", mr: 1 }} />
            ),
            sx: {
              borderRadius: 2,
              backgroundColor: "background.paper",
            },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: "divider",
              },
              "&:hover fieldset": {
                borderColor: "primary.main",
              },
              "&.Mui-focused fieldset": {
                borderColor: "primary.main",
                boxShadow: "0 0 0 2px rgba(25, 118, 210, 0.2)",
              },
            },
          }}
        />

        {isMobile && (
          <IconButton
            onClick={onClose}
            sx={{ ml: 1 }}
            aria-label="Close search"
          >
            <CloseIcon />
          </IconButton>
        )}
      </Box>

      {/* Results Dropdown */}
      {showResults && keyword && (
        <Paper
          elevation={4}
          sx={{
            position: isMobile ? "static" : "absolute",
            top: isMobile ? "auto" : "110%",
            left: 0,
            right: 0,
            zIndex: 1200,
            borderRadius: 2,
            overflow: "hidden",
            maxHeight: isMobile ? "calc(100% - 80px)" : "80vh",
            overflowY: "auto",
            mt: isMobile ? 2 : 0,
          }}
        >
          {/* Header */}
          <Box
            sx={{
              p: 2,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              bgcolor: "background.paper",
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography
              variant="h6"
              sx={{ display: "flex", alignItems: "center" }}
            >
              <SearchIcon sx={{ mr: 1 }} />
              Search Results
            </Typography>
            <IconButton onClick={() => setShowResults(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Loading State */}
          {isLoading && (
            <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
              <CircularProgress />
            </Box>
          )}

          {/* Results */}
          {!isLoading && results.length > 0 ? (
            <>
              <Grid container spacing={2} sx={{ p: 2 }}>
                {results.slice(0, isMobile ? 4 : 6).map((item) => (
                  <Grid size={{ xs: 6, sm: 4, md: 4 }} key={item.EventMasterid}>
                    <Card
                      onClick={() => handleCardClick(item)}
                      sx={{
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        transition: "all 0.2s ease",
                        cursor: "pointer",
                        "&:hover": {
                          transform: "translateY(-4px)",
                          boxShadow: 6,
                        },
                      }}
                    >
                      <CardMedia
                        component="img"
                        height={
                          isMobile
                            ? "max-content"
                            : { xs: 160, sm: 200, md: 240 }
                        }
                        image={item.EventMainImage}
                        alt={item.EventName}
                        sx={{ objectFit: "cover" }}
                      />
                      <CardContent
                        sx={{
                          flexGrow: 1,
                          p: isMobile ? 1 : 2,
                          pb: isMobile ? "8px !important" : "16px !important",
                          display: "flex",
                          flexDirection: "column",
                          gap: isMobile ? 0.8 : 1.2, // Better spacing between elements
                        }}
                      >
                        {/* Event Name */}
                        <Typography
                          variant={isMobile ? "body1" : "subtitle1"}
                          fontWeight={600}
                          noWrap
                          sx={{
                            lineHeight: 1.3,
                          }}
                        >
                          {item.EventName}
                        </Typography>

                        {/* Location */}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                          }}
                        >
                          <LocationOnIcon
                            color="action"
                            sx={{ fontSize: 18, marginLeft: "-4px" }}
                          />
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            noWrap
                            sx={{ lineHeight: 1.4 }}
                          >
                            {item.CityName}
                          </Typography>
                        </Box>

                        {/* Date */}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                          }}
                        >
                          <CalendarTodayIcon
                            color="action"
                            sx={{ fontSize: 16 }}
                          />
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ lineHeight: 1.4 }}
                          >
                            {new Date(item.UpcomingDate).toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              }
                            )}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              {/* View All Button */}
              {results.length > (isMobile ? 4 : 6) && (
                <>
                  <Divider />
                  <Box
                    sx={{
                      position: isMobile ? "static" : "sticky",
                      bottom: 0,
                      bgcolor: "#fff",
                      p: 2,
                      borderTop: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={handleViewAll}
                      sx={{
                        py: 1.5,
                        borderRadius: 1,
                        textTransform: "none",
                        fontWeight: 600,
                      }}
                    >
                      View All Results ({results.length})
                    </Button>
                  </Box>
                </>
              )}
            </>
          ) : (
            !isLoading && (
              <Box sx={{ p: 3, textAlign: "center" }}>
                <Typography color="text.secondary">
                  No results found for "{keyword}"
                </Typography>
              </Box>
            )
          )}
        </Paper>
      )}
    </Box>
  );
}
