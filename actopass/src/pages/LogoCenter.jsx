import React from "react";
import { Box, Typography, Container, Grid, useTheme, useMediaQuery } from "@mui/material";

import { images } from "../component/image";
export default function LogoCenter() {
    const theme = useTheme();
    const isXs = useMediaQuery(theme.breakpoints.down("xs"));
  return (
    <>
      {/* Welcome!! */}
      <Container maxWidth="lg" sx={{ maxWidth: "100%", mb: { xs: 3, md: 6 } }}>
        <Box sx={{ py: 1 }}>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: "100%" }}>
            <Typography
              variant={isXs ? "h6" : "h5"}
              fontWeight="bold"
              gutterBottom
            >
              Welcome!!
            </Typography>
            <Typography variant="body1" gutterBottom>
              To our valued Partners, Clients and Team members, This guide is
              for anyone who wants to use FastTicket's brand assets in their
              marketing or advertising materials.
            </Typography>
            <Typography variant="body1" gutterBottom>
              The guidelines contained in this manual outline the general rules
              for proper and consistent application of FastTicket's brand
              assets, and showcasing FastTicket content.
            </Typography>
            <Typography variant="body1">
              Consistent use of these assets helps the general public to easily
              recognize references to FastTicket and protect the brand's
              trademarks. It is important that your marketing materials use
              FastTicket standards, and use the brand's approved assets
              correctly. This guide will help you meet those standards.
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* App Store Block -- 2 images */}
      <Box
        sx={{
          backgroundColor: "#f6f6f6",
          py: { xs: 3, md: 6 },
          mb: { xs: 3, md: 6 },
        }}
      >
        <Container>
          <Grid
            container
            justifyContent="space-between"
            spacing={{ xs: 0, sm: 2, md: 10 }}
          >
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: { xs: 0, md: 3 },
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter}
                  alt="Google Play"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter1}
                  alt="App Store"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ----------------------------------------------------------------------------------------- */}

      {/* FastTicket Main Logo usage guide */}
      <Container maxWidth="lg" sx={{ maxWidth: "100%", mb: { xs: 3, md: 6 } }}>
        <Box sx={{ py: 1 }}>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: "100%" }}>
            <Typography
              variant={isXs ? "h6" : "h5"}
              fontWeight="bold"
              gutterBottom
            >
              FastTicket Main Logo usage guide
            </Typography>
            <Typography variant="body1">Clear Space</Typography>
            <Typography variant="body1" gutterBottom>
              To preserve the integrity of the FastTicket Logo, always maintain
              a minimum clear space around the logo. This clear space insulates
              our Logo from distracting visual elements, such as other logos,
              copy, illustrations or photography.
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* App Store Block -- 3 images */}
      <Box sx={{ mb: { xs: 3, md: 6 } }}>
        <Container>
          <Grid
            container
            justifyContent="space-evenly"
            spacing={{ xs: 0, sm: 2, md: 10 }}
          >
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter2}
                  alt="Google Play"
                  width={"100%"}
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter3}
                  alt="App Store"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter4}
                  alt="App Store"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ================================================================================================== */}

      {/* Maintaining Shape and Proportions */}
      <Container maxWidth="lg" sx={{ maxWidth: "100%", mb: { xs: 0, md: 6 } }}>
        <Box sx={{ py: 1 }}>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: "100%", mb: { xs: 3, md: 6 } }}>
            <Typography
              variant={isXs ? "h6" : "h5"}
              fontWeight="bold"
              gutterBottom
            >
              Maintaining Shape and Proportions
            </Typography>
            <Typography variant="body1" gutterBottom>
              To ensure accurate and consistent use, never alter, rotate,
              embellish or attempt to recreate the FastTicket Logo. The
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
      <Container maxWidth="lg" sx={{ maxWidth: "100%", mb: { xs: 0, md: 6 } }}>
        <Box sx={{ py: 1 }}>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: "100%" }}>
            <Typography
              variant={isXs ? "h6" : "h5"}
              fontWeight="bold"
              gutterBottom
            >
              Size
            </Typography>
            <Typography variant="body1" gutterBottom>
              Consistency is the key. Always make sure that FastTicket Logo is
              reproduced in a legible size and that they do not appear
              subordinate to any other partner logo included on the creative
              executions. Similarly, do not present the FastTicket Logo in a way
              that makes it the most distinctive or prominent feature of what
              you’re creating.
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* App Store Block -- 2 images */}
      <Box sx={{ py: { xs: 3, md: 6 }, mb: { xs: 0, md: 6 } }}>
        <Container>
          <Grid
            container
            justifyContent="space-evenly"
            spacing={{ xs: 0, sm: 2, md: 10 }}
          >
            <Grid size={{ xs: 12, sm: 6, md: 8 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter5}
                  alt="Google Play"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter6}
                  alt="App Store"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ----------------------------------------------------------------------------------------------------------------- */}

      {/* Colour & App store block -- 3 images */}
      <Box
        sx={{
          backgroundColor: "#f6f6f6",
          pt: { xs: 3, md: 6 },
          pb: { xs: 3, md: 6 },
          mb: { xs: 3, md: 6 },
        }}
      >
        <Container>
          {/* Welcome Section */}
          <Box sx={{ mb: { xs: 3, md: 6 } }}>
            <Typography
              variant={isXs ? "h6" : "h5"}
              fontWeight="bold"
              gutterBottom
            >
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
          <Grid
            container
            justifyContent="space-evenly"
            spacing={{ xs: 0, sm: 2, md: 10 }}
          >
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter7}
                  alt="Google Play"
                  width={"100%"}
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter8}
                  alt="App Store"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter9}
                  alt="App Store"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Backgrounds & App Store Block -- 4 images */}
      <Box sx={{ mb: { xs: 3, md: 6 } }}>
        <Container>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: 1200, mb: { xs: 3, md: 6 } }}>
            <Typography
              variant={isXs ? "h6" : "h5"}
              fontWeight="bold"
              gutterBottom
            >
              Backgrounds
            </Typography>
            <Typography variant="body1" gutterBottom>
              You are allowed to change the colour of the logo so that it's
              visible on the background, but refrain from changing the colour of
              it's separate parts. eg word tickets.
            </Typography>
          </Box>
          <Grid
            container
            justifyContent="space-evenly"
            spacing={{ xs: 0, sm: 2, md: 10 }}
          >
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter10}
                  alt="Google Play"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter11}
                  alt="App Store"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 3, md: 3 },
                }}
              >
                <img
                  src={images.logocenter12}
                  alt="App Store"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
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
                  src={images.logocenter13}
                  alt="App Store"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ================================================================================================================================== */}

      {/* FastTicket Main logo: Wrong Placement on banners and flyers */}
      <Container maxWidth="lg" sx={{ mb: { xs: 0, md: 6 } }}>
        <Box>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: 1200, mb: { xs: 3, md: 6 } }}>
            <Typography
              variant={isXs ? "h6" : "h5"}
              fontWeight="bold"
              gutterBottom
            >
              FastTicket Main logo: Wrong Placement on banners and flyers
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
      <Box sx={{ mb: { xs: 3, md: 6 } }}>
        <Container>
          <Grid container justifyContent="space-evenly">
            <Grid size={{ xs: 12, md: 12 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  py: { xs: 2, md: 3 },
                }}
              >
                <img
                  src={images.logocenter14}
                  alt="Google Play"
                  width={"100%"}
                  loading="lazy"
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
