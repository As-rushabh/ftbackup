import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import { Navigation, Autoplay } from "swiper/modules";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";
import KeyboardArrowLeftRoundedIcon from "@mui/icons-material/KeyboardArrowLeftRounded";
import { Box } from "@mui/material";
import { Link } from "react-router-dom"; // ✅ For internal navigation

import mycss from "./TopEventSlider.module.css";
import { images } from "../image";
import FancyHeading from "../Services/FancyHeading";

const products = [
  {
    image: images.newimagetwo,
    name: "Liam Davis",
    price: "$45.00",
    link: "/event/liam-davis",
  },
  {
    image: images.newsizeimg,
    name: "Ava Wilson",
    price: "$32.50",
    link: "/event/ava-wilson",
  },
  {
    image: images.newimagetwo,
    name: "Noah Thomas",
    price: "$52.00",
    link: "/event/noah-thomas",
  },
  {
    image: images.newsizeimg,
    name: "Isabella White",
    price: "$41.75",
    link: "/event/isabella-white",
  },
  {
    image: images.newimagetwo,
    name: "Mason Green",
    price: "$60.99",
    link: "/event/mason-green",
  },
  {
    image: images.newsizeimg,
    name: "Mia Harris",
    price: "$38.25",
    link: "/event/mia-harris",
  },
  {
    image: images.newimagetwo,
    name: "Liam Davis",
    price: "$45.00",
    link: "/event/liam-davis",
  },
  {
    image: images.newsizeimg,
    name: "Ava Wilson",
    price: "$32.50",
    link: "/event/ava-wilson",
  },
  {
    image: images.newimagetwo,
    name: "Noah Thomas",
    price: "$52.00",
    link: "/event/noah-thomas",
  },
  {
    image: images.newimagetwo,
    name: "Noah Thomas",
    price: "$52.00",
    link: "/event/noah-thomas",
  },
];

export default function ActopassProducts() {
  const swiperRef = useRef();

  const handlePrev = () => swiperRef.current?.slidePrev();
  const handleNext = () => swiperRef.current?.slideNext();

  return (
    <>
      <Box sx={{ mt: 5, mb: 0 }}>
        <FancyHeading
          sx={{ textAlign: "left" }}
          subtitle="Lorem ipsum dolor sit amet, consectetur"
          title="Top Events & Shows"
          textAlign="left"
        />
      </Box>

      <div className={`${mycss.asSliderContainer} ${mycss.asSliderBox}`}>
        <div className={mycss.asSliderWrapper}>
          {/* Left Button */}
          <button className={mycss.navBtnLeft} onClick={handlePrev}>
            <KeyboardArrowLeftRoundedIcon />
          </button>

          {/* Swiper */}
          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Navigation, Autoplay]}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            loop={true} // ✅ fixed typo: changed looploop → loop
            spaceBetween={16}
            grabCursor={true}
            breakpoints={{
              320: { slidesPerView: 2 },
              480: { slidesPerView: 2, slidesPerGroup: 1 },
              768: { slidesPerView: 3, slidesPerGroup: 2 },
              1024: { slidesPerView: 3, slidesPerGroup: 2 },
              1440: { slidesPerView: 4, slidesPerGroup: 2 },
            }}
            className={mycss.asSliderSwiper}
          >
            {products.map((product, index) => (
              <SwiperSlide key={index} className={mycss.asSliderSlide}>
                {/* ✅ Added Link */}
                <Link
                  to={product.link}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <div className={mycss.asProductCard}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className={mycss.asProductImage}
                    />
                    <div className={mycss.asOverlay}>
                      <div className={mycss.asTextInfo}>
                        <h3>{product.name}</h3>
                        <p>{product.price}</p>
                      </div>
                      <div className={mycss.asArrow}>
                        <ArrowCircleRightIcon />
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Right Button */}
          <button className={mycss.navBtnRight} onClick={handleNext}>
            <KeyboardArrowRightRoundedIcon />
          </button>
        </div>
      </div>
    </>
  );
}
