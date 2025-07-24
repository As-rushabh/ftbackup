import React from "react";
import { Box, Container, useTheme, useMediaQuery } from "@mui/material";
import { images } from "../image"; // Assuming this contains bannerMobile & bannerDesktop

const Navratrithinbanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const bannerImage = isMobile ? images.navratridecormob : images.navratridecordesk;

  return (
    <Box sx={{ width: "100%", overflow: "hidden", pt: 5, pb: 5 }}>
      <Container
        disableGutters
        maxWidth={false}
        sx={{
          width: "100%",
        }}
      >
        <Box
          component="img"
          src={bannerImage}
          alt="Banner"
          sx={{
            width: "100%",
            height: "auto",
            display: "block",
            objectFit: "cover",
          }}
        />
      </Container>
    </Box>
  );
};

export default Navratrithinbanner;
