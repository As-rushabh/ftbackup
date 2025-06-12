import React from "react";
import {
  Box,
  Container,
  Typography,
  Skeleton,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useSearchEventsAndCitiesQuery } from "../../Redux/Apislice/Search";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const navigate = useNavigate();
  const { data, isLoading, isError } = useSearchEventsAndCitiesQuery({
    pageIndex: 1,
    pageSize: 100,
    searchBy: query,
  });

  const results = data?.data?.UpcomingEventsView || [];

  const renderSkeletons = () => {
    return Array.from({ length: 8 }).map((_, index) => (
      <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
        <Card sx={{ borderRadius: 2, overflow: "hidden", boxShadow: 1 }}>
          <Skeleton variant="rectangular" height={240} />
          <CardContent>
            <Skeleton height={24} width="80%" />
            <Skeleton height={20} width="60%" />
          </CardContent>
        </Card>
      </Grid>
    ));
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h5" mb={3}>
        {results.length} Results Found For “{query}”
      </Typography>

      {isError && <Typography color="error">Error loading results.</Typography>}

      {!isLoading && results.length === 0 && (
        <Typography>No matching events found.</Typography>
      )}

      <Grid container spacing={3}>
        {isLoading
          ? renderSkeletons()
          : results.map((event) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={event.EventMasterid}>
                <Card
                  onClick={() =>
                    navigate("/event-details", {
                      state: { eventMasterId: event?.EventMasterid },
                    })
                  }
                  sx={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderRadius: 2,
                    overflow: "hidden",
                    boxShadow: 1,
                    backgroundColor: "#fff",
                    cursor: "pointer",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    "&:hover": {
                      transform: "scale(1.02)",
                      boxShadow: 4,
                    },
                  }}
                >
                  <Box
                    sx={{ width: "100%", height: "240px", overflow: "hidden" }}
                  >
                    <CardMedia
                      component="img"
                      image={event.EventMainImage || "/placeholder.png"}
                      alt={event.EventName}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>

                  <CardContent sx={{ px: 1.5, pt: 2, pb: 2 }}>
                    <Typography
                      variant="subtitle1"
                      fontWeight={600}
                      gutterBottom
                      sx={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                      }}
                    >
                      {event.MegaEventMasterName || event.EventName}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      {event.CityName} –{" "}
                      {event.UpcomingDate
                        ? new Date(event.UpcomingDate).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : ""}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
      </Grid>
    </Container>
  );
};

export default SearchPage;
