import React from "react";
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

import animation1 from "../../images/NavratriLottie/purva.json";
import animation3 from "../../images/NavratriLottie/umesh.json";
import animation2 from "../../images/NavratriLottie/rani.json";
import animation4 from "../../images/NavratriLottie/purva.json";
import animation6 from "../../images/NavratriLottie/umesh.json";
import animation5 from "../../images/NavratriLottie/rani.json";

import bgImage from "../../images/Navratriimages/BG_Dot.png";
import bgImageMob from "../../images/Navratriimages/Suv_BG.png";
import styles from "../Navratri/LottieSlider.module.css";
const lottieAnimations = [
  animation1,
  animation2,
  animation3,
  animation4,
  animation5,
  animation6,
];

const LottieSlider = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box
      sx={{
        backgroundColor: "#481277",
        // backgroundImage: `url(${bgImage})`,
        backgroundImage: {
          xs: `url(${bgImageMob})`,
          md: `url(${bgImageMob})`,
        },
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        // pt: 14,
        pt: {
          xs: 8,
          md: 14,
        },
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
            mb: {
              xs: 0,
              md: 5,
            },
          }}
        >
          Presenting the amazing team behind the event
        </Typography>

        <Swiper
          loop={true}
          autoplay={{
            delay: 4800,
            disableOnInteraction: false,
          }}
          spaceBetween={30}
          slidesPerView={1}
          centeredSlides={true}
          breakpoints={{
            768: {
              slidesPerView: 1,
              // centeredSlides: true,
            },
          }}
          onSwiper={(swiper) => {
            // Wait a tick to apply styles
            setTimeout(() => {
              const slides = swiper.slides;

              slides.forEach((slide) => {
                slide.classList.remove(
                  styles.swiperSlideActiveCenter,
                  styles.swiperSlideSide
                );
              });

              const center = swiper.slides[swiper.activeIndex];
              if (center) center.classList.add(styles.swiperSlideActiveCenter);

              const prev = swiper.slides[swiper.activeIndex - 1];
              if (prev) prev.classList.add(styles.swiperSlideSide);

              const next = swiper.slides[swiper.activeIndex + 1];
              if (next) next.classList.add(styles.swiperSlideSide);
            }, 0);
          }}
          onSlideChangeTransitionEnd={(swiper) => {
            const slides = swiper.slides;

            slides.forEach((slide) => {
              slide.classList.remove(
                styles.swiperSlideActiveCenter,
                styles.swiperSlideSide
              );
            });

            const center = swiper.slides[swiper.activeIndex];
            if (center) center.classList.add(styles.swiperSlideActiveCenter);

            const prev = swiper.slides[swiper.activeIndex - 1];
            if (prev) prev.classList.add(styles.swiperSlideSide);

            const next = swiper.slides[swiper.activeIndex + 1];
            if (next) next.classList.add(styles.swiperSlideSide);
          }}
          modules={[Autoplay]}
        >
          {lottieAnimations.map((animation, index) => (
            <SwiperSlide key={index} className={styles.customSlide}>
              <Lottie
                animationData={animation}
                loop
                autoplay
                style={{ height: "500px", width: "100%" }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Box>
  );
};

export default LottieSlider;
