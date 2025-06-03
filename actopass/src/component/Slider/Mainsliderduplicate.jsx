
import React, { useRef } from "react";
import { Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import { images } from "../image";
import styles from "./Mainsliderduplicate.module.css";
import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";
import KeyboardArrowLeftRoundedIcon from "@mui/icons-material/KeyboardArrowLeftRounded";

export default function Mainslider() {
  const swiperRef = useRef();

  const handlePrev = () => swiperRef.current?.slidePrev();
  const handleNext = () => swiperRef.current?.slideNext();

  const slides = [
    {
      desktop:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk1.png?v=1747649442",
      mobile:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk1.png?v=1747649442",
      // mobile: 'https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerMob1.png?v=1747649441',
      // link: '/collection/summer',
    },
    {
      desktop:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk2.png?v=1747649443",
      mobile:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk2.png?v=1747649443",
      // mobile: 'https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerMob2.png?v=1747649441',
      // link: '/product/abc',
    },
    {
      desktop:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk3.png?v=1747649441",
      mobile:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk3.png?v=1747649441",
      // mobile: 'https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerMob3.png?v=1747649442',
      // link: '/collection/summer',
    },
    {
      desktop:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk1.png?v=1747649442",
      mobile:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk1.png?v=1747649442",
      // mobile: 'https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerMob1.png?v=1747649441',
      // link: '/collection/summer',
    },
    {
      desktop:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk2.png?v=1747649443",
      mobile:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk2.png?v=1747649443",
      // mobile: 'https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerMob2.png?v=1747649441',
      // link: '/product/abc',
    },
    {
      desktop:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk3.png?v=1747649441",
      mobile:
        "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerDesk3.png?v=1747649441",
      // mobile: 'https://cdn.shopify.com/s/files/1/0889/3576/0194/files/bannerMob3.png?v=1747649442',
      // link: '/collection/summer',
    },
  ];

  return (
    <Box sx={{ marginTop: "20px", marginBottom: "40px" }}>
      <Swiper
        breakpoints={{
          0: {
            slidesPerView: 1, // Small phones
          },
          480: {
            slidesPerView: 1, // Medium phones
          },
          768: {
            slidesPerView: 1.6, // Tablets and up
          },
        }}
        centeredSlides={true}
        loop={true}
        spaceBetween={20}
        pagination={{ clickable: true, dynamicBullets: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        modules={[Pagination, Autoplay]}
        className={`mySwiper ${styles.asSlidersDiv}`}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
      >
        {slides.map((slide, index) => (
          <SwiperSlide
            key={index}
            className={styles.asSliderSlide}
            onMouseEnter={() => swiperRef.current?.autoplay.stop()}
            onMouseLeave={() => swiperRef.current?.autoplay.start()}
            
          >
            {/* <a href={slide.link}> */}
            <picture>
              <source media="(max-width: 767px)" srcSet={slide.mobile} />
              <img
                src={slide.desktop}
                alt={`Slide ${index + 1}`}
                className={styles.asSliderImage}
              />
            </picture>
            {/* </a> */}
          </SwiperSlide>
        ))}

        {/* Navigation Arrows */}
        <button
          className={`${styles.navBtn} ${styles.navBtnLeft}`}
          onClick={handlePrev}
        >
          <KeyboardArrowLeftRoundedIcon />
        </button>
        <button
          className={`${styles.navBtn} ${styles.navBtnRight}`}
          onClick={handleNext}
        >
          <KeyboardArrowRightRoundedIcon />
        </button>
      </Swiper>
    </Box>
  );
}
