// src/components/FullWidthLottie.jsx
import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import Lottie from "lottie-react";
import desktopAnimation from "../../images/NavratriLottie/light_new.json"; // Desktop animation
import mobileAnimation from "../../images/NavratriLottie/light_mobile.json"; // Mobile animation

const FullWidthLottie = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>
      <Lottie
        animationData={isMobile ? mobileAnimation : desktopAnimation}
        loop
        autoplay
        style={{ width: "100%", height: "auto" }}
      />
    </Box>
  );
};

export default FullWidthLottie;
