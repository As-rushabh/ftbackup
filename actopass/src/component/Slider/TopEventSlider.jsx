
import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import { Navigation, Autoplay } from 'swiper/modules';

import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';
import { Box, Container } from '@mui/material';

import mycss from './TopEventSlider.module.css';
import { images } from '../image'; // Make sure your image paths are correctly set
import FancyHeading from '../Services/FancyHeading';

const products = [
  { image: images.acto15, name: "Daniel Johnson", price: "$49.99" },
  { image: images.acto16, name: "Emma Watson", price: "$39.99" },
  { image: images.acto17, name: "Olivia Smith", price: "$59.99" },
  { image: images.acto18, name: "James Brown", price: "$29.99" },
  { image: images.acto19, name: "Sophia Lee", price: "$69.99" },
  { image: images.acto15, name: "Liam Davis", price: "$45.00" },
  { image: images.acto16, name: "Ava Wilson", price: "$32.50" },
  { image: images.acto17, name: "Noah Thomas", price: "$52.00" },
  { image: images.acto18, name: "Isabella White", price: "$41.75" },
  { image: images.acto19, name: "Mason Green", price: "$60.99" },
  { image: images.acto17, name: "Mia Harris", price: "$38.25" },
  { image: images.acto15, name: "Liam Davis", price: "$45.00" },
  { image: images.acto15, name: "Liam Davis", price: "$45.00" },
  { image: images.acto16, name: "Ava Wilson", price: "$32.50" },
  { image: images.acto17, name: "Noah Thomas", price: "$52.00" },
];

export default function ActopassProducts() {
  const swiperRef = useRef();

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <Container sx={{ pt: 2 }}>
      <Box>
        <FancyHeading sx={{ textAlign: 'left' }}
          subtitle="Lorem ipsum dolor sit amet, consectetur"
          title="Top Events & Shows"
          textAlign="left"
        />
      </Box>
      <div className={`${mycss['as-slider-container']} ${mycss['as-slider-box']}`}>
        <div className={mycss['as-slider-wrapper']}>
          <button className={mycss['navBtnLeft']} onClick={handlePrev}>
            <KeyboardArrowLeftRoundedIcon />
          </button>

          <Swiper
            loop={true}
            spaceBetween={30}
            // autoplay={{ delay: 4000, disableOnInteraction: false }}
            centeredSlides={true}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            // modules={[Navigation, Autoplay]}

            className={mycss['as-slider-swiper']}
            breakpoints={{
              320: { slidesPerView: 1, slidesPerGroup: 1 },
              480: { slidesPerView: 2, slidesPerGroup: 2 },
              768: { slidesPerView: 3, slidesPerGroup: 2 },
              1024: { slidesPerView: 4, slidesPerGroup: 3 },
              1280: { slidesPerView: 5, slidesPerGroup: 3 },
              1440: { slidesPerView: 5, slidesPerGroup: 5 },
            }}
          >
            {products.map((product, index) => (
              <SwiperSlide key={index} className={mycss['as-slider-slide']}>
                <div className={mycss['as-product-card']}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className={mycss['as-product-image']}
                  />
                  <div className={mycss['as-overlay']}>
                    <div className={mycss['as-text-info']}>
                      <h3>{product.name}</h3>
                      <p>{product.price}</p>
                    </div>
                    <div className={mycss['as-arrow']}>
                      <ArrowCircleRightIcon />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button className={mycss['navBtnRight']} onClick={handleNext}>
            <KeyboardArrowRightRoundedIcon />
          </button>
        </div>
      </div>
    </Container>
  );
}
