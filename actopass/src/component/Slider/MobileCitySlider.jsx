import React, { useEffect, useState } from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { useSelector } from "react-redux";
import { useGetAlldataQuery } from "../../Redux/Apislice/AllDataHomescreen";
import { useNavigate } from "react-router-dom";

import "swiper/css";
import "swiper/css/pagination";

export default function MobileImageSlider() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const cityName = useSelector((state) => state.city?.selectedCity);
  const navigate = useNavigate();

  const { data, isLoading } = useGetAlldataQuery({ cityName });
  const [slides, setSlides] = useState([]);


  useEffect(() => {
    if (data) {
      const storySection = data.find(
        (section) => section.SectionName === "StorySection"
      );

      if (storySection?.SubDetails?.length > 0) {
        const parsedSlides = storySection.SubDetails.map((item) => {
          let type = "image";
          if (item.FileType?.toLowerCase() === "video") {
            type = "video";
          }

          return {
            id: item.DetailsId,
            url: item.StoryVideo,
            type,
            eventId: item.EventMasterid,
            timing: item.StoryTiming || 3,
            isPremium: item.IsPremium || false,
          };
        });
        setSlides(parsedSlides);
      } else {
        setSlides([]);
      }
    }
  }, [data]);

  if (!isMobile || isLoading || !slides.length) return null;

  const handleClick = (slide) => {
    if (slide?.eventId) {
      slide.isPremium
        ? navigate(`/navratri/${slide.eventId}`)
        : navigate(`/event/${slide.eventId}`);
    }
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 1000, mx: "auto", mt: 0 }}>
      <Swiper
        rewind={true}
        modules={[Pagination, Autoplay]}
        watchSlidesProgress={true}
        loop={true}
        autoplay={{
          delay: 3000,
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
        {slides.map((slide, i) => (
          <SwiperSlide key={slide.id} onClick={() => handleClick(slide)}>
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: "450px",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                py: 2,
                px: 2,
              }}
            >
              {/* Background blur (only for images) */}
              {slide.type === "image" && (
                <Box
                  component="img"
                  src={slide.url}
                  alt={`bg-${i}`}
                  sx={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    filter: "blur(20px) brightness(0.7)",
                    transform: "scale(1.2)",
                    zIndex: 0,
                  }}
                />
              )}

              {/* Foreground */}
              {slide.type === "image" ? (
                <Box
                  component="img"
                  src={slide.url}
                  alt={`slide-${i}`}
                  className="foreground-img"
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    transformOrigin: "center center",
                    transition: "transform 0.6s ease",
                    zIndex: 1,
                  }}
                />
              ) : (
                <Box
                  component="video"
                  src={slide.url}
                  className="foreground-img"
                  autoPlay
                  muted
                  loop
                  playsInline
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transformOrigin: "center center",
                    transition: "transform 0.6s ease",
                    zIndex: 1,
                  }}
                />
              )}
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
