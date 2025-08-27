import React, { useState } from "react";
import { Box, useMediaQuery } from "@mui/material";
import desktopLoader from "../../images/Loader/FT_Ani_web.mp4"; // Desktop video
import mobileLoader from "../../images/Loader/FT_Ani_light.mp4"; // Mobile video

const Loader = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const isMobile = useMediaQuery("(max-width:768px)"); // Detect mobile or desktop

  // Hide loader ONLY when the video finishes
  const handleVideoEnd = () => {
    setLoading(false);
  };

  if (loading) {
    return (
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#000", // Match video background
          zIndex: 9999,
        }}
      >
        <video
          src={isMobile ? mobileLoader : desktopLoader}
          autoPlay
          muted
          playsInline
          onEnded={handleVideoEnd} // Loader hides ONLY after video finishes
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>
    );
  }

  return children;
};

export default Loader;
