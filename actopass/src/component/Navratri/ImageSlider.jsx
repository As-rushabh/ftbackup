// src/components/ImageSlider.jsx
import React from "react";
import { images } from "../../component/Navratri/navratriimg";
import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import styles from "../../component/Navratri/ImageSlider.module.css";

const ImageSlider = ({
  direction = "rtl",
  speed = 80,
  title = "",
  subheading = "",
}) => {
  const infiniteImages = [...images, ...images]; // Just duplicate once for smooth loop
  const isLTR = direction === "ltr";

  const directionClass = isLTR ? styles.scrollRight : styles.scrollLeft;

  const animationStyle = {
    animationDuration: `${speed}s`,
    };
      const theme = useTheme();
      const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box className={styles.sliderWrapper} sx={{ mb: 2 }}>
      {/* ✅ Conditionally show title & subheading */}
      {title && (
        <Typography
          variant={isMobile ? "h5" : "h4"}
          sx={{
            fontFamily: "baltster !important",
            pt: {
              xs: 2,
              md: 8,
            },
          }}
          className={styles.title}
        >
          {title}
        </Typography>
      )}
      {subheading && (
        <Typography variant="subtitle1" className={styles.subheading}>
          {subheading}
        </Typography>
      )}

      <Box className={styles.sliderContainer}>
        {/* ✅ Apply both sliderTrack and direction class */}
        <Box
          className={`${styles.sliderTrack} ${directionClass}`}
          style={animationStyle}
        >
          {infiniteImages.map((img, index) => (
            <Box
              key={index}
              component="img"
              src={img}
              alt={`img-${index}`}
              className={styles.sliderImage}
            />
          ))}
        </Box>

        {/* ✅ Fade only if LTR */}
        {isLTR && <Box className={styles.fadeBottom} />}
      </Box>
    </Box>
  );
};

export default ImageSlider;
