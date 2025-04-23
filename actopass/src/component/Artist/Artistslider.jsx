import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Avatar, Typography, Box, IconButton } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import EventHeading from "../Eventsection/EventHeading";
import { useGetartistQuery } from "../../Redux/Apislice/Artist";
const artist1 = "Meet the Popular Artists You Love";
const artist2 = "Popular";
const artist3 = "Artists";

export default function Artistslider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const { data: artists, isLoading, error } = useGetartistQuery();
  if (isLoading) return <Typography textAlign="center">Loading...</Typography>;
  if (error)
    return <Typography textAlign="center">Error loading artists</Typography>;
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
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          autoplay={{
            delay: 3000,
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
          {Array.isArray(artists) &&
            artists.map((artist) => (
              <SwiperSlide key={artist.ArtistMasterid}>
                <Box textAlign="center">
                  <Link to={`/artist/${artist.ArtistMasterid}`}>
                    <Box
                      sx={{
                        width: 200,
                        height: 200,
                        margin: "0 auto",
                        borderRadius: "50%",
                        overflow: "hidden",
                        cursor: "pointer",
                        transition: "transform 0.3s ease",
                        "&:hover": {
                          transform: "scale(1.01)",
                        },
                      }}
                    >
                      <img
                        src={artist.ArtistImage}
                        alt={artist.ArtistName}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </Box>
                  </Link>
                  <Typography mt={1} fontSize="0.9rem">
                    {artist.ArtistName}
                  </Typography>
                </Box>
              </SwiperSlide>
            ))}
        </Swiper>
      </Box>
    </>
  );
}
