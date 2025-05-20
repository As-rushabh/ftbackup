// // src/components/Slider.jsx
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay } from 'swiper/modules';
// import { useRef } from 'react';
// import styles from './ArtistSlider.module.css';
// import 'swiper/css';
// import 'swiper/css/autoplay';
// import { images } from '../image';
// import { Container } from '@mui/material';

// const slides = [
//   { id: 1, name: 'Card 1', occupation: 'Singer', img: images.a01 },
//   { id: 2, name: 'Card 2', occupation: 'Singer', img: images.a01 },
//   { id: 3, name: 'Card 3', occupation: 'Singer', img: images.a01 },
//   { id: 1, name: 'Card 1', occupation: 'Singer', img: images.a04 },
//   { id: 2, name: 'Card 2', occupation: 'Singer', img: images.a05 },
//   { id: 3, name: 'Card 3', occupation: 'Singer', img: images.a02 },
//   { id: 1, name: 'Card 1', occupation: 'Singer', img: images.a03 },
//   { id: 2, name: 'Card 2', occupation: 'Singer', img: images.a04 },
//   { id: 3, name: 'Card 3', occupation: 'Singer', img: images.a05 },
// ];

// const ArtistSlider = () => {
//   const swiperRef = useRef();

//   return (
//     <Container>
//     <Swiper
//       modules={[Autoplay]}
//       slidesPerView={4}
//       spaceBetween={30}
//       autoplay={{ delay: 2500, disableOnInteraction: false }}
//       onSwiper={(swiper) => (swiperRef.current = swiper)}
//       breakpoints={{
//           320: { slidesPerView: 2 },
//           480: { slidesPerView: 2 },
//           768: { slidesPerView: 3 },
//           990: { slidesPerView: 3 },
//           1024: { slidesPerView: 3 },
//           1280: { slidesPerView: 4 },
//           1440: { slidesPerView: 5 },
//         }}
//     >
//       {slides.map((slide) => (
//         <SwiperSlide key={slide.id}>
//           <div
//             className={styles.flipCard}
//             onMouseEnter={() => swiperRef.current?.autoplay.stop()}
//             onMouseLeave={() => swiperRef.current?.autoplay.start()}
//           >
//             <div className={styles.flipCardInner}>
//               <div className={styles.flipCardFront}>
//                 <img src={slide.img} alt={slide.name} />
//               </div>
//               <div className={styles.flipCardBack}>
//                 <h2>{slide.name}</h2>
//                 <h4>{slide.occupation}</h4>
//                 <button>View More</button>
//               </div>
//             </div>
//           </div>
//         </SwiperSlide>
//       ))}
//     </Swiper>
//     </Container>
//   );
// };

// export default ArtistSlider;

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { useRef } from 'react';
import styles from './ArtistSlider.module.css';
import 'swiper/css';
import 'swiper/css/autoplay';
import { images } from '../image';
import { Container } from '@mui/material';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';

const slides = [
  { id: 1, name: 'Artist Name', occupation: 'Singer', img: images.a01 },
  { id: 2, name: 'Artist Name', occupation: 'Singer', img: images.a04 },
  { id: 3, name: 'Artist Name', occupation: 'Singer', img: images.a05 },
  { id: 4, name: 'Artist Name', occupation: 'Singer', img: images.a02 },
  { id: 5, name: 'Artist Name', occupation: 'Singer', img: images.a03 },
  { id: 6, name: 'Artist Name', occupation: 'Singer', img: images.a04 },
  { id: 7, name: 'Artist Name', occupation: 'Singer', img: images.a05 },
  { id: 8, name: 'Artist Name', occupation: 'Singer', img: images.a01 },
  { id: 9, name: 'Artist Name', occupation: 'Singer', img: images.a04 },
  { id: 10, name: 'Artist Name', occupation: 'Singer', img: images.a05 },
];

const ArtistSlider = () => {
  const swiperRef = useRef();

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    
    <Container className={styles.sliderContainer}>
      <div className={styles.sliderWrapper}>
        <button className={styles.navBtnLeft} onClick={handlePrev}>
          <KeyboardArrowLeftRoundedIcon />
        </button>

        <Swiper
          modules={[Autoplay]}
          loop={true}
          spaceBetween={30}
          slidesPerGroupAuto={true}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          slidesPerView={5}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          centeredSlides={true}
          breakpoints={{
            320: { slidesPerView: 2, slidesPerGroup: 2 },
            480: { slidesPerView: 2, slidesPerGroup: 2 },
            768: { slidesPerView: 3, slidesPerGroup: 3 },
            1024: { slidesPerView: 4, slidesPerGroup: 4 },
            1440: { slidesPerView: 5, slidesPerGroup: 5 },
          }}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={`${slide.id}-${index}`}>
              <div
                className={styles.flipCard}
                onMouseEnter={() => swiperRef.current?.autoplay.stop()}
                onMouseLeave={() => swiperRef.current?.autoplay.start()}
              >
                <div className={styles.flipCardInner}>
                  <div className={styles.flipCardFront}>
                    <img src={slide.img} alt={slide.name} />
                  </div>
                  <div className={styles.flipCardBack}>
                    <h2>{slide.name}</h2>
                    <h4>{slide.occupation}</h4>
                    <button>View More</button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button className={styles.navBtnRight} onClick={handleNext}>
          <KeyboardArrowRightRoundedIcon/>
        </button>
      </div>
    </Container>
  );
};

export default ArtistSlider;

