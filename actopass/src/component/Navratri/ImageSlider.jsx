import React from "react";
import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import styles from "../../component/Navratri/ImageSlider.module.css";
import { images } from "../image";

const ImageSlider = ({
  direction = "rtl",
  speed = 80,
  title = "",
  subheading = "",
  images: imgArray = [],
}) => {
  const infiniteImages = [...imgArray, ...imgArray];
  const isLTR = direction === "ltr";
  const directionClass = isLTR ? styles.scrollRight : styles.scrollLeft;

  const animationStyle = {
    animationDuration: `${speed}s`,
  };

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box className={styles.sliderWrapper} sx={{ mb: 1 }}>
      {title && (
        <Typography
          variant={isMobile ? "h5" : "h4"}
          sx={{
            fontFamily: "baltster !important",
            pt: { xs: 2, md: 8 },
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
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = images.nofound; 
              }}
            />
          ))}
        </Box>

        {isLTR && <Box className={styles.fadeBottom} />}
      </Box>
    </Box>
  );
};

export default ImageSlider;
