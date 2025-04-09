import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Keyboard, Pagination, Navigation, Autoplay } from "swiper/modules";
import { IconButton, Box } from "@mui/material";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { images } from "../image";
import styles from "./Slider.module.css";

export default function Slider() {
  const swiperRef = useRef(null);

  return (
    <Box className={styles.sliderWrapper} position="relative">
      <Box className={styles.customNav}>
        <IconButton
          onClick={() => swiperRef.current?.slidePrev()}
          className={styles.navBtn}
          size="small"
        >
          <FaChevronLeft />
        </IconButton>
        <IconButton
          onClick={() => swiperRef.current?.slideNext()}
          className={styles.navBtn}
          size="small"
        >
          <FaChevronRight />
        </IconButton>
      </Box>

      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        keyboard={{ enabled: true }}
        pagination={{ clickable: true }}
        navigation={false}
        modules={[Keyboard, Pagination, Navigation, Autoplay]}
        className={`mySwiper ${styles.sliderContainer}`}
        style={{ width: "100%", height: "430px", borderRadius: "20px" }}
      >
        {[images.slide1, images.slide2, images.slide3, images.slide4].map(
          (src, index) => (
            <SwiperSlide key={index}>
              <img
                src={src}
                alt={`slide-${index + 1}`}
                style={{ width: "100%", height: "100%" }}
              />
            </SwiperSlide>
          )
        )}
      </Swiper>
    </Box>
  );
}
