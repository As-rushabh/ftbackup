import { Box, Typography, CircularProgress, Skeleton } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useNavigate } from "react-router-dom";
import { useGetSponsorListQuery } from "../../Redux/Apislice/Sponser";
import { generateSlug } from "../../utils/generateSlug";

export default function SponsorCarousel({ eventId }) {
  const navigate = useNavigate();
  const { data, isLoading, isError } = useGetSponsorListQuery(
    { eventId },
    { skip: !eventId }
  );

  const sponsors = data?.Sponsors || [];

  // Skeleton Loader (looks like the sponsor cards)
  if (isLoading) {
    return (
      <Box mt={4} mb={4} px={2}>
        <Typography
          variant="h5"
          mb={3}
          fontWeight="bold"
          sx={{
            textAlign: "center",
            letterSpacing: "0.5px",
            color: "primary.main",
          }}
        >
          Event Sponsors
        </Typography>

        <Swiper
          spaceBetween={24}
          slidesPerView={3}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            960: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <SwiperSlide key={i}>
              <Box
                sx={{
                  borderRadius: "16px",
                  p: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  boxShadow: "0px 4px 12px rgba(148,47,250,0.15)",
                }}
              >
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  height={150}
                  sx={{ borderRadius: "12px" }}
                />
                <Skeleton
                  variant="text"
                  width="70%"
                  height={28}
                  sx={{ mt: 2 }}
                />
                <Skeleton variant="text" width="50%" height={20} />
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    );
  }

  if (isError || sponsors.length === 0) {
    return (
      <Typography textAlign="center" py={4} color="text.secondary">
        No sponsors found for this event.
      </Typography>
    );
  }

  return (
    <Box mt={4} mb={4} px={2}>
      {/* Title */}
      <Typography
        variant="h5"
        mb={3}
        fontWeight="bold"
        sx={{
          textAlign: "center",
          letterSpacing: "0.5px",
          color: "primary.main",
        }}
      >
        Event Sponsors
      </Typography>

      {/* Carousel */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={24}
        slidesPerView={3}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop={true}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          960: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {sponsors.map((sponsor) => (
          <SwiperSlide key={sponsor.EventMaster_Sponsorid}>
            <Box
              onClick={() =>
                navigate(
                  `/sponsor/${sponsor.EventMaster_Sponsorid}/${generateSlug(sponsor.SponsorName)}`
                )
              }
              sx={{
                borderRadius: "16px",
                backgroundColor: "primary.light",
                p: 2.5,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                transition: "all 0.3s ease",
                boxShadow: "0px 4px 12px rgba(148,47,250,0.15)",
                "&:hover": {
                  transform: "translateY(-6px)",
                  backgroundColor: "custom.venueHoverBg",
                },
              }}
            >
              {/* Logo */}
              <Box
                sx={{
                  width: "100%",
                  height: "150px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "12px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={sponsor.SponsorLogo}
                  alt={sponsor.c}
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    objectFit: "contain",
                    transition: "transform 0.3s ease",
                  }}
                />
              </Box>

              {/* Name */}
              <Typography
                variant="subtitle1"
                fontWeight="600"
                mt={2}
                textAlign="center"
                sx={{ color: "text.primary" }}
              >
                {sponsor.SponsorName}
              </Typography>

              {/* Title */}
              <Typography
                variant="body2"
                color="text.secondary"
                textAlign="center"
              >
                {sponsor.SponsorTitle}
              </Typography>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
