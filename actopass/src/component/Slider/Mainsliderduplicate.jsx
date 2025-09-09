import React, { useRef, useEffect, useState } from "react";
import { Box, Container, Skeleton, useMediaQuery } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Navigation, Pagination, Autoplay, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";
import KeyboardArrowLeftRoundedIcon from "@mui/icons-material/KeyboardArrowLeftRounded";
import { useGetAlldataQuery } from "../../Redux/Apislice/AllDataHomescreen";
import styles from "./Mainsliderduplicate.module.css";

export default function Mainslider() {
  const navigate = useNavigate();
  const swiperRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [isSwiperReady, setIsSwiperReady] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const cityName = useSelector((state) => state.city?.selectedCity);
  const { data, isLoading } = useGetAlldataQuery({ cityName });
  const isDesktop = useMediaQuery("(min-width:600px)");
  const [slides, setSlides] = useState([]);
  const handleClick = (slide) => {
    if (slide?.EventMasterid) {
      slide.IsPremium
        ? navigate(`/navratri/${slide.EventMasterid}`)
        : navigate(`/event/${slide.EventMasterid}`);
    } else if (slide?.link) {
      window.open(slide.link, "_blank", "noopener,noreferrer");
    }
  };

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
            IsPremium: item.IsPremium === true || item.IsPremium === "true",
          };
        });

        setSlides(parsedSlides);
      } else {
        setSlides([]);
      }
    } else {
      setSlides([]);
    }
  }, [data, cityName]);

  if (isLoading) {
    return (
      <Box
        sx={{
          width: "100%",
          height: { xs: "200px", sm: "300px", md: "400px" },
          mt: 4,
          mb: 2,
        }}
      >
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{ width: "100%", height: "100%", borderRadius: 2 }}
        />
      </Box>
    );
  }

  if (!slides.length) return null;

  return (
    <Container
      maxWidth="lg"
      sx={{
        px: { xs: 0, sm: 2 },
      }}
    >
      <Box sx={{ width: "100%", margin: "0 auto" }}>
        <Box className={styles.sliderWrapper}>
          <Swiper
            modules={[Navigation, Keyboard, Pagination, Autoplay]}
            keyboard={{ enabled: true }}
            // autoplay={{
            //   delay: 2000,
            //   disableOnInteraction: false,
            // }}
            spaceBetween={20}
            centeredSlides={true}
            slidesPerView={1}
            speed={1000}
            onSlideChange={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
            pagination={
              isDesktop
                ? {
                    clickable: true,
                    dynamicBullets: true,
                  }
                : false
            }
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setIsSwiperReady(true);
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
            onInit={(swiper) => {
              swiper.navigation.init();
              swiper.navigation.update();
            }}
          >
            {slides.map((slide, index) => {
              const content = (
                <Box
                  key={slide.id}
                  className={
                    slide.type === "youtube"
                      ? `${styles.youtubeWrapper}`
                      : `${styles.slideWrapper}`
                  }
                >
                  {slide.type === "youtube" ? (
                    <Box className={styles.youtubeContainer}>
                      <iframe
                        className={styles.youtubeIframe}
                        src={`${slide.url.replace(
                          "watch?v=",
                          "embed/"
                        )}?autoplay=1&mute=1&controls=0&rel=0&playsinline=1`}
                        title={`youtube-${index}`}
                        frameBorder="0"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                        loading="lazy"
                      />
                    </Box>
                  ) : slide.type === "video" ? (
                    <video
                      className={styles.commonMedia}
                      src={slide.url}
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  ) : (
                    <img
                      src={slide.url}
                      alt={`Slide ${index + 1}`}
                      className={styles.commonMedia}
                      loading="lazy"
                    />
                  )}
                </Box>
              );

              return (
                <SwiperSlide
                  key={slide.id}
                  className={styles.asSliderSlide}
                  onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
                  onMouseLeave={() => swiperRef.current?.autoplay?.start()}
                >
                  {slide.EventMasterid !== 0 ? (
                    <Box
                      component="div"
                      onClick={() => handleClick(slide)}
                      sx={{ cursor: "pointer" }}
                    >
                      {content}
                    </Box>
                  ) : slide.link ? (
                    <Link
                      href={slide.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: "block" }}
                    >
                      {content}
                    </Link>
                  ) : (
                    content
                  )}
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Show arrows only if desktop & multiple slides */}
          {isDesktop &&
            isSwiperReady &&
            swiperRef.current?.slides?.length > 1 && (
              <>
                <button
                  className={`${styles.navBtn} ${styles.navBtnLeft}`}
                  ref={prevRef}
                  onClick={() => swiperRef.current?.slidePrev()}
                  aria-label="Previous slide"
                  disabled={isBeginning}
                  style={{
                    opacity: isBeginning ? 0.4 : 1,
                    cursor: isBeginning ? "default" : "pointer",
                  }}
                >
                  <KeyboardArrowLeftRoundedIcon fontSize="large" />
                </button>
                <button
                  className={`${styles.navBtn} ${styles.navBtnRight}`}
                  ref={nextRef}
                  onClick={() => swiperRef.current?.slideNext()}
                  aria-label="Next slide"
                  disabled={isEnd}
                  style={{
                    opacity: isEnd ? 0.4 : 1,
                    cursor: isEnd ? "default" : "pointer",
                  }}
                >
                  <KeyboardArrowRightRoundedIcon fontSize="large" />
                </button>
              </>
            )}
        </Box>
      </Box>
    </Container>
  );
}
