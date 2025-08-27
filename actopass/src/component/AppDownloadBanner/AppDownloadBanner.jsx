import React from "react";
import { Box, Typography, Grid, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { images } from "../image"; // your image imports
import { Link } from "react-router-dom";

const DownloadApp = () => {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.only("xs"));
  const isSm = useMediaQuery(theme.breakpoints.only("sm"));
  const isMd = useMediaQuery(theme.breakpoints.only("md"));
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        mt: { xs: 4, md: 8 },
        mb: { xs: 4, md: 8 },
        borderRadius: "25px !important",
        overflow: "hidden",
      }}
    >
      {/* App Image */}
      <Box
        component="img"
        src={isMobile ? images.mobapplication : images.deskapplication}
        alt="Download App"
        sx={{
          width: "100%",
          height: "auto",
          display: "block",
        }}
      />

      {/* Overlay Content */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          px: { xs: 2, sm: 4, md: 6 },
          py: { xs: 2, sm: 4, md: 6 },
          display: "flex",
          alignItems: isMobile ? "flex-start" : "center",
          justifyContent: isMobile ? "center" : "flex-start",
        }}
      >
        <Grid container spacing={2} justifyContent="center">
          <Grid size={{ xs: 12, md: 12 }}>
            <Box textAlign={isMobile ? "center" : "left"} color="#000">
              <Typography
                variant={
                  isXs || isSm ? "h6" : isMd ? "h5" : "h4" // fallback for lg/xl
                }
                fontWeight="bold"
                // gutterBottom
                // mb={{ xs: 1, sm: 1, md: 2 }}
              >
                Download the app
              </Typography>
              <Typography
                // variant="body1"
                variant={
                  isXs || isSm ? "body1" : isMd ? "body1" : "body1" // fallback for lg/xl
                }
                mb={{ xs: 1, sm: 1, md: 1 }}
              >
                Be the first to enjoy app-only benefits <br />
                and special offers
              </Typography>

              {/* Download Links with Images */}
              <Box
                display="flex"
                gap={1}
                justifyContent={isMobile ? "center" : "flex-start"}
                flexWrap="wrap"
              >
                <Link
                  href="https://play.google.com/store/apps/details?id=com.actopass&amp;pcampaignid=web_share"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Box
                    component="img"
                    src={images.playstoreimg}
                    alt="Google Play Store"
                    sx={{ height: { xs: 40, sm: 30, md: 35 } }}
                  />
                </Link>
                <Link
                  href="https://apps.apple.com/in/app/fast-tickets/id6504971466"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Box
                    component="img"
                    src={images.appstoreimg}
                    alt="Apple App Store"
                    sx={{ height: { xs: 40, sm: 30, md: 35 } }}
                  />
                </Link>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default DownloadApp;
