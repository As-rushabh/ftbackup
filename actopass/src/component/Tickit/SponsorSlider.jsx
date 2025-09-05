import { Box, Typography, Card, CardMedia, IconButton, useTheme, useMediaQuery } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

export default function SponsorSlider({
  SubBannerDeatils,
  navigate,
  generateSlug,
}) {
  const swiperRef = useRef(null);

  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box mb={6} mt={6} px={2}>
      {/* Heading */}
      <Box textAlign="center" mb={4}>
        <Typography
          variant={isXs ? "h5" : "h4"}
          fontWeight="bold"
          sx={{
            background: "linear-gradient(90deg, #FF7B7B, #942FFA)",
            backgroundClip: "text",
            textFillColor: "transparent",
          }}
        >
          Our Sponsors
        </Typography>
        <Typography variant="subtitle1" sx={{ color: "text.secondary", mt: 1 }}>
          Driving innovation & supporting success
        </Typography>
      </Box>

      {/* Swiper with Custom Arrows */}
      <Box sx={{ position: "relative" }}>
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={24}
          slidesPerView={1} // Default for very small screens
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 }, // For all small screens by default
            500: { slidesPerView: 1 }, // Force 1 slide for ≤ 500px
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {SubBannerDeatils?.map((banner) => (
            <SwiperSlide key={banner.EventMaster_Bannerid}>
              <Card
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                  "&:hover": {
                    transform: "translateY(-6px) scale(1.03)",
                    boxShadow: "0 10px 22px rgba(148,47,250,0.25)",
                  },
                }}
                onClick={() =>
                  navigate(
                    `/sponsor/${banner.EventMaster_Bannerid}/${generateSlug(
                      banner.BannerTitle || "sponsor-details"
                    )}`
                  )
                }
              >
                <CardMedia
                  component="img"
                  image={banner.EventMaster_BannerImage}
                  alt={`Banner ${banner.EventMaster_Bannerid}`}
                  sx={{
                    width: "100%",
                    height: 160,
                    objectFit: "cover",
                  }}
                />
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Left Arrow */}
        <IconButton
          onClick={() => swiperRef.current?.slidePrev()}
          sx={{
            position: "absolute",
            top: "40%",
            left: 10,
            zIndex: 4,
            backgroundColor: "#fff",
            boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
            "&:hover": { backgroundColor: "#f3f3f3" },
            display: { xs: "flex", md: "flex" },
          }}
        >
          <ChevronLeft />
        </IconButton>

        {/* Right Arrow */}
        <IconButton
          onClick={() => swiperRef.current?.slideNext()}
          sx={{
            position: "absolute",
            top: "40%",
            right: 10,
            zIndex: 4,
            backgroundColor: "#fff",
            boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
            "&:hover": { backgroundColor: "#f3f3f3" },
            display: { xs: "flex", md: "flex" },
          }}
        >
          <ChevronRight />
        </IconButton>
      </Box>
    </Box>
  );
}
