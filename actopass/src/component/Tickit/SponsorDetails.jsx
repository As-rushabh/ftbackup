import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Chip,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  Stack,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { useGetSponsorDetailsQuery } from "../../Redux/Apislice/Sponser";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

export default function SponsorDetails() {
  const { sponsorId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useGetSponsorDetailsQuery(sponsorId);
  console.log("Sponsor Details Data:", data);
  if (isLoading) {
    return (
      <Box textAlign="center" py={6}>
        <CircularProgress color="primary" />
        <Typography mt={2} color="primary.dark">
          Loading Sponsor Details...
        </Typography>
      </Box>
    );
  }

  if (isError || !data) {
    return (
      <Typography textAlign="center" py={6} color="text.secondary">
        Sponsor details not found.
      </Typography>
    );
  }

  return (
    <Box p={{ xs: 2, md: 4 }}>
      {/* Back Button */}
      <Button
        variant="outlined"
        color="primary"
        onClick={() => navigate(-1)}
        sx={{ mb: 3, borderRadius: "12px" }}
      >
        Back
      </Button>

      {/* Main Content */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 4,
        }}
      >
        {/* Sponsor Logo */}
        <Box
          sx={{
            flex: "0 0 300px",
            backgroundColor: "secondary.main",
            borderRadius: "16px",
            p: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
          }}
        >
          <img
            src={data.SponsorLogo}
            alt={data.SponsorName}
            style={{
              maxWidth: "100%",
              maxHeight: "200px",
              objectFit: "contain",
            }}
          />
        </Box>

        {/* Sponsor Info */}
        <Box flex={1}>
          <Typography
            variant="h4"
            fontWeight="bold"
            color="primary.main"
            mb={1}
          >
            {data.SponsorName}
          </Typography>
          <Typography variant="h6" color="text.secondary" mb={2}>
            {data.SponsorTitle}
          </Typography>
          <Typography
            variant="body1"
            color="text.primary"
            sx={{ whiteSpace: "pre-line" }}
            mb={3}
          >
            {data.SponsorShortDescription ||
              "No description available for this sponsor."}
          </Typography>

          {/* Social Links */}
          {data.SubSection_link?.length > 0 && (
            <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
              {data.SubSection_link.map((link) => (
                <Chip
                  key={link.EventMaster_Sponsor_SocialLinkid}
                  label={link.SocialType}
                  icon={
                    <img
                      src={link.SocialLink_Icon}
                      alt={link.SocialType}
                      style={{
                        width: 20,
                        height: 20,
                        objectFit: "contain",
                      }}
                    />
                  }
                  onClick={() => window.open(link.SocialLink_Name, "_blank")}
                  sx={{
                    backgroundColor: "primary.light",
                    color: "primary.main",
                    "&:hover": {
                      backgroundColor: "primary.main",
                      color: "primary.contrastText",
                    },
                  }}
                />
              ))}
            </Stack>
          )}
        </Box>
      </Box>

      {/* Banner Section */}
      {data.SubBannerDetails?.length > 0 && (
        <Box mt={5}>
          <Typography
            variant="h5"
            fontWeight="bold"
            mb={2}
            color="primary.main"
            textAlign="center"
          >
            Sponsor Banners
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                md: "1fr 1fr 1fr",
              },
              gap: 3,
            }}
          >
            {data.SubBannerDetails.map((banner) => (
              <Card
                key={banner.EventMaster_Sponsor_Bannerid}
                sx={{
                  borderRadius: "16px",
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
                  overflow: "hidden",
                  "&:hover img": {
                    transform: "scale(1.05)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={banner.Banner}
                  alt="Sponsor Banner"
                  sx={{
                    height: 200,
                    objectFit: "cover",
                    transition: "transform 0.3s ease",
                  }}
                />
              </Card>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}
