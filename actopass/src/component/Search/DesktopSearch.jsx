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
  alpha,
  InputAdornment,
  ClickAwayListener,
  Fade,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { useSearchEventsAndCitiesQuery } from "../../Redux/Apislice/Search";
import { useThemeColors } from "../../utils/ThemeContext";
import { trackEvent } from "../../utils/facebook";

export default function DesktopSearch({ navigate }) {
  const [keyword, setKeyword] = useState("");
  const [showResults, setShowResults] = useState(false);
  const wrapperRef = useRef();
  const theme = useTheme();
  const { headerBg, headerText } = useThemeColors();
  const { data, isLoading } = useSearchEventsAndCitiesQuery(
    {
      pageIndex: 1,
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
    navigate(`/search?query=${encodeURIComponent(keyword)}`);
  };

  const handleClearSearch = () => {
    setKeyword("");
    setShowResults(false);
  };

  const handleClickAway = () => {
    setShowResults(false);
  };
  // facebook init pixel
  useEffect(() => {
    if (keyword.trim() && results.length > 0) {
      trackEvent("Search", {
        search_string: keyword,
        content_category: "Event search",
        num_results: results.length,
      });
    }
  }, [results, keyword]);

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Box
        ref={wrapperRef}
        sx={{
          position: "relative",
          width: "100%",
          maxWidth: 500,
        }}
      >
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search events, cities..."
          value={keyword}
          onChange={handleSearch}
          onFocus={() => keyword && setShowResults(true)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "text.secondary" }} />
              </InputAdornment>
            ),
            endAdornment: keyword && (
              <InputAdornment position="end">
                <IconButton
                  aria-label="Clear search"
                  onClick={handleClearSearch}
                  edge="end"
                  size="small"
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ),
            sx: {
              borderRadius: 2,
              backgroundColor: "action.hover",
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#f5f5f5",
              borderRadius: "8px",
              "& input": {
                color: "#000",
                "::placeholder": {
                  color: "#000",
                },
              },
              "& .MuiSvgIcon-root": {
                color: "#555",
              },
              "&.Mui-focused": {
                backgroundColor: "#fff",
                boxShadow: "0 0 0 2px rgba(25, 118, 210, 0.25)",
              },
            },
          }}
        />

        {/* Results Dropdown */}
        <Fade in={showResults && keyword}>
          <Paper
            elevation={8}
            sx={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              zIndex: 1300,
              borderRadius: 2,
              overflow: "hidden",
              maxHeight: "80vh",
              overflowY: "auto",
              mt: 1,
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
                variant="subtitle1"
                sx={{ display: "flex", alignItems: "center" }}
              >
                <SearchIcon sx={{ mr: 1, fontSize: 20 }} />
                Search Results
              </Typography>
              {/* <IconButton onClick={() => setShowResults(false)} size="small">
                <CloseIcon />
              </IconButton> */}
            </Box>

            {/* Loading State */}
            {isLoading && (
              <Box sx={{ p: 3, display: "flex", justifyContent: "center" }}>
                <CircularProgress size={24} />
              </Box>
            )}

            {/* Results */}
            {!isLoading && results.length > 0 ? (
              <>
                <Grid container spacing={2} sx={{ p: 2 }}>
                  {results.slice(0, 6).map((item) => (
                    <Grid size={{ xs: 4 }} key={item.EventMasterid}>
                      <Card
                        onClick={() => handleCardClick(item)}
                        sx={{
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                          "&:hover": {
                            transform: "translateY(-4px)",
                            boxShadow: 4,
                          },
                        }}
                      >
                        <CardMedia
                          component="img"
                          height={140}
                          image={item.EventMainImage}
                          alt={item.EventName}
                          sx={{ objectFit: "cover" }}
                        />
                        <CardContent sx={{ flexGrow: 1, p: 1.5 }}>
                          <Typography
                            variant="body2"
                            fontWeight={600}
                            sx={{
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                              mb: 1,
                              lineHeight: 1.3,
                            }}
                          >
                            {item.EventName}
                          </Typography>

                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              mb: 0.5,
                            }}
                          >
                            <LocationOnIcon
                              sx={{
                                fontSize: 16,
                                color: "text.secondary",
                                mr: 0.5,
                              }}
                            />
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              noWrap
                            >
                              {item.CityName}
                            </Typography>
                          </Box>

                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <CalendarTodayIcon
                              sx={{
                                fontSize: 14,
                                color: "text.secondary",
                                mr: 0.5,
                              }}
                            />
                            <Typography
                              variant="caption"
                              color="text.secondary"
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
                {results.length > 3 && (
                  <>
                    <Divider />
                    <Box sx={{ p: 2, bgcolor: "background.paper" }}>
                      <Button
                        fullWidth
                        variant="contained"
                        onClick={handleViewAll}
                        sx={{
                          py: 1,
                          borderRadius: 1,
                          textTransform: "none",
                          fontWeight: 600,
                        }}
                      >
                        View All Results (
                        {data?.data?.TotalCount || results.length})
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
        </Fade>
      </Box>
    </ClickAwayListener>
  );
}
