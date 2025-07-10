import React from "react";
import {
  Box,
  Container,
  Typography,
  Skeleton,
  Card,
  CardMedia,
  CardContent,
  Grid,
} from "@mui/material";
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
      <Grid item size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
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
      <Typography variant="h5" fontWeight={600} mb={3}>
        {results.length} Results Found For “{query}”
      </Typography>

      {isError && (
        <Typography color="error" mt={2}>
          Error loading results.
        </Typography>
      )}

      {!isLoading && results.length === 0 && (
        <Typography color="text.secondary" mt={2}>
          No matching events found.
        </Typography>
      )}

      <Grid container spacing={3}>
        {isLoading
          ? renderSkeletons()
          : results.map((event) => (
              <Grid
                item
                size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                key={event.EventMasterid}
              >
                <Card
                  onClick={() => navigate(`/event/${event?.EventMasterid}`)}
                  sx={(theme) => ({
                    height: "100%",
                    borderRadius: 3,
                    boxShadow: theme.shadows[2],
                    backgroundColor: "#fff",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: theme.shadows[5],
                    },
                  })}
                >
                  <CardMedia
                    component="img"
                    image={event.EventMainImage || "/placeholder.png"}
                    alt={event.EventName}
                    sx={{
                      height: 220,
                      width: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <CardContent sx={{ px: 2, pt: 2, pb: 1.5 }}>
                    <Typography
                      variant="subtitle1"
                      fontWeight={700}
                      sx={{
                        mb: 0.5,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        color: "#1a1a1a",
                      }}
                    >
                      {event.EventName}
                    </Typography>

                    <Typography
                      variant="caption"
                      sx={{
                        color: "text.secondary",
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        fontSize: "0.75rem",
                      }}
                    >
                      {event.CityName}
                    </Typography>

                    <Typography
                      variant="caption"
                      sx={{
                        color: "text.secondary",
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        fontSize: "0.75rem",
                        mt: 0.3,
                      }}
                    >
                      🗓{" "}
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
