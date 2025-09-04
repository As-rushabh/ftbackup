import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import desktopGif from "../../images/Navratriimages/light-1.gif";
import mobileGif from "../../images/Navratriimages/light-1.gif";

const GifSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        width: "100%",
        overflow: "hidden",
      
        justifyContent: "center",
        alignItems: "center",
        display: { xs: "flex", md: "none" },
      
        py: { xs: 2, md: 4 },
      }}
    >
      <Box
        component="img"
        src={isMobile ? mobileGif : desktopGif}
        alt="Animated Section"
        sx={{
          width: "100%",
          height: "auto",
       
        }}
      />
    </Box>
  );
};

export default GifSection;
