import React, { useRef } from "react";
import { Avatar, Typography, Box, IconButton, Container } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import EventHeading from "../Eventsection/EventHeading";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { images } from "../image";
import { setCity } from "../../Redux/Slice/citySlice";
// const place1 = "Experience the Joy of Festivals No Matter Where You Are";
const place1 = "Feel the Joy of Festivals Wherever You Are";
const place2 = "Festive Vibes, Anytime,";
const place3 = "Anywhere";

const destinations = [
  {
    id: "1",
    title: "Vadodara",
    image: `${images.Vadodara}`,
  },
  {
    id: "2",
    title: "Agra",
    image: `${images.Agra}`,
  },
  {
    id: "3",
    title: "Goa",
    image: `${images.goGoa}`,
  },
  {
    id: "4",
    title: "Kanpur",
    image: `${images.Kanpur}`,
  },

  {
    id: "5",
    title: "Ahmedabad",
    image: `${images.Ahemdabad}`,
  },
  {
    id: "6",
    title: "Varanasi",
    image: `${images.Varanasi}`,
  },
  {
    id: "7",
    title: "Prayagraj",
    image: `${images.Prayagraj}`,
  },
];

const DestinationSlider = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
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
          <Box position="relative" sx={{ mt: 3, mb: 3 }}>
            {/* Custom Arrows */}
            <IconButton
              ref={prevRef}
              aria-label="Previous slide"
              sx={{
                position: "absolute",
                top: { xs: "40%", sm: "50%", md: "50%" },
                left: { xs: "0px", sm: "20px", md: "40px" },
                zIndex: 2,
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
              aria-label="Next slide"
              sx={{
                position: "absolute",
                top: { xs: "40%", sm: "50%", md: "50%" },
                right: { xs: "0px", sm: "20px", md: "40px" },
                zIndex: 2,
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
              {destinations.map((city) => (
                <SwiperSlide key={city.id}>
                  <Box
                    textAlign="center"
                    onClick={() => {
                      dispatch(setCity(city.title));
                      navigate(`/explore?city=${city.title}`);
                    }}
                    sx={{ cursor: "pointer" }}
                  >
                    <Avatar
                      src={city.image}
                      alt={city.title}
                      loading="lazy"
                      sx={{
                        width: { xs: "160px", sm: "180px", md: "200px" },
                        height: { xs: "160px", sm: "180px", md: "200px" },
                        margin: "0 auto",
                        transition: "transform 0.3s ease",
                        "&:hover": { transform: "scale(1.05)" },
                      }}
                    />
                    <Typography
                      mt={1}
                      fontSize="0.9rem"
                      sx={{ textAlign: "center" }}
                    >
                      {city.title}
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
