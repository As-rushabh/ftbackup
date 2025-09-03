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
  Fade,
  InputAdornment,
  ClickAwayListener,
  SwipeableDrawer,
  alpha,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useSearchEventsAndCitiesQuery } from "../../Redux/Apislice/Search";

// Mobile-optimized SearchBox component
export default function SearchBox({ navigate, onClose }) {
  const [keyword, setKeyword] = useState("");
  const [showResults, setShowResults] = useState(false);
  const wrapperRef = useRef();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const inputRef = useRef(null);

  useEffect(() => {
    // Focus input when component mounts
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();

        // For mobile devices, ensure virtual keyboard appears
        if (isMobile) {
          inputRef.current.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      }
    }, 100);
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

    if (onClose) {
      onClose();
    }

    navigate(`/search?query=${encodeURIComponent(keyword)}`);
  };

  const handleClearSearch = () => {
    setKeyword("");
    setShowResults(false);
    inputRef.current.focus();
  };

  const handleClose = () => {
    setShowResults(false);
    setKeyword("");
    if (onClose) onClose();
  };

  // Calculate appropriate number of columns based on screen size
  const getGridColumns = () => {
    if (isMobile) return 2;
    if (isTablet) return 3;
    return 4;
  };

  // Calculate items to show based on screen size
  const itemsToShow = () => {
    if (isMobile) return 4;
    if (isTablet) return 6;
    return 8;
  };

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
      }}
    >
      {/* Search Header - Sticky for mobile */}
      <Box
        sx={{
          p: 0,
          pb: 2,
          display: "flex",
          alignItems: "center",
          gap: 1,
          borderBottom: 1,
          borderColor: "divider",
          position: "sticky",
          top: 0,
          bgcolor: "background.paper",
          zIndex: 10,
        }}
      >
        {isMobile && (
          <IconButton onClick={handleClose} sx={{ mr: 0 }} aria-label="Go back">
            <ArrowBackIcon />
          </IconButton>
        )}
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search events, cities..."
          value={keyword}
          onChange={handleSearch}
          onFocus={() => keyword && setShowResults(true)}
          inputRef={inputRef}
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
              "&.Mui-focused": {
                backgroundColor: "background.paper",
                boxShadow: (theme) =>
                  `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
              },
            },
          }}
        />
        {!isMobile && (
          <IconButton onClick={handleClose} aria-label="Close search">
            <CloseIcon />
          </IconButton>
        )}
      </Box>

      {/* Results Area */}
      <Box
        sx={{
          flex: 1,
          overflow: "auto",
          p: isMobile ? 1 : 2,
          pt: 1,
        }}
      >
        {isLoading && (
          <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {!isLoading && showResults && keyword && (
          <>
            {results.length > 0 ? (
              <>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  sx={{ mb: 2, px: 1 }}
                >
                  {results.length} result{results.length !== 1 ? "s" : ""} found
                </Typography>

                <Grid container spacing={isMobile ? 1 : 2}>
                  {results.slice(0, itemsToShow()).map((item) => (
                    <Grid
                      size={{ xs: 6, sm: 6, md: 4 }}
                      key={item.EventMasterid}
                    >
                      <Card
                        onClick={() => handleCardClick(item)}
                        sx={{
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          cursor: "pointer",
                          borderRadius: 2,
                          boxShadow: 1,
                          transition: "all 0.2s ease-in-out",
                          "&:hover, &:active": {
                            transform: "translateY(-2px)",
                            boxShadow: 4,
                          },
                          "&:active": {
                            transform: "translateY(0)",
                          },
                        }}
                      >
                        <CardMedia
                          component="img"
                          height={isMobile ? 190 : 200}
                          image={item.EventMainImage}
                          alt={item.EventName}
                          sx={{ objectFit: "cover" }}
                        />
                        <CardContent
                          sx={{
                            flexGrow: 1,
                            p: isMobile ? 1 : 1.5,
                            pb: isMobile ? "8px !important" : "12px !important",
                          }}
                        >
                          <Typography
                            variant={isMobile ? "body2" : "body1"}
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

                {results.length > itemsToShow() && (
                  <>
                    <Divider sx={{ my: 2 }} />
                    <Box sx={{ p: 1 }}>
                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={handleViewAll}
                        sx={{
                          py: 1.5,
                          borderRadius: 2,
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
              <Box sx={{ textAlign: "center", py: 4, px: 2 }}>
                <SearchIcon
                  sx={{ fontSize: 48, color: "text.disabled", mb: 1 }}
                />
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  No results found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Try different keywords or search for events in different
                  cities
                </Typography>
              </Box>
            )}
          </>
        )}

        {!keyword && !isLoading && (
          <Box sx={{ textAlign: "center", py: 4, px: 2 }}>
            <SearchIcon sx={{ fontSize: 48, color: "text.disabled", mb: 1 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Search for events
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Find events by name, location, or date
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}

// Updated Drawer implementation for better mobile experience
export function SearchDrawer({ searchOpen, setSearchOpen, navigate }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <SwipeableDrawer
      anchor="top"
      open={searchOpen}
      onClose={() => setSearchOpen(false)}
      onOpen={() => setSearchOpen(true)}
      disableSwipeToOpen={false}
      swipeAreaWidth={0}
      ModalProps={{
        keepMounted: true, // Better mobile performance
      }}
      PaperProps={{
        sx: {
          height: "100vh",
          bgcolor: "background.paper",
          borderRadius: 0,
        },
      }}
    >
      <SearchBox navigate={navigate} onClose={() => setSearchOpen(false)} />
    </SwipeableDrawer>
  );
}

// Updated IconButton implementation
export function SearchButton({ setSearchOpen }) {
  return (
    <IconButton
      onClick={() => setSearchOpen(true)}
      sx={{
        color: "primary.contrastText",
        p: 1,
        "&:active": {
          transform: "scale(0.95)",
        },
      }}
      aria-label="Search"
    >
      <SearchIcon />
    </IconButton>
  );
}
