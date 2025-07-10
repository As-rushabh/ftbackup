import React from "react";
import { Box, Typography, Container, Grid } from "@mui/material";

import { images } from "../component/image";
export default function LogoCenter() {
  return (
    <>
      {/* Welcome!! */}
      <Container maxWidth="lg" sx={{ maxWidth: 800, mb: 6 }}>
        <Box sx={{ py: 1 }}>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: 800 }}>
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

      {/* App Store Block -- 2 images */}
      <Box sx={{ backgroundColor: "#f6f6f6", py: 6, mb: 6 }}>
        <Container>
          <Grid container justifyContent="space-between" spacing={10}>
            <Grid item size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img src={images.logocenter} alt="Google Play" width={"100%"} />
              </Box>
            </Grid>
            <Grid item size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img src={images.logocenter1} alt="App Store" width={"100%"} />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Actopass Main Logo usage guide */}
      <Container maxWidth="lg" sx={{ maxWidth: 1200, mb: 6 }}>
        <Box>
          {/* Welcome Section */}
          <Box>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Actopass Main Logo usage guide
            </Typography>
            <Typography variant="body1">Clear Space</Typography>
            <Typography variant="body1" gutterBottom>
              To preserve the integrity of the Actopass Logo, always maintain a
              minimum clear space around the logo. This clear space insulates
              our Logo from distracting visual elements, such as other logos,
              copy, illustrations or photography.
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* App Store Block -- 3 images */}
      <Box sx={{ mb: 6 }}>
        <Container>
          <Grid container justifyContent="space-evenly" spacing={10}>
            <Grid item size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img
                  src={images.logocenter2}
                  alt="Google Play"
                  width={"100%"}
                />
              </Box>
            </Grid>
            <Grid item size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img src={images.logocenter3} alt="App Store" width={"100%"} />
              </Box>
            </Grid>
            <Grid item size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img src={images.logocenter4} alt="App Store" width={"100%"} />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Maintaining Shape and Proportions */}
      <Container maxWidth="lg" sx={{ maxWidth: 1200, mb: 6 }}>
        <Box>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: 1200, mb: 6 }}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Maintaining Shape and Proportions
            </Typography>
            <Typography variant="body1" gutterBottom>
              To ensure accurate and consistent use, never alter, rotate,
              embellish or attempt to recreate the Actopass Logo. The
              proportions and shape of the Thumb Icon should never be altered
              for any reason. To resize, hold the “Shift” key in most software
              programs to maintain the proportions while scaling up or down.
              Always maintain the minimum clear space, even when proportionally
              scaling the logo
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* Size */}
      <Container maxWidth="lg" sx={{ maxWidth: 1200, mb: 6 }}>
        <Box>
          {/* Welcome Section */}
          <Box>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Size
            </Typography>
            <Typography variant="body1" gutterBottom>
              Consistency is the key. Always make sure that Actopass Logo is
              reproduced in a legible size and that they do not appear
              subordinate to any other partner logo included on the creative
              executions. Similarly, do not present the Actopass Logo in a way
              that makes it the most distinctive or prominent feature of what
              you’re creating.
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* App Store Block -- 2 images */}
      <Box sx={{ mb: 6 }}>
        <Container>
          <Grid container justifyContent="space-evenly" spacing={10}>
            <Grid item size={{ xs: 12, md: 8 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img
                  src={images.logocenter5}
                  alt="Google Play"
                  width={"100%"}
                />
              </Box>
            </Grid>
            <Grid item size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img src={images.logocenter6} alt="App Store" width={"100%"} />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Colour & App store block -- 3 images */}
      <Box sx={{ backgroundColor: "#f6f6f6", pt: 6, pb: 6, mb: 6 }}>
        <Container>
          {/* Welcome Section */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Colour
            </Typography>
            <Typography variant="body1" gutterBottom>
              It is permitted to change colour of the whole logo. But it is not
              permited to change colour of parts of the logo only. Eg the word
              tickets. You can use any colour as long as its creates a contrast
              on the background. Our advice is not use colours that are too
              bright and keep it subtle.
            </Typography>
          </Box>
          <Grid container justifyContent="space-evenly" spacing={10}>
            <Grid item size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img
                  src={images.logocenter7}
                  alt="Google Play"
                  width={"100%"}
                />
              </Box>
            </Grid>
            <Grid item size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img src={images.logocenter8} alt="App Store" width={"100%"} />
              </Box>
            </Grid>
            <Grid item size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img src={images.logocenter9} alt="App Store" width={"100%"} />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Backgrounds & App Store Block -- 4 images */}
      <Box sx={{ mb: 6 }}>
        <Container>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: 1200, mb: 6 }}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Backgrounds
            </Typography>
            <Typography variant="body1" gutterBottom>
              You are allowed to change the colour of the logo so that it's
              visible on the background, but refrain from changing the colour of
              it's separate parts. eg word tickets.
            </Typography>
          </Box>
          <Grid container justifyContent="space-evenly" spacing={10}>
            <Grid item size={{ xs: 12, md: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img
                  src={images.logocenter10}
                  alt="Google Play"
                  width={"100%"}
                />
              </Box>
            </Grid>
            <Grid item size={{ xs: 12, md: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img src={images.logocenter11} alt="App Store" width={"100%"} />
              </Box>
            </Grid>
            <Grid item size={{ xs: 12, md: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img src={images.logocenter12} alt="App Store" width={"100%"} />
              </Box>
            </Grid>
            <Grid item size={{ xs: 12, md: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img src={images.logocenter13} alt="App Store" width={"100%"} />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Actopass Main logo: Wrong Placement on banners and flyers */}
      <Container maxWidth="lg" sx={{ mb: 6 }}>
        <Box>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: 1200 }}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Actopass Main logo: Wrong
            </Typography>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Placement on banners and flyers
            </Typography>
            <Typography variant="body1" gutterBottom>
              avoid over crowding the space beside our logo and make sure it
              doesn’t touch the edge of your artwork, also make sure to not flip
              or invert the our logo in any direction that you wish to use it.
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* App Store Block - 1 image*/}
      <Box sx={{ mb: 6 }}>
        <Container>
          <Grid container justifyContent="space-evenly">
            <Grid item size={{ xs: 12, md: 12 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  pt: 3,
                  pb: 3,
                }}
              >
                <img
                  src={images.logocenter14}
                  alt="Google Play"
                  width={"100%"}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
