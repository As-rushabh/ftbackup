// import React, { useRef } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/autoplay';
// import { Navigation, Autoplay } from 'swiper/modules';
// import ArrowCircleRightIcon from '@mui/icons-material/ArrowCircleRight';
// import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
// import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';
// import { Box, Container } from '@mui/material';

// import mycss from './TopEventSlider.module.css';
// import { images } from '../image'; 
// import FancyHeading from '../Services/FancyHeading';

// const products = [
//   { image: images.newsizeimg, name: "Liam Davis", price: "$45.00" },
//   { image: images.newsizeimg, name: "Ava Wilson", price: "$32.50" },
//   { image: images.newsizeimg, name: "Noah Thomas", price: "$52.00" },
//   { image: images.newsizeimg, name: "Isabella White", price: "$41.75" },
//   { image: images.newsizeimg, name: "Mason Green", price: "$60.99" },
//   { image: images.newsizeimg, name: "Mia Harris", price: "$38.25" },
//   { image: images.newsizeimg, name: "Liam Davis", price: "$45.00" },
//   { image: images.newsizeimg, name: "Liam Davis", price: "$45.00" },
//   { image: images.newsizeimg, name: "Ava Wilson", price: "$32.50" },
//   { image: images.newimagetwo, name: "Noah Thomas", price: "$52.00" },
// ];

// export default function ActopassProducts() {
//   const swiperRef = useRef();

//   const handlePrev = () => {
//     swiperRef.current?.slidePrev();
//   };

//   const handleNext = () => {
//     swiperRef.current?.slideNext();
//   };

//   return (
//     <Container maxWidth="xl" sx={{ mt: 6, mb: 0, p: 0 }}>
//       <Box>
//         <FancyHeading sx={{ textAlign: 'left' }}
//           subtitle="Lorem ipsum dolor sit amet, consectetur"
//           title="Top Events & Shows"
//           textAlign="left"
//         />
//       </Box>
//       <div className={`${mycss['as-slider-container']} ${mycss['as-slider-box']}`}>
//         <div className={mycss['as-slider-wrapper']}>
//           <button className={mycss['navBtnLeft']} onClick={handlePrev}>
//             <KeyboardArrowLeftRoundedIcon />
//           </button>

//           <Swiper
//             loop={true}
//             spaceBetween={20}
//             autoplay={{ delay: 4000, disableOnInteraction: false }}
//             centeredSlides={false}
//             // loopAdditionalSlides={products.length}
//             onSwiper={(swiper) => (swiperRef.current = swiper)}
//             modules={[Navigation, Autoplay]}
//             grabCursor={true}
//             className={mycss['as-slider-swiper']}
//             breakpoints={{
//               320: { slidesPerView: 1, slidesPerGroup: 1 },
//               480: { slidesPerView: 2, slidesPerGroup: 2 },
//               768: { slidesPerView: 3, slidesPerGroup: 3 },
//               1024: { slidesPerView: 4, slidesPerGroup: 4 },
//               1280: { slidesPerView: 4, slidesPerGroup: 4 },
//               1440: { slidesPerView: 5, slidesPerGroup: 5 },
//             }}
//           >
//             {products.map((product, index) => (
//               <SwiperSlide key={index} className={mycss['as-slider-slide']}>
//                 <div className={mycss['as-product-card']}>
//                   <img
//                     src={product.image}
//                     alt={product.name}
//                     className={mycss['as-product-image']}
//                   />
//                   <div className={mycss['as-overlay']}>
//                     <div className={mycss['as-text-info']}>
//                       <h3>{product.name}</h3>
//                       <p>{product.price}</p>
//                     </div>
//                     <div className={mycss['as-arrow']}>
//                       <ArrowCircleRightIcon />
//                     </div>
//                   </div>
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>

//           <button className={mycss['navBtnRight']} onClick={handleNext}>
//             <KeyboardArrowRightRoundedIcon />
//           </button>
//         </div>
//       </div>
//     </Container>
//   );
// }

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
import { images } from '../image'; 
import FancyHeading from '../Services/FancyHeading';
import Events from '../Eventsection/Events';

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
  { image: images.newimagetwo, name: "Noah Thomas", price: "$52.00" }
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
                breakpoints={{
                  320: { slidesPerView: 1 },
                  480: { slidesPerView: 2, slidesPerGroup: 1 },
                  768: { slidesPerView: 3, slidesPerGroup: 2 },
                  1024: { slidesPerView: 3, slidesPerGroup: 2 },
                  1440: { slidesPerView: 5, slidesPerGroup: 2 },
                }}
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