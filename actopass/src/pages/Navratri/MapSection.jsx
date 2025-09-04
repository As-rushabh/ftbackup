import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
const MapSection = ({ imageList = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const theme = useTheme();
  const [photoIndex, setPhotoIndex] = useState(0);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Normalize image structure
  const images = imageList.map((img) => ({
    src: img.Event_FilePath,
  }));

  if (!images.length) return null;

  return (
    <>
      <Container maxWidth="lg" sx={{ mt: { xs: 5, md: 10 } }}>
        <Typography
          variant={isMobile ? "h5" : "h4"}
          align="center"
          color="white"
          gutterBottom
          sx={{ fontFamily: "baltster !important" }}
        >
          Venue
        </Typography>
        <Typography
          variant="subtitle1"
          align="center"
          color="white"
          gutterBottom
          sx={{ mb: { xs: "10px", md: "00px" } }}
        >
          Where the Vibes Begin
        </Typography>
      </Container>

      <Box
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          maxWidth: "100%",
          width: { xs: "95%", sm: "70%", md: "50%" },
          mb: 0,
          mt: 0,
          ml: "auto",
          mr: "auto",
        }}
      >
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={0}
          slidesPerView={2}
          loop
          onSlideChange={(swiper) => setPhotoIndex(swiper.realIndex)}
          style={{ width: "100%", height: "auto" }}
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <img
                src={img.src}
                alt={`venue-slide-${index}`}
                onClick={() => setIsOpen(true)}
                width="100%"
                height={600}
                style={{
                  width: "100%",
                  height: "auto",
                  maxHeight: "600px",
                  objectFit: "fill",
                  cursor: "zoom-in",
                  borderRadius: 8,
                  display: "block",
                  margin: "0 auto",
                }}
                loading="lazy"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <Lightbox
          open={isOpen}
          close={() => setIsOpen(false)}
          slides={images}
          index={photoIndex}
          on={{ view: ({ index }) => setPhotoIndex(index) }}
        />
      </Box>
    </>
  );
};

export default MapSection;
