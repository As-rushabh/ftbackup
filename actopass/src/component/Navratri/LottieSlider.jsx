import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";
import {
  Container,
  Box,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import bgImage from "../../images/Navratriimages/BG_Dot.webp";
import bgImageMob from "../../images/Navratriimages/Suv_BG.webp";
import styles from "../Navratri/LottieSlider.module.css";

const LottieSlider = ({ artists = [] }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [lottieAnimations, setLottieAnimations] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const fetchAnimations = async () => {
      try {
        const animations = await Promise.all(
          artists.map(async (artist) => {
            const apiUrl = `/gateway/artist-json?filePath=${encodeURIComponent(
              artist.ArtistImage
            )}`;
            const res = await fetch(apiUrl);
            if (!res.ok) throw new Error("Failed to load Lottie JSON");
            const json = await res.json();
            return { data: json, artist };
          })
        );
        setLottieAnimations(animations);
      } catch (error) {
        console.error("Error loading Lottie animations:", error);
      }
    };

    if (artists.length) {
      fetchAnimations();
    }
  }, [artists]);

  return (
    <Box
      sx={{
        backgroundColor: "#481277",
        backgroundImage: {
          xs: `url(${bgImageMob})`,
          md: `url(${bgImageMob})`,
        },
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        pt: { xs: 8, md: 14 },
        pb: { xs: 5, md: 10 },
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant={isMobile ? "h5" : "h4"}
          sx={{
            color: "#fff",
            textAlign: "center",
            fontFamily: "baltster !important",
            mb: 2,
          }}
        >
          Meet Our Artists
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            color: "#ddd",
            textAlign: "center",
            mb: { xs: 0, md: 5 },
          }}
        >
          Presenting the amazing team behind the event
        </Typography>

        <Box
          sx={{
            width: "100%",
            maxWidth: isMobile ? "300px" : "500px",
            margin: "0 auto",
            padding: "0 20px",
          }}
        >
          <Swiper
            loop={lottieAnimations.length > 1}
            centeredSlides
            slidesPerView={1}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            spaceBetween={30}
            modules={[Autoplay]}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex);
            }}
          >
            {lottieAnimations.map((item, index) => (
              <SwiperSlide key={index}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                  }}
                >
                  <Lottie
                    animationData={item.data}
                    loop
                    style={{
                      width: "100%",
                      maxWidth: isMobile ? "250px" : "400px",
                    }}
                  />
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </Container>
    </Box>
  );
};

export default LottieSlider;
