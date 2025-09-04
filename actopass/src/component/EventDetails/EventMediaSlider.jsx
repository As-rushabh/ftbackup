import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const EventMediaSlider = ({ media }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const isSingleSlide = media?.length <= 1;

  return (
    <div style={{ position: "relative" }}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={!isSingleSlide}
        spaceBetween={10}
        slidesPerView={1}
        style={{ borderRadius: "16px", overflow: "hidden" }}
        breakpoints={{
          768: {
            autoplay: false,
          },
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        navigation={
          !isSingleSlide
            ? {
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }
            : false
        }
      >
        {media?.map((item, idx) => (
          <SwiperSlide key={idx}>
            {item.Event_FileType === "Video" ? (
              <video
                src={item.Event_FilePath}
                autoPlay
                muted
                loop
                playsInline
                style={{
                  width: "100%",
                  aspectRatio: "3/4",
                  objectFit: "cover",
                  borderRadius: "16px",
                }}
              />
            ) : (
              //
              <img
                src={item.Event_FilePath}
                alt={`Slide-${idx}`}
                width="300" 
                height="400"
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "cover",
                  borderRadius: "16px",
                }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = images.nofound; 
                  }}
                loading="lazy"
              />
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ✅ Hide arrows if single slide */}
      {!isSingleSlide && (
        <>
          <button
            ref={prevRef}
            style={{
              position: "absolute",
              top: "50%",
              left: "10px",
              transform: "translateY(-50%)",
              background: "rgba(0,0,0,0.5)",
              borderRadius: "50%",
              border: "none",
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#fff",
              zIndex: 10,
            }}
          >
            <FaChevronLeft size={20} />
          </button>

          <button
            ref={nextRef}
            style={{
              position: "absolute",
              top: "50%",
              right: "10px",
              transform: "translateY(-50%)",
              background: "rgba(0,0,0,0.5)",
              borderRadius: "50%",
              border: "none",
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#fff",
              zIndex: 10,
            }}
          >
            <FaChevronRight size={20} />
          </button>
        </>
      )}
    </div>
  );
};

export default EventMediaSlider;
