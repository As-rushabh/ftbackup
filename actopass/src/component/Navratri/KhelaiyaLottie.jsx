import React from "react";
import Lottie from "lottie-react";
import Box from "@mui/material/Box";

const KhelaiyaLottie = ({
  animationData,
  width = { xs: 150, sm: 200, md: 250 }, // responsive default widths
  height = { xs: 150, sm: 200, md: 250 }, // responsive default heights
  position = "absolute",
  top,
  left,
  right,
  bottom,
  zIndex = 10,
  loop = true,
  autoplay = true,
}) => {
  return (
    <Box
      sx={{
        position,
        top,
        left,
        right,
        bottom,
        width,
        height,
        zIndex,
      }}
    >
      <Lottie
        animationData={animationData}
        loop={loop}
        autoplay={autoplay}
        style={{ width: "100%", height: "100%" }}
      />
    </Box>
  );
};

export default KhelaiyaLottie;
