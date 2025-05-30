import React, { useRef } from "react";
import { Avatar, Typography, Box, IconButton, Container } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import EventHeading from "../Eventsection/EventHeading";
import { images } from "../image";
const place1 = "Experience the Joy of Festivals No Matter Where You Are";
const place2 = "Festive Vibes, Anytime,";
const place3 = "Anywhere";

const destinations = [
  {
    id: "1",
    title: "Vadodara",
    image:
      "https://actopass.co.in/cdn/shop/files/VADODARA_198x.png?v=1733206481",
  },
  {
    id: "2",
    title: "Agra",
    image: "https://actopass.co.in/cdn/shop/files/AGRA_198x.png?v=1737089615",
  },
  {
    id: "3",
    title: "Goa",
    image: "https://actopass.co.in/cdn/shop/files/01GOA_198x.png?v=1733125543",
  },
  {
    id: "4",
    title: "Kanpur",
    image: "https://actopass.co.in/cdn/shop/files/KANPUR_198x.png?v=1737089615",
  },

  {
    id: "5",
    title: "Ahemdabad",
    image:
      "https://actopass.co.in/cdn/shop/files/01_AHEMDABAD_198x.png?v=1733125543",
  },
  {
    id: "6",
    title: "Varanasi",
    image:
      "https://actopass.co.in/cdn/shop/files/VARANASI_198x.png?v=1737089615",
  },
  {
    id: "7",
    title: "Prayagraj",
    image:
      "https://actopass.co.in/cdn/shop/files/PRAYAGRAJ_198x.png?v=1737089615",
  },
];

const DestinationSlider = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <>
      <Box
        sx={{
          backgroundImage: `url(${images.backwav1})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "top",
          pt: 2,
          pb: 3,
          mt: 3,
        }}
      >
        <Container>
          <EventHeading place1={place1} place2={place2} place3={place3} />
          <Box position="relative" sx={{ mt: 5 }}>
            {/* Custom Arrows */}
            <IconButton
              ref={prevRef}
              sx={{
                position: "absolute",
                top: { xs: "40%", sm: "50%", md: "50%" },
                left: { xs: "0px", sm: "20px", md: "40px" },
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
                top: { xs: "40%", sm: "50%", md: "50%" },
                right: { xs: "0px", sm: "20px", md: "40px" },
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
                delay: 3000,
                disableOnInteraction: false,
              }}
              loop={true}
              spaceBetween={20}
              // slidesPerView={3}
              breakpoints={{
                0: { slidesPerView: 2 },
                600: { slidesPerView: 3 },
                900: { slidesPerView: 4 },
                1200: { slidesPerView: 5 },
              }}
            >
              {destinations.map((artist) => (
                <SwiperSlide key={artist.id}>
                  <Box textAlign="center">
                    <Avatar
                      src={artist.image}
                      alt={artist.name}
                      sx={{
                        width: { xs: "160px", sm: "180px", md: "200px" },
                        height: { xs: "160px", sm: "180px", md: "200px" },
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
                      {artist.title}
                    </Typography>
                  </Box>
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default DestinationSlider;
