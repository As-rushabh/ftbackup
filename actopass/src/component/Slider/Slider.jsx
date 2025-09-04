import React, { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Keyboard, Pagination, Navigation, Autoplay } from "swiper/modules";
import { IconButton, Box, Skeleton } from "@mui/material";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import styles from "./slider.module.css";
import { useSelector } from "react-redux";
import { useGetAlldataQuery } from "../../Redux/Apislice/AllDataHomescreen";

export default function Slider() {
  const swiperRef = useRef(null);
  const cityName = useSelector((state) => state.city?.selectedCity || "Surat");
  const { data, isLoading } = useGetAlldataQuery({ cityName });

  const [announcementImages, setAnnouncementImages] = useState([]);

  useEffect(() => {
    if (data) {
      const announcementSections = data.filter(
        (section) => section.SectionName === "AnnouncementBanner"
      );
      const images = announcementSections
        .map((section) =>
          section.SubDetails?.map((detail) => detail.AnnounceBannerImage)
        )
        .flat()
        .filter(Boolean);
      setAnnouncementImages(images);
    }
  }, [data]);
  if (isLoading) {
    return (
      <Box sx={{ width: "100%", height: "430px", mt: 4 }}>
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{ width: "100%", height: "100%", borderRadius: 2 }}
        />
      </Box>
    );
  }

  if (!isLoading && announcementImages.length === 0) {
    return null;
  }

  return (
    <Box className={styles.sliderWrapper} position="relative" mt={4}>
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
        loop={announcementImages.length > 1}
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
        {announcementImages.map((image, index) => (
          <SwiperSlide key={index}>
            <Box
              sx={{
                width: "100%",
                aspectRatio: "680 / 420",
                overflow: "hidden",
                borderRadius: 2,
                backgroundColor: "#000",
              }}
            >
              <img
                src={image}
                alt={`Announcement Banner ${index + 1}`}
                width="1200"
                height="400"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: 1,
                  filter: "none",
                }}
                loading="lazy"
              />
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
