import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Avatar,
  Container,
  Grid,
  Divider,
  Button,
} from "@mui/material";
import { useGetartistQuery } from "../../Redux/Apislice/Artist";

const ArtistDetailsPage = () => {
  const { id } = useParams();
  const artistId = id.split("-")[0];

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

  if (isLoading) return <Typography>Loading...</Typography>;

  if (!artist) return <Typography>Artist not found.</Typography>;

  if (error) return <Typography>Error loading artist data.</Typography>;

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #7659df, #ad9d9d)",
          color: "white",
          py: 6,
          textAlign: "center",
        }}
      >
        <Typography variant="h3" fontWeight="bold">
          Meet the Artist {artist.ArtistName}
        </Typography>
        <Typography variant="subtitle1" mt={1}>
          {artist.ArtistOccupation}
        </Typography>
      </Box>

      {/* Details Card */}
      <Box sx={{ bgcolor: "#f9f9f9", py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            {/* Artist Image */}
            <Grid item xs={12} md={4}>
              <Avatar
                src={artist.ArtistImage || "/path/to/default/image.jpg"}
                alt={artist.ArtistName}
                variant="rounded"
                sx={{
                  width: "100%",
                  height: "300px",
                  aspectRatio: "3/4",
                  objectFit: "cover",
                  borderRadius: 2,
                  boxShadow: 2,
                }}
              />
            </Grid>

            {/* Artist Info */}
            <Grid item xs={12} md={8}>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Artist Details
              </Typography>

              <Box mt={2}>
                <Typography sx={{ mb: 1 }}>
                  <strong>Date of Birth :</strong> {artist.DOB || "-"}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Gender :</strong> {artist.Gender || "-"}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Nationality :</strong> {artist.Nationality || "-"}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Occupation :</strong> {artist.ArtistOccupation || "-"}
                </Typography>
                <Typography>
                  <strong>Religion :</strong> {artist.Religion || "-"}
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ my: 5 }} />

          {/* Biography Section */}
          <Box>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              About
            </Typography>
            <Typography
              fontSize="1rem"
              color="text.secondary"
              sx={{ whiteSpace: "pre-line", textAlign: "justify" }}
            >
              {artist.ArtistAbout}
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Button to load next page */}
      {/* <Box mt={2} textAlign="center">
        <Button
          variant="contained"
          color="primary"
          onClick={() => setPageIndex(pageIndex + 1)}
          disabled={isLoading}
        >
          Load More Artists
        </Button>
      </Box> */}
    </Box>
  );
};

export default ArtistDetailsPage;
