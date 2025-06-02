import React from "react";
import {
  Typography,
  Avatar,
  Box,
  Tooltip,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import SwiperCore from "swiper";
import { Navigation } from "swiper/modules";
import { useNavigate } from "react-router-dom";
import "swiper/css";

const CardSlider = ({ title, items = [], type = "artist" }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  const handleClick = (item) => {
    if (type === "artist" && item.ArtistMasterid) {
      navigate(`/artist/${item.ArtistMasterid}`);
    }
    if (type === "organizer" && item.Organizerid) {
      navigate(`/organizer/${item.Organizerid}`);
    }
  };

  return (
    <Box sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h6" fontWeight={600} gutterBottom>
        {title}
      </Typography>

      <Swiper
        slidesPerView={isMobile ? 2 : 5}
        style={{ paddingBottom: 20 }}
        modules={[Navigation]}
        navigation
        pagination={{ clickable: true }}
        loop
        spaceBetween={20}
        style={{
          maxWidth: 700,
          width: "100%",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        {items.map((item, i) => (
          <SwiperSlide key={i}>
            <Box
              onClick={() => handleClick(item)}
              sx={{
                background: "rgba(159, 76, 242, 0.15)",
                backdropFilter: "blur(10px)",
                borderRadius: 4,
                p: 2,
                mx: "auto",
                mb: 2,
                width: 120,
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                textAlign: "center",
                transition: "transform 0.3s ease",
                cursor: "pointer",
                "&:hover": {
                  transform: "scale(1.05)",
                },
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
                  width: 80,
                  height: 80,
                  mx: "auto",
                  mb: 1.5,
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
                  }}
                >
                  {item.ArtistName || item.OrganizerName}
                </Typography>
              </Tooltip>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default CardSlider;
