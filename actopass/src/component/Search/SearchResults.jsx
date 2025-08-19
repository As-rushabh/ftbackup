import React, { useState, useRef } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
  Stack,
  Grid,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import SearchIcon from "@mui/icons-material/Search";
import { useSearchEventsAndCitiesQuery } from "../../Redux/Apislice/Search";
import { flushSync } from "react-dom";

const SearchResults = ({
  keyword,
  setShowResults,
  onSearch,
  setInputValue,
}) => {
  const [clicked, setClicked] = useState(false);
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));
  // API call
  const { data = [], isLoading } = useSearchEventsAndCitiesQuery({
    pageIndex: 1,
    pageSize: 10,
    searchBy: keyword,
  });

  const results = data?.data?.UpcomingEventsView || [];
  if (!keyword || isLoading) return null;

  // Card click handler
  const handleCardClick = (item) => {
    setShowResults(false);
    if (item?.EventMasterid) {
      const route = item.IsPremium
        ? `/navratri/${item.EventMasterid}`
        : `/event/${item.EventMasterid}`;
      navigate(route);
    }
  };

  // View all click handler
  const handleViewAllClick = () => {
    flushSync(() => {
      setClicked(true);
      setShowResults(false);
      setInputValue("");
      onSearch("");
    });
    navigate(`/search?query=${encodeURIComponent(keyword)}`);
  };

  return (
    <Box
      ref={wrapperRef}
      sx={{
        bgcolor: "#fff",
        borderRadius: 3,
        boxShadow: { xs: 0, md: theme.shadows[5] },
        maxWidth: { xs: "100%" },
        mx: "auto",
        p: { xs: 2, sm: 3 },
        display: "flex",
        flexDirection: "column",
        minHeight: { xs: "100vh", md: "auto" },
        pb: { xs: 10, sm: 3 },
      }}
    >
      {/* Heading */}
      <Typography
        variant="h6"
        fontWeight={500}
        mb={2}
        color={theme.palette.primary.main}
        fontSize={{ xs: "1.2rem", sm: "1.5rem" }}
        display="flex"
        alignItems="center"
        gap={1}
      >
        <SearchIcon fontSize="medium" />
        Search Results
      </Typography>

      {/* Grid Layout */}
      {results.length > 0 ? (
        <Grid container spacing={2}>
          {results.slice(0, 6).map((item) => (
            <Grid size={{ xs: 12, sm: 4, md: 4 }} key={item.EventMasterid}>
              <Card
                onClick={() => handleCardClick(item)}
                sx={{
                  border: "1px solid #e0e0e0",
                  borderRadius: 2,
                  boxShadow: theme.shadows[1],
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: theme.shadows[4],
                  },
                }}
              >
                {/* Image with fixed height */}
                <CardMedia
                  component="img"
                  image={item.EventMainImage}
                  alt={item.EventName}
                  sx={{
                    width: "100%",
                    height: { xs: "auto", sm: 250, md: 200 },
                    objectFit: "cover",
                  }}
                />

                <CardContent sx={{ px: 1.5, py: 1.5, flexGrow: 1 }}>
                  <Typography
                    variant="subtitle1"
                    fontWeight={600}
                    noWrap
                    sx={{ color: theme.palette.text.primary }}
                  >
                    {item.MegaEventMasterName || item.EventName}
                  </Typography>

                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={0.5}
                    mt={0.8}
                  >
                    <LocationOnIcon
                      sx={{ fontSize: 15, color: theme.palette.grey[600] }}
                    />
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      noWrap
                      sx={{ lineHeight: 1.2 }}
                    >
                      {item.CityName}
                    </Typography>
                  </Stack>

                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={0.5}
                    mt={0.3}
                  >
                    <CalendarTodayIcon
                      sx={{ fontSize: 13, color: theme.palette.grey[600] }}
                    />
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      noWrap
                      sx={{ lineHeight: 1.2 }}
                    >
                      {new Date(item.UpcomingDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography color="text.secondary" mt={1}>
          No results found.
        </Typography>
      )}

      {/* View All Button */}
      {results.length > 0 && (
        <>
          {/* Desktop / Tablet button → normal flow */}
          {!isMobile && (
            <Button
              fullWidth
              variant="contained"
              className="ignore-outside-click"
              onClick={handleViewAllClick}
              disabled={clicked}
              sx={{
                mt: 3,
                fontWeight: 600,
                borderRadius: 2,
                textTransform: "capitalize",
                backgroundColor: theme.palette.primary.main,
                "&:hover": {
                  backgroundColor: theme.palette.primary.dark,
                },
              }}
            >
              View All Results ({results.length})
            </Button>
          )}

          {/* Mobile button → bottom fixed */}
          {isMobile && (
            <Box
              sx={{
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                p: 2,

                bgcolor: "#fff",
                boxShadow: "0 -2px 8px rgba(0,0,0,0.1)",
                zIndex: 1200,
              }}
            >
              <Button
                fullWidth
                variant="contained"
                className="ignore-outside-click"
                onClick={handleViewAllClick}
                disabled={clicked}
                sx={{
                  fontWeight: 600,
                  borderRadius: 2,
                  textTransform: "capitalize",
                  backgroundColor: theme.palette.primary.main,
                  "&:hover": {
                    backgroundColor: theme.palette.primary.dark,
                  },
                }}
              >
                View All Results ({results.length})
              </Button>
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default SearchResults;
