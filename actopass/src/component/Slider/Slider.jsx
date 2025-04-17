import React, { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Keyboard, Pagination, Navigation, Autoplay } from "swiper/modules";
import { IconButton, Box } from "@mui/material";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import styles from "./Slider.module.css";
import { useSelector } from "react-redux";
import { useGetAlldataQuery } from "../../Redux/Apislice/AllDataHomescreen";

export default function Slider() {
  const swiperRef = useRef(null);
  const cityName = useSelector((state) => state.city?.selectedCity || "Surat");
  const { data, error, isLoading } = useGetAlldataQuery(cityName);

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
        .flat();
      setAnnouncementImages(images);
    }
  }, [data]);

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
        {announcementImages.length > 0
          ? announcementImages.map((image, index) => (
              <SwiperSlide key={index}>
                <img
                  src={image}
                  alt={`Announcement Banner ${index + 1}`}
                  style={{ width: "100%", height: "100%" }}
                />
              </SwiperSlide>
            ))
          : // <SwiperSlide>
            //   <p>No announcement images available.</p>
            // </SwiperSlide>

            null}
      </Swiper>
    </Box>
  );
}
