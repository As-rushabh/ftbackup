import React, { useRef, useEffect } from "react";
import { Avatar, Typography, Box, IconButton } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import EventHeading from "../Eventsection.jsx/EventHeading";

const planner1 = "Bringing Your Vision to Life";
const planner2 = "Event";
const planner3 = "Planners";

const artists = [
  {
    id: 1,
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/06_c124a53d-4dba-4f9b-b992-54467780e7d8.png?v=1734068376",
  },
  {
    id: 2,
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/03_85376b4f-dcf9-4710-957a-af3b889b9742.png?v=1734068376",
  },
  {
    id: 3,
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/01_5794c1f2-25d2-489d-b193-e50b97d6a847.png?v=1734068376",
  },
  {
    id: 4,
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/08_78c14f68-9c8a-4ebe-b663-62daef3f3cb0.png?v=1734068376",
  },
  {
    id: 5,
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/17_06d7872a-5d21-4541-a990-41a0e7d4b6e0.png?v=1734068376",
  },
  {
    id: 6,
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/16_bc18af21-bd03-47c8-8f6a-29f2eb2fec81.png?v=1734068376",
  },
  {
    id: 7,
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/05_69b92559-80c0-4a82-b4c6-4831dafbaf89.png?v=1734068376",
  },
  {
    id: 8,
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/02_087de7a5-cecc-4184-8b72-ff07fadb59ba.png?v=1734068376",
  },
];

export default function EventPlanner() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  // Update swiper nav once refs are ready
  useEffect(() => {
    if (
      swiperRef.current &&
      swiperRef.current.params &&
      prevRef.current &&
      nextRef.current
    ) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  return (
    <>
      <EventHeading
        planner1={planner1}
        planner2={planner2}
        planner3={planner3}
      />
      <Box position="relative" sx={{ mt: 5 }}>
        {/* Custom Nav Arrows */}
        <IconButton
          ref={prevRef}
          sx={{
            position: "absolute",
            top: "50%",
            left: 40,
            zIndex: 10,
            transform: "translateY(-50%)",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            color: "white",
            "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.7)" },
          }}
        >
          <FaChevronLeft />
        </IconButton>

        <IconButton
          ref={nextRef}
          sx={{
            position: "absolute",
            top: "50%",
            right: 40,
            zIndex: 10,
            transform: "translateY(-50%)",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            color: "white",
            "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.7)" },
          }}
        >
          <FaChevronRight />
        </IconButton>

        {/* Swiper */}
        <Swiper
          modules={[Navigation, Autoplay]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          spaceBetween={20}
          slidesPerView={3}
          breakpoints={{
            0: { slidesPerView: 2 },
            600: { slidesPerView: 3 },
            900: { slidesPerView: 4 },
            1200: { slidesPerView: 5 },
          }}
        >
          {artists.map((artist) => (
            <SwiperSlide key={artist.id}>
              <Box
                textAlign="center"
                sx={{ backgroundColor: "#f0f0f0", borderRadius: "10px" }}
              >
                <img
                  src={artist.image}
                  alt={`Artist ${artist.id}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",

                    margin: "0 auto",
                    transition: "transform 0.3s ease",
                    cursor: "pointer",
                  }}
                />
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </>
  );
}
