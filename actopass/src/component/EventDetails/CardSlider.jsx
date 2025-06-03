import React, { useRef } from "react";
import {
  Typography,
  Avatar,
  Box,
  Tooltip,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";
import KeyboardArrowLeftRoundedIcon from "@mui/icons-material/KeyboardArrowLeftRounded";
import { useNavigate } from "react-router-dom";

const CardSlider = ({ title, items = [], type = "artist" }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const visibleSlides = isMobile ? 2 : 5;
  const shouldEnableSlider = items.length > visibleSlides;

  const handleClick = (item) => {
    if (type === "artist" && item.ArtistMasterid) {
      navigate(`/artist/${item.ArtistMasterid}`);
    }
    if (type === "organizer" && item.Organizerid) {
      navigate(`/organizer/${item.Organizerid}`);
    }
  };

  return (
    <Box sx={{ mt: 4, mb: 4, position: "relative" }}>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        {title}
      </Typography>

      <Swiper
        slidesPerView={visibleSlides}
        spaceBetween={20}
        loop={shouldEnableSlider}
        modules={[Navigation]}
        navigation={
          shouldEnableSlider
            ? {
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }
            : false
        }
        onBeforeInit={(swiper) => {
          if (shouldEnableSlider) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }
        }}
        style={{
          maxWidth: 700,
          width: "100%",
          borderRadius: 12,
          overflow: "hidden",
          paddingBottom: 20,
        }}
      >
        {items.map((item, i) => (
          <SwiperSlide key={i}>
            <Box
              onClick={() => handleClick(item)}
              sx={{
                backdropFilter: "blur(10px)",
                borderRadius: 4,
                mx: "auto",
                mb: 2,
                width: 120,
                textAlign: "center",
                transition: "transform 0.3s ease",
                cursor: "pointer",
              }}
            >
              <Avatar
                src={
                  item.ArtistImage ||
                  item.OrganizerPhotopath ||
                  "https://via.placeholder.com/80"
                }
                alt={item.ArtistName || item.OrganizerName}
                sx={{
                  bottom: "-16px",
                  width: 80,
                  height: 80,
                  mx: "auto",
                  border: "1px solid #e7e7e7",
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "scale(1.1)" },
                }}
              />
              <Tooltip title={item.ArtistName || item.OrganizerName}>
                <Typography
                  fontWeight={600}
                  fontSize={"13px"}
                  sx={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    border: "1px solid #dddddd",
                    padding: "24px 10px 10px 10px",
                    borderRadius: "16px",
                  }}
                >
                  {item.ArtistName || item.OrganizerName}
                </Typography>
              </Tooltip>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Buttons (only show when slider is enabled) */}
      <Box
        ref={prevRef}
        sx={{
          position: "absolute",
          top: "50%",
          left: -20,
          zIndex: 10,
          cursor: "pointer",
          fontSize: 24,
          color: "#333",
          backgroundColor: "#fff",
          borderRadius: "50%",
          width: 40,
          height: 40,
          display: shouldEnableSlider ? "flex" : "none",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          transform: "translateY(-50%)",
          transition: "all 0.3s ease",
          "&:hover": {
            backgroundColor: "#eee",
          },
        }}
      >
        <KeyboardArrowLeftRoundedIcon />
      </Box>

      <Box
        ref={nextRef}
        sx={{
          position: "absolute",
          top: "50%",
          right: -20,
          zIndex: 10,
          cursor: "pointer",
          fontSize: 24,
          color: "#333",
          backgroundColor: "#fff",
          borderRadius: "50%",
          width: 40,
          height: 40,
          display: shouldEnableSlider ? "flex" : "none",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          transform: "translateY(-50%)",
          transition: "all 0.3s ease",
          "&:hover": {
            backgroundColor: "#eee",
          },
        }}
      >
        <KeyboardArrowRightRoundedIcon />
      </Box>
    </Box>
  );
};

export default CardSlider;