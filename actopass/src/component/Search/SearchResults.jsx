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
        navigate(`/event/${eventId}`);
      };
      const handleViewAllClick = () => {
        setShouldNavigate(true);
      };
      return (
        <Box
          ref={wrapperRef}
          sx={(theme) => ({
            p: 3,
            bgcolor: "#fff",
            borderRadius: 3,
            mt: 2,
            boxShadow: theme.shadows[3],
            maxWidth: 800,
            mx: "auto",
          })}
        >
          <Typography
            variant="h6"
            fontWeight={500}
            mb={2}
            color="primary"
            display="flex"
            alignItems="center"
            gap={1}
          >
            <SearchIcon fontSize="small" />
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
              {results.slice(0, 3).map((item) => (
                <Card
                  key={item.EventMasterid}
                  onClick={() => handleCardClick(item.EventMasterid)}
                  sx={(theme) => ({
                    width: 180,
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
                  })}
                >
                  <CardMedia
                    component="img"
                    image={item.EventMainImage}
                    alt={item.EventName}
                    sx={{
                      height: 160,
                      objectFit: "cover",
                      width: "100%",
                    }}
                  />
                  <CardContent sx={{ flexGrow: 1, px: 1, py: 1 }}>
                    <Typography
                      variant="subtitle2"
                      fontWeight={600}
                      noWrap
                      sx={{ color: "#111" }}
                    >
                      {item.MegaEventMasterName || item.EventName}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mt: 0.5,
                      }}
                      noWrap
                    >
                      <LocationOnIcon sx={{ fontSize: 16, mr: 0.5 }} />
                      {item.CityName}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mt: 0.3,
                      }}
                      noWrap
                    >
                      <CalendarTodayIcon sx={{ fontSize: 16, mr: 0.5 }} />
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
              sx={(theme) => ({
                mt: 3,
                fontWeight: 600,
                borderRadius: 2,
                textTransform: "capitalize",
                backgroundColor: theme.palette.primary.main,
                "&:hover": {
                  backgroundColor: theme.palette.primary.dark,
                },
              })}
            >
              View All Results ({results.length})
            </Button>
          )}
        </Box>
      );
    };

    export default SearchResults;
