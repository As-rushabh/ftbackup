import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Avatar,
  Container,
  Grid,
  Divider,
  Skeleton,
  Paper,
} from "@mui/material";
import { useGetartistQuery } from "../../Redux/Apislice/Artist";

const ArtistDetailsPage = () => {
  const { id } = useParams();
  const artistId = id?.split("-")[0];
  const [pageIndex, setPageIndex] = useState(1);

  const {
    data: artists = [],
    isLoading,
    error,
  } = useGetartistQuery({
    page: pageIndex,
    limit: 10,
  });

  const artist = artists.find((a) => a.ArtistMasterid?.toString() === artistId);

  useEffect(() => {
    if (!artist && artists.length > 0) {
      setPageIndex((prev) => prev + 1);
    }
  }, [artist, artists]);

  const renderSkeleton = () => (
    <Box sx={{ py: 6 }}>
      <Skeleton variant="rectangular" height={300} />
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mt: 3 }}>
          <Grid item size={{ xs: 12, md: 4 }}>
            <Skeleton variant="rectangular" height={300} />
          </Grid>
          <Grid item size={{ xs: 12, md: 8 }}>
            <Skeleton variant="text" width="60%" height={40} />
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="text" width="50%" />
            <Skeleton variant="rectangular" height={140} sx={{ mt: 3 }} />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );

  if (isLoading || !artist) return renderSkeleton();
  if (error)
    return <Typography color="error">Error loading artist data.</Typography>;

  return (
    <Box sx={{ pt: 2 }}>
      {/* Hero Section with Blurred Background */}
      <Box
        sx={{
          position: "relative",
          height: "360px",
          overflow: "hidden",
          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${artist.ArtistImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(10px) brightness(0.6)",
            transform: "scale(1.1)", // prevent edge cropping after blur
            zIndex: 1,
          },
        }}
      >
        {/* Optional Fallback Gradient Overlay */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8))",
            zIndex: 2,
          }}
        />

        {/* Artist Name centered (optional) */}
        <Box
          sx={{
            position: "relative",
            zIndex: 3,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            textAlign: "center",
            px: 2,
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            {artist.ArtistName}
          </Typography>
          <Typography variant="subtitle1" mt={1}>
            {artist.ArtistOccupation}
          </Typography>
        </Box>
      </Box>

      {/* Floating Avatar and Name */}
      <Container maxWidth="lg" sx={{ position: "relative", mt: -12 }}>
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            p: 3,
            borderRadius: 3,
            bgcolor: "#fff",
            position: "relative",
            zIndex: 2,
          }}
        >
          <Avatar
            src={artist.ArtistImage}
            alt={artist.ArtistName}
            variant="rounded"
            sx={{
              width: { xs: 120, md: 180 },
              height: { xs: 160, md: 240 },
              mr: { md: 4 },
              mb: { xs: 2, md: 0 },
              borderRadius: 2,
              objectFit: "cover",
              boxShadow: 3,
            }}
          />
          <Box>
            <Typography variant="h4" fontWeight="bold">
              {artist.ArtistName}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {artist.ArtistOccupation}
            </Typography>

            <Box mt={2}>
              <Typography>
                <strong>Gender:</strong> {artist.Gender || "-"}
              </Typography>
              <Typography>
                <strong>DOB:</strong> {artist.DOB || "-"}
              </Typography>
              <Typography>
                <strong>Nationality:</strong> {artist.Nationality || "-"}
              </Typography>
              <Typography>
                <strong>Religion:</strong> {artist.Religion || "-"}
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>

      {/* Biography Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          About the Artist
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ whiteSpace: "pre-line", textAlign: "justify" }}
        >
          {artist.ArtistAbout || "No biography available."}
        </Typography>
      </Container>
    </Box>
  );
};

export default ArtistDetailsPage;
