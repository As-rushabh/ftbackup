import React from "react";
import {
  Box,
  Typography,
  Avatar,
  Container,
  Paper,
  Divider,
  Skeleton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { useGetSponsorDetailsQuery } from "../../Redux/Apislice/Sponser";

export default function SponsorDetails() {
  const { sponsorId } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const { data, isLoading, isError } = useGetSponsorDetailsQuery(sponsorId);


  
  const renderSkeleton = () => (
    <Box sx={{ py: 6 }}>
      <Skeleton variant="rectangular" height={300} />
      <Container maxWidth="lg">
        <Skeleton variant="rectangular" height={200} sx={{ mt: -10, mb: 3 }} />
        <Skeleton variant="text" width="40%" height={40} />
        <Skeleton variant="text" width="80%" />
        <Skeleton variant="text" width="50%" />
      </Container>
    </Box>
  );

  if (isLoading) return renderSkeleton();
  if (isError || !data)
    return (
      <Typography color="error" align="center" py={6}>
        Sponsor details not found.
      </Typography>
    );

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          height: "300px",
          overflow: "hidden",
          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${data.SponsorLogo})`,
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            filter: "blur(12px) brightness(0.6)",
            transform: "scale(1.1)",
            zIndex: 1,
          },
        }}
      >
        {/* Overlay */}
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

        {/* Title in hero */}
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
            {data.SponsorName}
          </Typography>
          {data.SponsorTitle && (
            <Typography variant={isMobile ? "subtitle2" : "subtitle1"} mt={1}>
              {data.SponsorTitle}
            </Typography>
          )}
        </Box>
      </Box>

      {/* Floating Card */}
      <Container maxWidth="lg" sx={{ position: "relative", mt: -10 }}>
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
            src={data.SponsorLogo}
            alt={data.SponsorName}
            variant="rounded"
            sx={{
              width: { xs: 140, md: 200 },
              height: { xs: 140, md: 200 },
              mr: { md: 4 },
              mb: { xs: 2, md: 0 },
              borderRadius: 2,
              objectFit: "contain",
              boxShadow: 3,
              background: "#fff",
              p: 1,
            }}
          />
          <Box>
            <Typography
              variant={isMobile ? "h5" : "h4"}
              fontWeight="bold"
              sx={{ textAlign: { xs: "center", md: "left" } }}
            >
              {data.SponsorName}
            </Typography>
            {data.SponsorTitle && (
              <Typography
                variant={isMobile ? "subtitle2" : "subtitle1"}
                color="text.secondary"
                sx={{ textAlign: { xs: "center", md: "left" } }}
              >
                {data.SponsorTitle}
              </Typography>
            )}
          </Box>
        </Paper>
      </Container>

      {/* About Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          About the Sponsor
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ textAlign: "justify" }}
          component="div"
          dangerouslySetInnerHTML={{
            __html:
              data.SponsorShortDescription ||
              "<p>No description available.</p>",
          }}
        />
      </Container>
    </Box>
  );
}
