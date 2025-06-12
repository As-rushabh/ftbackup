import React, { useRef, useEffect, useState } from "react";
import { Box, Skeleton } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Navigation, Pagination, Autoplay, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";
import KeyboardArrowLeftRoundedIcon from "@mui/icons-material/KeyboardArrowLeftRounded";
import { useGetAlldataQuery } from "../../Redux/Apislice/AllDataHomescreen";
import styles from "./Mainsliderduplicate.module.css";

export default function Mainslider() {
  const navigate = useNavigate();
  const swiperRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const cityName = useSelector((state) => state.city?.selectedCity || "Surat");
  const { data, isLoading } = useGetAlldataQuery({ cityName });

  const [slides, setSlides] = useState([]);

  useEffect(() => {
    if (data) {
      const announcementSections = data.find(
        (section) => section.SectionName === "AnnouncementBanner"
      );
      if (announcementSections?.SubDetails?.length > 0) {
        const parsedSlides = announcementSections.SubDetails.map((item) => {
          const url = item.AnnounceBannerImage;
          const link = item.AnnounceLink;

          let type = "image";
          if (url?.includes("youtube.com") || url?.includes("youtu.be")) {
            type = "youtube";
          } else if (url?.match(/\.(mp4|webm)$/)) {
            type = "video";
          }

          return {
            id: item.DetailsId,
            url,
            link,
            type,
            EventMasterid: item.EventMasterid || 0,
          };
        });

        setSlides(parsedSlides);
      }
    }
  }, [data]);

  if (isLoading) {
    return (
      <Box sx={{ width: "100%", height: "430px", mt: 4, mb: 2 }}>
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{ width: "100%", height: "100%", borderRadius: 2 }}
        />
      </Box>
    );
  }

  if (!slides.length) return null;

  const handlePrev = () => swiperRef.current?.slidePrev();
  const handleNext = () => swiperRef.current?.slideNext();

  return (
    <Box sx={{ mt: 2, mb: 4, width: "100%", px: 0 }} className="sliderWrapper">
      <Swiper
        modules={[Navigation, Autoplay, Keyboard, Pagination]}
        keyboard={{ enabled: true }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        spaceBetween={20}
        centeredSlides={true}
        loop={true}
        pagination={{ clickable: true, dynamicBullets: true }}
        breakpoints={{
          0: { slidesPerView: 1 },
          600: { slidesPerView: 1.1 },
          900: { slidesPerView: 1.25 },
          1200: { slidesPerView: 1.4 },
          1600: { slidesPerView: 1.5 },
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;

          // setTimeout(() => {
          //   if (swiper.params) {
          //     swiper.params.navigation.prevEl = prevRef.current;
          //     swiper.params.navigation.nextEl = nextRef.current;
          //     swiper.navigation.destroy();
          //     swiper.navigation.init();
          //     swiper.navigation.update();
          //   }
          // }, 0);
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
      >
        {slides.map((slide, index) => {
          const content = (
            <Box sx={{ position: "relative", width: "100%", height: "430px" }}>
              {slide.type === "youtube" ? (
                <iframe
                  src={slide.url.replace("watch?v=", "embed/")}
                  title={`youtube-${index}`}
                  allowFullScreen
                  loading="lazy"
                  onError={() => console.warn("YouTube iframe failed")}
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "12px",
                    border: "none",
                  }}
                />  
              ) : slide.type === "video" ? (
                <video
                  src={slide.url}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />
              ) : (
                <img
                  src={slide.url}
                  alt={`Slide ${index + 1}`}
                  className={styles.asSliderImage}
                />
              )}
            </Box>
          );

          return (
            <SwiperSlide
              key={slide.id}
              className={styles.asSliderSlide}
              onMouseEnter={() => swiperRef.current?.autoplay.stop()}
              onMouseLeave={() => swiperRef.current?.autoplay.start()}
            >
              {slide.EventMasterid !== 0 ? (
                <Box
                  component="div"
                  onClick={() => {
                    navigate("/event-details", {
                      state: { eventMasterId: slide.EventMasterid },
                    });
                  }}
                  style={{ display: "block", cursor: "pointer" }}
                >
                  {content}
                </Box>
              ) : slide.link ? (
                <a
                  href={slide.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "block" }}
                >
                  {content}
                </a>
              ) : (
                content
              )}
            </SwiperSlide>
          );
        })}
        {/* Navigation Arrows */}
        <button
          className={`${styles.navBtn} ${styles.navBtnLeft}`}
          ref={prevRef}
          onClick={handlePrev}
        >
          <KeyboardArrowLeftRoundedIcon />
        </button>
        <button
          className={`${styles.navBtn} ${styles.navBtnRight}`}
          ref={nextRef}
          onClick={handleNext}
        >
          <KeyboardArrowRightRoundedIcon />
        </button>
      </Swiper>
    </Box>
  );
}
