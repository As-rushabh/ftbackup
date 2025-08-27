import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Lottie from "lottie-react";
import {
  Box,
  Typography,
  Avatar,
  Container,
  Grid,
  Divider,
  Skeleton,
  Paper,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useGetartistQuery } from "../../Redux/Apislice/Artist";
import { useLocation } from "react-router-dom";
const ArtistDetailsPage = () => {
  const { id, slug } = useParams();
  const artistId = id;
  const location = useLocation();
  const artistFromState = location.state;
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [pageIndex, setPageIndex] = useState(1);
  const [lottieData, setLottieData] = useState(null);
  const { data, isLoading, error } = useGetartistQuery({
    page: pageIndex,
    limit: 10,
  });
  const handleImageLoad = () => {
    setIsImageLoading(false);
  };
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isJsonFile = (fileUrl = "") => {
    return fileUrl?.toLowerCase().endsWith(".json");
  };

  const artistList = data?.Artists || [];
  // const artist = artistList.find(
  //   (a) => a.ArtistMasterid?.toString() === artistId
  // );
  const artist =
    artistFromState ||
    artistList.find((a) => a.ArtistMasterid?.toString() === artistId);

  useEffect(() => {
    if (!artist && artistList.length > 0 && data?.hasMore) {
      setPageIndex((prev) => prev + 1);
    }
  }, [artist, artistList, data]);

  useEffect(() => {
    const loadLottie = async () => {
      if (isJsonFile(artist?.ArtistImage)) {
        try {
          const apiUrl = `/gateway/artist-json?filePath=${encodeURIComponent(
            artist.ArtistImage
          )}`;
          const res = await fetch(apiUrl);
          if (!res.ok) throw new Error("Failed to fetch JSON");
          const json = await res.json();

          setLottieData(json);
          setIsImageLoading(false);
        } catch (err) {
          console.error("Error loading Lottie:", err);
          setIsImageLoading(false);
        }
      } else {
        setIsImageLoading(false);
      }
    };

    if (artist?.ArtistImage) {
      loadLottie();
    }
  }, [artist?.ArtistImage]);

  const renderSkeleton = () => (
    <Box sx={{ pb: 4 }}>
      <Skeleton variant="rectangular" height={300} />
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mt: 3 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Skeleton variant="rectangular" height={300} />
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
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
    <Box sx={{ pt: 0 }}>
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
            backgroundImage: !isJsonFile(artist.ArtistImage)
              ? `url(${artist.ArtistImage})`
              : "none", // JSON hoy to bg remove
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(10px) brightness(0.6)",
            transform: "scale(1.1)",
            zIndex: 1,
          },
        }}
      >
        {isJsonFile(artist.ArtistImage) && lottieData ? (
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              overflow: "hidden",
              zIndex: 1,
              background: "linear-gradient(135deg, #1a237e, #0d47a1, #01579b)",
            }}
          >
            {/* Gradient Overlay Pattern */}
            <Box
              sx={{
                position: "absolute",
                width: "200%",
                height: "200%",
                background:
                  "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.05), transparent 40%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.05), transparent 40%)",
                animation: "moveBg 20s linear infinite",
              }}
            />

            {/* Lottie JSON animation as overlay */}
            <Lottie
              animationData={lottieData}
              loop
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 2,
                mixBlendMode: "screen", // makes lottie blend with background
                opacity: 0.85,
              }}
            />
          </Box>
        ) : (
          <Box
            sx={{
              backgroundImage: `url(${artist.ArtistImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(10px) brightness(0.6)",
              transform: "scale(1.1)",
              position: "absolute",
              width: "100%",
              height: "100%",
              zIndex: 1,
            }}
          />
        )}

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
          <Typography variant={isMobile ? "h5" : "h4"} fontWeight="bold">
            {artist.ArtistName}
          </Typography>
          <Typography variant={isMobile ? "subtitle2" : "subtitle1"} mt={1}>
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
          {isJsonFile(artist.ArtistImage) ? (
            isImageLoading ? (
              <Skeleton
                variant="rectangular"
                width={240}
                height={240}
                animation="wave"
              />
            ) : (
              <Box
                sx={{
                  width: { xs: 160, md: 240 },
                  height: { xs: 160, md: 240 },
                  mr: { md: 4 },
                  mb: { xs: 2, md: 0 },
                }}
              >
                <Lottie animationData={lottieData} loop />
              </Box>
            )
          ) : (
            <>
              {isImageLoading && (
                <Skeleton
                  variant="rectangular"
                  width={240}
                  height={240}
                  animation="wave"
                />
              )}
              <Avatar
                src={artist.ArtistImage}
                alt={artist.ArtistName}
                onLoad={handleImageLoad}
                variant="rounded"
                sx={{
                  width: { xs: 160, md: 240 },
                  height: { xs: 160, md: 240 },
                  mr: { md: 4 },
                  mb: { xs: 2, md: 0 },
                  borderRadius: 2,
                  objectFit: "cover",
                  boxShadow: 3,
                  display: isImageLoading ? "none" : "block",
                }}
              />
            </>
          )}

          <Box>
            <Typography
              variant={isMobile ? "h5" : "h4"}
              fontWeight="bold"
              sx={{ textAlign: { xs: "center", sm: "center", md: "left" } }}
            >
              {artist.ArtistName}
            </Typography>
            <Typography
              variant={isMobile ? "subtitle2" : "subtitle1"}
              color="text.secondary"
              sx={{ textAlign: { xs: "center", sm: "center", md: "left" } }}
            >
              {artist.ArtistOccupation}
            </Typography>

            <Box mt={2}>
              {artist.Gender && (
                <Typography
                  sx={{ textAlign: { xs: "center", sm: "center", md: "left" } }}
                >
                  <strong>Gender:</strong> {artist.Gender}
                </Typography>
              )}
              {artist.DateOfBirth && (
                <Typography
                  sx={{ textAlign: { xs: "center", sm: "center", md: "left" } }}
                >
                  <strong>DOB:</strong> {artist.DateOfBirth}
                </Typography>
              )}
              {artist.Nationality && (
                <Typography
                  sx={{ textAlign: { xs: "center", sm: "center", md: "left" } }}
                >
                  <strong>Nationality:</strong> {artist.Nationality}
                </Typography>
              )}
              {artist.Religion && (
                <Typography
                  sx={{ textAlign: { xs: "center", sm: "center", md: "left" } }}
                >
                  <strong>Religion:</strong> {artist.Religion}
                </Typography>
              )}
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
          sx={{ textAlign: "justify" }}
          component="div"
          dangerouslySetInnerHTML={{
            __html: artist.ArtistAbout || "<p>No biography available.</p>",
          }}
        />
      </Container>
    </Box>
  );
};

export default ArtistDetailsPage;
