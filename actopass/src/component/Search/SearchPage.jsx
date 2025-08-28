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
  Tooltip,
  Stack,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useSearchEventsAndCitiesQuery } from "../../Redux/Apislice/Search";
import { MdCurrencyRupee, MdLocationOn } from "react-icons/md";
import { theme } from "../../utils/Fonts";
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

                const theme = useTheme();
                const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const renderSkeletons = () => {
    return Array.from({ length: 8 }).map((_, index) => (
      <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
        <Card sx={{ borderRadius: 2, overflow: "hidden", boxShadow: 1 }}>
          <Skeleton variant="rectangular" height={340} />
          <CardContent className="custom-card-content">
            <Skeleton height={24} width="80%" sx={{ mb: 1 }} />
            <Skeleton height={20} width="60%" sx={{ mb: 1.5 }} />

            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              mt={1}
            >
              <Skeleton variant="text" width="40%" height={20} />
              <Skeleton variant="text" width="30%" height={20} />
            </Stack>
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
          : results.map((event) => {
              const image = event?.EventMainImage || "/placeholder.png";
              const title = event?.EventName || "Untitled Event";
              const location =
                event?.AddressLandMark || event?.CityName || "India";
              const price = Number(
                event?.MIN_Price || event?.MinumPrice || event?.price || 0
              ).toLocaleString("en-IN");

              const parsedDate = new Date(event?.UpcomingDate);
              const shortFormat = !isNaN(parsedDate)
                ? parsedDate.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
              : "Coming Soon"; 
                  

              return (
                <Grid
                  size={{ xs: 6, sm: 6, md: 4, lg: 3 }}
                  key={event.EventMasterid}
                  sx={styles.gridItem}
                >
                  <Card
                    onClick={() => {
                      if (event?.EventMasterid) {
                        const route = event.IsPremium
                          ? `/navratri/${event.EventMasterid}`
                          : `/event/${event.EventMasterid}`;
                        navigate(route);
                      }
                    }}
                    sx={styles.card}
                  >
                    <CardMedia
                      component="img"
                      image={image}
                      alt={title}
                      sx={styles.cardMedia}
                      onError={(e) => (e.target.src = "/placeholder.png")}
                    />
                    <CardContent
                      sx={{
                        p: { xs: "10px !important", md: "16px !important" },
                      }}
                    >
                      <Tooltip title={title}>
                        <Typography
                          variant={isMobile ? "subtitle2" : "subtitle1"}
                          sx={styles.eventName}
                        >
                          {title}
                        </Typography>
                      </Tooltip>

                      {/* <Tooltip title={location}>
                        <Typography sx={styles.address}>
                          <MdLocationOn size={16} style={{ marginRight: 4 }} />
                          {location}
                        </Typography>
                      </Tooltip> */}

                      {/* Commented location */}
                      {/* <Typography
                        component="div"
                        variant="body2"
                        sx={{
                          ...styles.address,
                          display: "flex",
                          alignItems: "center",
                          maxWidth: 220,
                        }}
                      >
                        <Box sx={{ flexShrink: 0, mr: 0.5 }}>
                          <MdLocationOn />
                        </Box>
                        <Box
                          // component="span"
                          variant="body1"
                          sx={{
                            overflow: "hidden",
                            whiteSpace: "nowrap",
                            textOverflow: "ellipsis",
                            display: "block",
                            flexGrow: 1,
                            mb: "3px",
                          }}
                        >
                          {location}
                        </Box>
                      </Typography> */}

                      

                      <Stack
                        // direction="row"
                        // alignItems="center"
                        // justifyContent="space-between"
                        mt={{ xs: 0, md: 1 }}
                        sx={{
                          display: "flex",
                          flexWrap: "wrap",
                          alignItems: { xs: "baseline", md: "center" },
                          flexDirection: { xs: "column", md: "row" },
                          justifyContent: { xs: "center", md: "space-between" },
                        }}
                      >
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={0.5}
                        >
                          {/* <MdCurrencyRupee
                                      fontSize="1rem"
                                      color={theme.palette.primary.main}
                                    /> */}
                          <Typography variant="body1" sx={styles.price}>
                            <b>Rs. {price}</b>
                          </Typography>
                        </Stack>

                        <Typography variant="body2" sx={styles.dateTime}>
                          {shortFormat}
                        </Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
      </Grid>
    </Container>
  );
};

export default SearchPage;

const styles = {
  gridItem: {
    // border: "1px solid #eee",
    borderRadius: "12px",
    
    overflow: "hidden",
    // marginTop: "16px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.08)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
    "&:hover": {
      transform: "scale(1.015)",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1), 0 6px 20px rgba(0,0,0,0.1)",
    },
    border: "1px solid #e8acfbff",
  },
  card: {
    width: "100%",
    overflow: "hidden",
    boxShadow: "none",
    cursor: "pointer",
    backgroundColor: "#fff",
  },
  cardMedia: {
    width: "100%",
    height: "auto",
    // aspectRatio: "4 / 5",
    objectFit: "cover",
    borderBottom: "1px solid #eee",
  },
  cardContent: {
    padding: "12px 16px",
  },
  eventName: {
    // fontSize: "1rem",
    fontWeight: 500,
    // color: theme.palette.primary.main,
    display: "-webkit-box",
    WebkitLineClamp: 1,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
    cursor: "default",
    lineHeight: 1.4,
    // mb: 1,
  },
  address: {
    display: "flex",
    alignItems: "center",
    color: theme.palette.text.secondary,
    fontSize: "0.85rem",
    mb: 1,
    "@media (max-width:500px)": {
      display: "none",
    },
  },
  price: {
    fontWeight: 500,
    // fontSize: "0.95rem",
    color: theme.palette.text.primary,
  },
  dateTime: {
    fontWeight: 500,
    // fontSize: "0.85rem",
    color: theme.palette.text.primary,
  },
};
