import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import logoSrc from "../../images/Logo/logoicon.png";
// import loadervid from "../../images/Loader/FT_Ani_light.mp4";

const Loader = ({ children }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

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
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#fff",
          zIndex: 9999,
        }}
      >
        {/* Animated Logo Image */}
        <Box
          component={motion.img}
          src={logoSrc}
          alt="Logo"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.1,
            duration: 0.8,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          sx={{
            maxWidth: { xs: "100px", md: "150px" }, // ✅ Responsive image
            height: "auto",
          }}
        />

        {/* Loading Text */}
        <Box
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.1,
            duration: 0.8,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          sx={{
            mt: 2,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: "500",
              color: "#333",
              textAlign: "center",
              fontSize: { xs: "14px", md: "18px" }, // ✅ Responsive text size
            }}
          >
            Loading your FastTicket journey…
          </Typography>
        </Box>
      </Box>
    );
  }

  return children;
};

export default Loader;

// <Box
//   sx={{
//     position: "fixed",
//     top: 0,
//     left: 0,
//     width: "100vw",
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "rgba(0, 0, 0, 0.9)",
//     zIndex: 9999,
//     overflow: "hidden",
//   }}
// >
//   <div className={styles.wrap}>
//     <div className={`${styles.loader} ${styles.active}`}>
//       <span className={styles.deal}></span>
//       <span className={styles.deal}></span>
//       <span className={styles.deal}></span>
//       <div className={styles.open}></div>
//     </div>
//     <h2
//       className={styles.state}
//       data-before="loading..."
//       data-after="complete!"
//     ></h2>
//   </div>
// </Box>
