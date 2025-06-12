import React, { useEffect, useRef, useState } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
  Stack,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import SearchIcon from "@mui/icons-material/Search";
import { useSearchEventsAndCitiesQuery } from "../../Redux/Apislice/Search";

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
  useEffect(() => {
    if (shouldNavigate) {
      navigate(`/search?query=${encodeURIComponent(keyword)}`);
      setShowResults(true);
      setInputValue("");
      onSearch("");
    }
  }, [
    shouldNavigate,
    keyword,
    navigate,
    setShowResults,
    setInputValue,
    onSearch,
  ]);

  const { data = [], isLoading } = useSearchEventsAndCitiesQuery({
    pageIndex: 1,
    pageSize: 10,
    searchBy: keyword,
  });

  const results = data?.data?.UpcomingEventsView || [];

  if (!keyword || isLoading) return null;
  const handleCardClick = (eventId) => {
    setShowResults(false);
    navigate("/event-details", {
      state: { eventMasterId: eventId },
    });
  };
  const handleViewAllClick = () => {
    setShouldNavigate(true);
  };
  return (
    <Box
      ref={wrapperRef}
      sx={{
        p: 3,
        bgcolor: "#fff",
        borderRadius: 3,
        mt: 2,
        boxShadow: 3,
        maxWidth: 800,
        mx: "auto",
      }}
    >
      <Typography
        variant="h6"
        fontWeight={400}
        mb={2}
        color="primary"
        display="flex"
        alignItems="center"
        gap={1}
      >
        <SearchIcon />
        Search Results
      </Typography>

      {results.length > 0 ? (
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
            justifyContent: "left",
          }}
        >
          {results.slice(0, 3).map((item) => (
            <Card
              key={item.EventMasterid}
              onClick={() => handleCardClick(item.EventMasterid)}
              sx={{
                width: 180,
                height: 280,
                borderRadius: 2,
                boxShadow: 1,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
              }}
            >
              <CardMedia
                component="img"
                image={item.EventMainImage}
                alt={item.EventName}
                sx={{
                  height: 160,
                  objectFit: "cover",
                }}
              />
              <CardContent sx={{ flexGrow: 1, px: 1, py: 0.5 }}>
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  gutterBottom
                  noWrap
                >
                  {item.MegaEventMasterName || item.EventName}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ display: "flex", alignItems: "center", mb: 0.5 }}
                  noWrap
                >
                  <LocationOnIcon
                    sx={{ fontSize: 16, mr: 0.5, color: "#757575" }}
                  />
                  {item.CityName}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ display: "flex", alignItems: "center" }}
                  noWrap
                >
                  <CalendarTodayIcon
                    sx={{ fontSize: 16, mr: 0.5, color: "#757575" }}
                  />
                  {new Date(item.UpcomingDate).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      ) : (
        <Typography color="text.secondary">No results found.</Typography>
      )}

      {results.length > 0 && (
        <Button
          fullWidth
          variant="contained"
          className="ignore-outside-click"
          onClick={handleViewAllClick}
          disabled={clicked}
          sx={{
            mt: 2,
            fontWeight: 700,
            borderRadius: 2,
            textTransform: "capitalize",
          }}
        >
          View All Results ({results.length})
        </Button>
      )}
    </Box>
  );
};

export default SearchResults;
