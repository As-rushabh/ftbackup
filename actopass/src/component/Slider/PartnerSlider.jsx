import { Box, Typography, Container } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

const brandLogos = [
  {
    src: "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/06_c124a53d-4dba-4f9b-b992-54467780e7d8.png?v=1734068376",
    alt: "WEONE",
  },
  {
    src: "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/03_85376b4f-dcf9-4710-957a-af3b889b9742.png?v=1734068376",
    alt: "BOKETTO",
  },
  {
    src: "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/01_5794c1f2-25d2-489d-b193-e50b97d6a847.png?v=1734068376",
    alt: "Navratri",
  },
  {
    src: "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/08_78c14f68-9c8a-4ebe-b663-62daef3f3cb0.png?v=1734068376",
    alt: "Kukdi Chopdi",
  },
  {
    src: "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/17_06d7872a-5d21-4541-a990-41a0e7d4b6e0.png?v=1734068376",
    alt: "Bull Rider",
  },
  {
    src: "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/16_bc18af21-bd03-47c8-8f6a-29f2eb2fec81.png?v=1734068376",
    alt: "Rider",
  },
  {
    src: "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/05_69b92559-80c0-4a82-b4c6-4831dafbaf89.png?v=1734068376",
    alt: "Bull",
  },
  {
    src: "https://cdn.shopify.com/s/files/1/0889/3576/0194/files/02_087de7a5-cecc-4184-8b72-ff07fadb59ba.png?v=1734068376",
    alt: "sfdsdf",
  },
];

export default function PartnerSlider() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography
        variant="h3"
        fontWeight={700}
        textAlign="center"
        sx={{ mb: 0, color: "rgba(0,0,0,0.5)" }}
      >
        Over 100+ events hosted with us
      </Typography>

      <Swiper
        modules={[Autoplay]}
        slidesPerView={2}
        spaceBetween={30}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: { slidesPerView: 3 },
          960: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
      >
        {brandLogos.map((logo, index) => (
          <SwiperSlide key={index}>
            <Box
              component="img"
              loading="lazy"
              src={logo.src}
              alt={logo.alt}
              sx={{
                maxHeight: "215px",
                width: "auto",
                mx: "auto",
                display: "block",
                objectFit: "contain",
                transition: "all 0.3s ease",
                filter: "grayscale(100%)",
                "&:hover": {
                  filter: "grayscale(0%)",
                  transform: "scale(1.05)",
                },
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </Container>
  );
}
