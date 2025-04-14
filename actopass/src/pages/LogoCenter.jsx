import React from "react";
import { Box, Typography, Container } from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import { images } from "../component/image";
export default function LogoCenter() {
  return (
    <>
      <Container maxWidth="lg">
        <Box sx={{ py: 1 }}>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: 800, mb: 6 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Welcome!!
            </Typography>
            <Typography variant="body1" gutterBottom>
              To our valued Partners, Clients and Team members, This guide is
              for anyone who wants to use Actopass's brand assets in their
              marketing or advertising materials.
            </Typography>
            <Typography variant="body1" gutterBottom>
              The guidelines contained in this manual outline the general rules
              for proper and consistent application of Actopass's brand assets,
              and showcasing Actopass content.
            </Typography>
            <Typography variant="body1">
              Consistent use of these assets helps the general public to easily
              recognize references to Actopass and protect the brand's
              trademarks. It is important that your marketing materials use
              Actopass standards, and use the brand's approved assets correctly.
              This guide will help you meet those standards.
            </Typography>
          </Box>
        </Box>
      </Container>
      {/* App Store Block */}
      <Box sx={{ backgroundColor: "#f6f6f6", py: 6 }}>
        <Container>
          <Grid container justifyContent="space-evenly">
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  p: 3,
                }}
              >
                <img src={images.logocenter} alt="Google Play" />
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  p: 3,
                }}
              >
                <img src={images.logocenter1} alt="App Store" />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
