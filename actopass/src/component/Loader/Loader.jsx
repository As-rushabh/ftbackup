import React, { useState, useEffect } from "react";
import { Box, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import desktopLoader from "../../images/Loader/FT_Ani_web.mp4";
import mobileLoader from "../../images/Loader/FT_Ani_light.mp4";

const Loader = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [alreadyPlayed, setAlreadyPlayed] = useState(false);
  const isMobile = useMediaQuery("(max-width:768px)");


  useEffect(() => {
    const hasPlayed = localStorage.getItem("loaderPlayed");
    if (hasPlayed) {
      setAlreadyPlayed(true);
      setLoading(false);
    }
  }, []);


  const handleVideoEnd = () => {

    localStorage.setItem("loaderPlayed", "true");

    setLoading(false);
  };

  // ✅ Show loader only on first visit
  if (!alreadyPlayed && loading) {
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
          backgroundColor: "#000",
          zIndex: 9999,
          overflow: "hidden",
        }}
      >
        <motion.video
          key={isMobile ? "mobile" : "desktop"}
          src={isMobile ? mobileLoader : desktopLoader}
          autoPlay
          muted
          playsInline
          onEnded={handleVideoEnd}
          style={{
            width: "100vw",
            height: "100vh",
            objectFit: "cover",
          }}
        />
      </Box>
    );
  }

  return children;
};

export default Loader;
