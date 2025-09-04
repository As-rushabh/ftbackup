import React, { useRef, useEffect } from "react";
import { Avatar, Typography, Box, IconButton, Skeleton } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import EventHeading from "../Eventsection/EventHeading";
import { useGetOrganizerQuery } from "../../Redux/Apislice/Eventplanner";
import { useNavigate } from "react-router-dom";
import { generateSlug } from "../../utils/generateSlug";

const planner1 = "Bringing Your Vision to Life";
const planner2 = "Event";
const planner3 = "Planners";

export default function EventPlanner() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);
  const navigate = useNavigate();
  const { data: organizers = [], isLoading } = useGetOrganizerQuery();
  const organizersList = Array.isArray(organizers) ? organizers : [];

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
      <Box sx={{ mt: { xs: 3, md: 8 }, mb: { xs: 3, md: 8 } }}>
        <EventHeading
          planner1={planner1}
          planner2={planner2}
          planner3={planner3}
        />
        <Box position="relative" sx={{ mt: 3, mb: 5 }}>
          {/* Custom Nav Arrows */}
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

          <Swiper
            modules={[Navigation, Autoplay]}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            loop={organizersList.length > 5}
            autoplay={organizersList.length > 5 ? { delay: 2500 } : false}
            spaceBetween={20}
            breakpoints={{
              0: { slidesPerView: 2 },
              600: { slidesPerView: 3 },
              900: { slidesPerView: 4 },
              1200: { slidesPerView: 5 },
            }}
          >
            {isLoading
              ? Array.from({ length: 5 }).map((_, index) => (
                  <SwiperSlide key={index}>
                    <Box
                      textAlign="center"
                      sx={{
                        backgroundColor: "#f0f0f0",
                        borderRadius: "10px",
                        overflow: "hidden",
                        height: 200,
                        p: 1,
                      }}
                    >
                      <Skeleton
                        variant="rectangular"
                        width="100%"
                        height="100%"
                        animation="wave"
                      />
                      <Skeleton
                        width="60%"
                        height={20}
                        sx={{ margin: "8px auto" }}
                      />
                    </Box>
                  </SwiperSlide>
                ))
              : organizersList.map((organizer) => (
                  <SwiperSlide key={organizer.OrganizerLoginid}>
                    <Box
                      onClick={() =>
                        navigate(
                          `/organizer/${organizer.EmpId}/${generateSlug(
                            organizer.CompanyName
                          )}`,
                          { state: organizer }
                        )
                      }
                      sx={{
                        backgroundColor: "rgba(33, 34, 34, 0.1)",
                        borderRadius: "20px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                        width: { xs: "160px", sm: "180px", md: "200px" },
                        height: { xs: "160px", sm: "180px", md: "200px" },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto",
                        cursor: "pointer",
                        transition: "transform 0.3s ease",
                        "&:hover": {
                          transform: "scale(1.05)",
                          boxShadow: "0 6px 14px rgba(0,0,0,0.15)",
                        },
                      }}
                    >
                      <img
                        src={organizer.PHOTOPATH}
                        alt={organizer.CompanyName}
                        width="300"
                        height="200"
                        style={{
                          maxWidth: "80%",
                          maxHeight: "80%",
                          objectFit: "contain",
                          display: "block",
                        }}
                        loading="lazy"
                      />
                    </Box>

                    <Typography mt={1} fontSize="0.9rem" textAlign="center">
                      {organizer.CompanyName}
                    </Typography>
                  </SwiperSlide>
                ))}
          </Swiper>
        </Box>
      </Box>
    </>
  );
}
