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
            EventMasterid: item.EventMasterid || 0,
            link: item.StoryLink || "",
            timing: Number(item.StoryTiming) || 3,
            IsPremium: item.IsPremium === true || item.IsPremium === "true", // ✅ always boolean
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
    if (slide?.EventMasterid) {
      slide.IsPremium
        ? navigate(`/navratri/${slide.EventMasterid}`)
        : navigate(`/event/${slide.EventMasterid}`);
    } else if (slide?.link) {
      window.open(slide.link, "_blank", "noopener,noreferrer");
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
      >
        {slides.map((slide, i) => (
          <SwiperSlide
            key={slide.id}
            data-swiper-autoplay={slide.timing * 1000}
          >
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
                cursor: "pointer",
              }}
              onClick={() => handleClick(slide)}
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
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    zIndex: 1,
                  }}
                />
              ) : (
                <Box
                  component="video"
                  src={slide.url}
                  autoPlay
                  muted
                  loop
                  playsInline
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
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
