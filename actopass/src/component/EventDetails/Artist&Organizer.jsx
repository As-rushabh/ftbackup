import React from "react";
import {
  Box,
  Grid,
  Typography,
  Avatar,
  Stack,
  Paper,
  useMediaQuery,
  useTheme,
  Tooltip,
} from "@mui/material";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import SwiperCore from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import CardSlider from "./CardSlider";

const Artist_Organizer = ({ Organizer, ArtistMaster, media = [] }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

 
  return (
    <Box>
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          You Should Know
        </Typography>

        <Paper
          elevation={0}
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "#fff5f0",
            borderRadius: 2,
            px: 2,
            py: 1.5,
            mb: 3,
            mt: 2,
            maxWidth: 700,
          }}
        >
          <EmojiObjectsIcon sx={{ color: "#ff6f00", mr: 2 }} />
          <Typography>
            Seating is on a first come first serve basis in that respective
            section.
          </Typography>
        </Paper>
      </Box>

      <CardSlider title="Organizer" items={[Organizer]} type="organizer" />
      <CardSlider title="Artists" items={ArtistMaster} type="artist" />
      <Box sx={{ mt: 4 }}>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          loop
          spaceBetween={20}
          slidesPerView={1}
          style={{
            maxWidth: 700,
            width: "100%",
            borderRadius: 12,
            overflow: "hidden", 
          }}
        >
          {media.map((item) => (
            <SwiperSlide key={item.EventMaster_Venu_multipleImageid}>
              {item.Event_FileType === "Image" ? (
                <img
                  src={item.Event_FilePath}
                  alt="venue media"
                  style={{
                    width: "100%",
                    height: isMobile ? "250px" : "400px",
                    objectFit: "cover",
                    display: "block",
                  }}
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/800x400?text=Media+Not+Found";
                  }}
                />
              ) : (
                <video
                  src={item.Event_FilePath}
                  autoPlay
                  muted
                  loop
                  controls
                  playsInline
                  style={{
                    width: "100%",
                    height: isMobile ? "250px" : "400px",
                    objectFit: "cover",
                    display: "block",
                  }}
                  onError={(e) => {
                    console.error("Video failed to load", e);
                    e.target.src = "fallback-video-url.mp4";
                  }}
                />
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Box>
  );
};

export default Artist_Organizer;
