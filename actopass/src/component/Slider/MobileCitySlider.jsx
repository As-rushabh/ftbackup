// MobileImageSlider.jsx
import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const images = [
  "https://picsum.photos/id/1015/600/400",
  "https://picsum.photos/id/1016/600/400",
  "https://picsum.photos/id/1021/600/400",
  "https://picsum.photos/id/1025/600/400",
  "https://picsum.photos/id/1035/600/400",
];

export default function MobileImageSlider() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // sm = 600px

  if (!isMobile) return null; // only mobile

  return (
    <Box sx={{ width: "100%", maxWidth: 420, mx: "auto", mt: 0 }}>
      <Swiper
        rewind={true}
        // pagination={{ clickable: true }}
        modules={[Pagination, Autoplay]}
              watchSlidesProgress={true}
              loop={true}
        autoplay={{
          delay: 2500, 
          disableOnInteraction: false, 
        }}
        style={{ width: "100%", height: "100%" }}
        onProgress={(swiper) => {
          swiper.slides.forEach((slide) => {
            const img = slide.querySelector(".foreground-img");
            if (img) {
              const slideProgress = slide.progress; // -1 to 1
              const scale = 1 + Math.min(Math.abs(slideProgress) * 0.2, 0.2);
              img.style.transform = `scale(${scale})`;
            }
          });
        }}
        onSetTransition={(swiper, speed) => {
          swiper.slides.forEach((slide) => {
            const img = slide.querySelector(".foreground-img");
            if (img) {
              img.style.transition = `transform ${speed}ms ease`;
            }
          });
        }}
      >
        {images.map((src, i) => (
          <SwiperSlide key={i}>
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: "450px",
                // borderRadius: 2,
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: 4,
                    py: 4,
                
              }}
            >
              {/* Background blur */}
              <Box
                component="img"
                src={src}
                alt={`bg-${i}`}
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "blur(20px) brightness(0.7)",
                  transform: "scale(1.2)",
                  zIndex: 0,
                }}
              />

              {/* Foreground image */}
              <Box
                component="img"
                src={src}
                alt={`slide-${i}`}
                className="foreground-img"
                sx={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                //   borderRadius: 2,
                  transformOrigin: "center center",
                  transition: "transform 0.6s ease",
                  zIndex: 1,
                }}
              />
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
