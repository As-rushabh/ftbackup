import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import { Navigation, Autoplay } from "swiper/modules";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";
import KeyboardArrowLeftRoundedIcon from "@mui/icons-material/KeyboardArrowLeftRounded";
import { Box, Container } from "@mui/material";

import mycss from "./TopEventSlider.module.css";
import { images } from "../image";
import FancyHeading from "../Services/FancyHeading";
import Events from "../Eventsection/Events";

const products = [
  { image: images.newsizeimg, name: "Liam Davis", price: "$45.00" },
  { image: images.newsizeimg, name: "Ava Wilson", price: "$32.50" },
  { image: images.newsizeimg, name: "Noah Thomas", price: "$52.00" },
  { image: images.newsizeimg, name: "Isabella White", price: "$41.75" },
  { image: images.newsizeimg, name: "Mason Green", price: "$60.99" },
  { image: images.newsizeimg, name: "Mia Harris", price: "$38.25" },
  { image: images.newsizeimg, name: "Liam Davis", price: "$45.00" },
  { image: images.newsizeimg, name: "Ava Wilson", price: "$32.50" },
  { image: images.newimagetwo, name: "Noah Thomas", price: "$52.00" },
  { image: images.newimagetwo, name: "Noah Thomas", price: "$52.00" },
];

export default function ActopassProducts() {
  const swiperRef = useRef();

  const handlePrev = () => swiperRef.current?.slidePrev();
  const handleNext = () => swiperRef.current?.slideNext();

  return (
    <>
      <Box>
        {/* <FancyHeading
          sx={{ textAlign: 'left' }}
          subtitle="Lorem ipsum dolor sit amet, consectetur"
          title="Top Events & Shows"
          textAlign="left"
        /> */}
      </Box>

      <div className={`${mycss.asSliderContainer} ${mycss.asSliderBox}`}>
        <div className={mycss.asSliderWrapper}>
          <button className={mycss.navBtnLeft} onClick={handlePrev}>
            <KeyboardArrowLeftRoundedIcon />
          </button>

          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Navigation, Autoplay]}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            looploop={true}
            loopFillGroupWithBlank={false}
            spaceBetween={20}
            grabCursor={true}
            // breakpoints={{
            //   320: { slidesPerView: 1 },
            //   480: { slidesPerView: 2, slidesPerGroup: 1 },
            //   768: { slidesPerView: 3, slidesPerGroup: 2 },
            //   1024: { slidesPerView: 3, slidesPerGroup: 2 },
            //   1440: { slidesPerView: 5, slidesPerGroup: 2 },
            // }}
            className={mycss.asSliderSwiper}
          >
            {products.map((product, index) => (
              <SwiperSlide key={index} className={mycss.asSliderSlide}>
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
              </SwiperSlide>
            ))}
          </Swiper>

          <button className={mycss.navBtnRight} onClick={handleNext}>
            <KeyboardArrowRightRoundedIcon />
          </button>
        </div>
      </div>
    </>
  );
}
