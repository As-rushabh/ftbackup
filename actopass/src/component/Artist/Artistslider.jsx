import React, { useRef } from "react";
import { Avatar, Typography, Box, IconButton } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import EventHeading from "../Eventsection.jsx/EventHeading";
const artist1 = "Meet the Popular Artists You Love";
const artist2 = "Popular";
const artist3 = "Artists";
const artists = [
  {
    id: 1,
    name: "Saumya Kamble",
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/c4fd66eb-1bb8-4f74-8434-3fc9abd61b91.jpg?v=1739179012",
  },
  {
    id: 2,
    name: "Gurnazar Chattha",
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/f226ef4a-571d-4f71-9138-989e7a7c70f4.jpg?v=1739178741",
  },
  {
    id: 3,
    name: "Savi Kahlon",
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/33594ad7-d8f3-4d4c-913b-43982157e840.jpg?v=1738136314",
  },
  {
    id: 4,
    name: "DJ Mesha",
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/1cce6a7e-6485-429e-bcf3-ca35552a51e7.jpg?v=1739179012",
  },
  {
    id: 5,
    name: "Rahul_astralix",
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/a8544ce0-7ddc-4fd6-aa11-3d21a5145865.jpg?v=1739178888",
  },
  {
    id: 6,
    name: "Saumya Kamble",
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/c4fd66eb-1bb8-4f74-8434-3fc9abd61b91.jpg?v=1739179012",
  },
  {
    id: 7,
    name: "Gurnazar Chattha",
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/f226ef4a-571d-4f71-9138-989e7a7c70f4.jpg?v=1739178741",
  },
  {
    id: 8,
    name: "Savi Kahlon",
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/33594ad7-d8f3-4d4c-913b-43982157e840.jpg?v=1738136314",
  },
  {
    id: 9,
    name: "DJ Mesha",
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/1cce6a7e-6485-429e-bcf3-ca35552a51e7.jpg?v=1739179012",
  },
  {
    id: 10,
    name: "Rahul_astralix",
    image:
      "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/a8544ce0-7ddc-4fd6-aa11-3d21a5145865.jpg?v=1739178888",
  },
];

export default function Artistslider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <>
      <EventHeading artist1={artist1} artist2={artist2} artist3={artist3} />
      <Box position="relative" sx={{ mt: 5 }}>
        {/* Custom Arrows */}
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
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            // Assign refs to swiper navigation
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          autoplay={{
            delay: 800,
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
              <Box textAlign="center">
                <Avatar
                  src={artist.image}
                  alt={artist.name}
                  sx={{
                    width: 200,
                    height: 200,
                    margin: "0 auto",
                    transition: "transform 0.3s ease",
                    cursor: "pointer",
                  }}
                />
                <Typography
                  mt={1}
                  fontSize="0.9rem"
                  sx={{ textAlign: "center" }}
                >
                  {artist.name}
                </Typography>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </>
  );
}
