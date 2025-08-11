import React, { useEffect, useRef, useState } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
  Stack,
  useTheme,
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
  const [shouldNavigate, setShouldNavigate] = useState(false);
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const theme = useTheme();

  // useEffect(() => {
  //   if (shouldNavigate) {
  //     navigate(`/search?query=${encodeURIComponent(keyword)}`);
  //     setShowResults(true);
  //     setInputValue("");
  //     onSearch("");
  //   }
  // }, [
  //   shouldNavigate,
  //   keyword,
  //   navigate,
  //   setShowResults,
  //   setInputValue,
  //   onSearch,
  // ]);

  const { data = [], isLoading } = useSearchEventsAndCitiesQuery({
    pageIndex: 1,
    pageSize: 10,
    searchBy: keyword,
  });

  const results = data?.data?.UpcomingEventsView || [];
  if (!keyword || isLoading) return null;

  const handleCardClick = (item) => {
    setShowResults(false);

    if (item?.EventMasterid) {
      const route = item.IsPremium
        ? `/navratri/${item.EventMasterid}`
        : `/event/${item.EventMasterid}`;

      navigate(route);
    }
  };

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
        p: 3,
        bgcolor: "#fff",
        borderRadius: 3,
        mt: 2,
        boxShadow: theme.shadows[3],
        maxWidth: 800,
        mx: "auto",
      }}
    >
      <Typography
        variant="h6"
        fontWeight={500}
        mb={2}
        color={theme.palette.primary.main}
        display="flex"
        alignItems="center"
        gap={1}
      >
        <SearchIcon fontSize="medium" />
        Search Results
      </Typography>

      {results.length > 0 ? (
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
            justifyContent: "flex-start",
          }}
        >
          {results.slice(0, 2).map((item) => (
            <Card
              key={item.EventMasterid}
              onClick={() => handleCardClick(item)}
              sx={{
                width: "100%",
                maxWidth: { xs: "100px", sm: "160px", md: "195px" },
                border: "1px solid #e8acfbff",
                borderRadius: 2,
                boxShadow: theme.shadows[1],
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "scale(1.02)",
                  boxShadow: theme.shadows[4],
                },
              }}
            >
              <CardMedia
                component="img"
                image={item.EventMainImage}
                alt={item.EventName}
                sx={{
                  width: "100%",
                  height: "auto",
                  // aspectRatio: "3 / 3",
                  objectFit: "cover",
                }}
              />
              <CardContent sx={{ flexGrow: 1, px: 1, py: 1.2 }}>
                <Typography
                  variant="subtitle2"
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
                  mt={0.5}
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
                    sx={{ fontSize: 12, color: theme.palette.grey[600] }}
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
          ))}
        </Box>
      ) : (
        <Typography color="text.secondary" mt={1}>
          No results found.
        </Typography>
      )}

      {results.length > 0 && (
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
    </Box>
  );
};

export default SearchResults;
