import { Box, Typography, Skeleton, Grid, useTheme, useMediaQuery } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useGetSponsorListQuery } from "../../Redux/Apislice/Sponser";
import { generateSlug } from "../../utils/generateSlug";

export default function SponsorGrid({ eventId }) {
  const navigate = useNavigate();
  const { data, isLoading, isError } = useGetSponsorListQuery(
    { eventId },
    { skip: !eventId }
  );

  const sponsors = data?.Sponsors || [];

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Skeleton Loader
  if (isLoading) {
    return (
      <Box mt={4} px={2}>
        <Grid container spacing={2}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Grid size={{ xs: 6, sm: 4, md: 3 }} key={i}>
              <Box
                sx={{
                  borderRadius: "20px",
                  p: 3,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  backdropFilter: "blur(6px)",
                  boxShadow: "0 6px 18px rgba(148,47,250,0.15)",
                  background: "rgba(255,255,255,0.6)",
                }}
              >
                <Skeleton
                  variant="circular"
                  width={140}
                  height={140}
                  sx={{ borderRadius: "50%" }}
                />
                <Skeleton variant="text" width="70%" sx={{ mt: 2 }} />
                <Skeleton variant="text" width="50%" />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  if (isError || sponsors.length === 0) {
    return (
      <Box>
        <Typography textAlign="center" py={4} color="text.secondary">
          No sponsors found for this event.
        </Typography>
      </Box>
    );
  }



  return (
    <Box mt={6} mb={4} px={2}>
      <Grid container spacing={3}>
        {sponsors.map((sponsor) => (
          <Grid
            size={{ xs: 6, sm: 4, md: 3 }}
            key={sponsor.EventMaster_Sponsorid}
          >
            <Box
              onClick={() =>
                navigate(
                  `/sponsor/${sponsor.EventMaster_Sponsorid}/${generateSlug(
                    sponsor.SponsorName
                  )}`
                )
              }
              sx={{
                borderRadius: "20px",
                background: "linear-gradient(135deg, #f9f9f9, #ffffff)",
                p: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                transition: "all 0.35s ease",
                boxShadow: "0px 6px 20px rgba(0,0,0,0.08)",
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                "&:hover": {
                  transform: "translateY(-8px) scale(1.03)",
                  boxShadow: "0px 12px 28px rgba(148,47,250,0.25)",
                },
                "&:hover .sponsor-name": {
                  color: "#942FFA",
                },
              }}
            >
              {/* Logo */}
              <Box
                sx={{
                  width: { xs: "100px", sm: "120px", md: "140px" },
                  height: { xs: "100px", sm: "120px", md: "140px" },
                  borderRadius: "50%",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background:
                    "linear-gradient(145deg, rgba(148,47,250,0.05), rgba(148,47,250,0.15))",
                }}
              >
                <img
                  src={sponsor.SponsorLogo}
                  alt={sponsor.SponsorName}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "50%",
                    transition: "transform 0.4s ease",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.transform = "scale(1.08)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
              </Box>

              {/* Name */}
              <Typography
                className="sponsor-name"
                variant="subtitle1"
                fontWeight="600"
                mt={2}
                textAlign="center"
                sx={{
                  color: "text.primary",
                  transition: "color 0.3s ease",
                  maxWidth: "100%", // ✅ limit width
                  display: "block", // ✅ needed for ellipsis
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {sponsor.SponsorName}
              </Typography>

              {/* Title */}
              <Typography
                variant="body2"
                color="text.secondary"
                textAlign="center"
                sx={{
                  fontStyle: "italic",
                  maxWidth: "100%", // ✅ limit width
                  display: "block", // ✅ needed for ellipsis
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {sponsor.SponsorTitle}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
