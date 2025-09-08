import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import { Typography, Box, IconButton, Skeleton } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import EventHeading from "../Eventsection/EventHeading";
import { useGetartistQuery } from "../../Redux/Apislice/Artist";
import { images } from "../image";
import { generateSlug } from "../../utils/generateSlug";
import Lottie from "lottie-react";
const artist1 = "Meet the Popular Artists You Love";
const artist2 = "Popular";
const artist3 = "Artists";

export default function Artistslider() {
  const swiperRef = useRef(null);
  const isFetchingRef = useRef(false);
  const [pageIndex, setPageIndex] = useState(1);
  const [limit] = useState(10);
  const [artistList, setArtistList] = useState([]);
  const [hasFetchedAll, setHasFetchedAll] = useState(false);
  const [processedList, setProcessedList] = useState([]);
  const { data, isLoading, error } = useGetartistQuery({
    page: pageIndex,
    limit,
  });

  const fetchedArtists = data?.Artists || [];

  const hasMore = useMemo(
    () => fetchedArtists.length === limit,
    [fetchedArtists]
  );

  useEffect(() => {
    if (!fetchedArtists || fetchedArtists.length === 0) return;

    setArtistList((prev) => {
      const merged =
        pageIndex === 1 ? fetchedArtists : [...prev, ...fetchedArtists];
      const unique = Array.from(
        new Map(merged.map((a) => [a.ArtistMasterid, a])).values()
      );
      return unique;
    });

    if (fetchedArtists.length < limit) {
      setHasFetchedAll(true);
    }

    isFetchingRef.current = false;
  }, [fetchedArtists]);

  const handleNext = () => {
    const swiper = swiperRef.current?.swiper;
    if (!swiper) return;

    const isLastSlide = swiper.activeIndex === artistList.length - 1;

    if (isLastSlide && hasMore && !isFetchingRef.current) {
      isFetchingRef.current = true;
      setPageIndex((prev) => prev + 1);
    } else if (isLastSlide && !hasMore) {
      setPageIndex(1);
      setArtistList([]);
    } else {
      swiper.slideNext();
    }
  };

  const handlePrev = () => {
    swiperRef.current?.swiper?.slidePrev();
  };
  const isValidImage = (url) =>
    typeof url === "string" && /\.(jpg|jpeg|png|webp|gif)$/i.test(url);

  const isJsonFile = (url) =>
    typeof url === "string" && url.toLowerCase().endsWith(".json");

  async function fetchLotties(newArtists) {
    const updated = await Promise.all(
      newArtists.map(async (a) => {
        if (isJsonFile(a.ArtistImage)) {
          try {
            const res = await fetch(
              `/gateway/artist-json?filePath=${encodeURIComponent(
                a.ArtistImage
              )}`
            );
            if (!res.ok) return a;
            return { ...a, lottieData: await res.json() };
          } catch {
            return a;
          }
        }
        return a;
      })
    );
    setProcessedList((prev) => [...prev, ...updated]);
  }

  useEffect(() => {
    if (fetchedArtists.length) {
      fetchLotties(fetchedArtists);
    }
  }, [fetchedArtists]);
  useEffect(() => {
    if (isFetchingRef.current) {
      swiperRef.current?.swiper?.autoplay.stop();
    } else {
      swiperRef.current?.swiper?.autoplay.start();
    }
  }, [isFetchingRef.current]);

  return (
    <>
      <Box sx={{ mt: { xs: 4, md: 8 }, mb: { xs: 4, md: 8 } }}>
        <EventHeading artist1={artist1} artist2={artist2} artist3={artist3} />
        <Box position="relative" sx={{ mt: 3, mb: 5 }}>
          <IconButton
            aria-label="Previous slide"
            onClick={handlePrev}
            sx={{
              position: "absolute",
              top: { xs: "40%", sm: "50%", md: "50%" },
              left: { xs: "0px", sm: "20px", md: "40px" },
              zIndex: 2,
              transform: "translateY(-50%)",
              backgroundColor: "rgba(255, 255, 255, 0.5)",
              color: "black",
              "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.7)" },
            }}
          >
            <FaChevronLeft />
          </IconButton>

          <IconButton
            onClick={handleNext}
            aria-label="Next slide"
            sx={{
              position: "absolute",
              top: { xs: "40%", sm: "50%", md: "50%" },
              right: { xs: "0px", sm: "20px", md: "40px" },
              zIndex: 2,
              transform: "translateY(-50%)",
              backgroundColor: "rgba(255, 255, 255, 0.5)",
              color: "black",
              "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.7)" },
            }}
          >
            <FaChevronRight />
          </IconButton>

          <Swiper
            ref={swiperRef}
            modules={[Navigation, Autoplay]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={hasFetchedAll}
            spaceBetween={20}
            slidesPerView={5}
            breakpoints={{
              0: { slidesPerView: 2 },
              600: { slidesPerView: 3 },
              900: { slidesPerView: 4 },
              1200: { slidesPerView: 5 },
            }}
            onSlideChange={({ activeIndex }) => {
              const remaining = artistList.length - activeIndex;

              if (remaining <= 5 && !hasFetchedAll && !isFetchingRef.current) {
                isFetchingRef.current = true;
                setPageIndex((prev) => prev + 1);
              }
            }}
          >
            {isLoading
              ? Array.from({ length: 5 }).map((_, index) => (
                  <SwiperSlide key={index}>
                    <Box textAlign="center">
                      <Box
                        sx={{
                          width: 200,
                          height: 200,
                          margin: "0 auto",
                          borderRadius: "50%",
                          overflow: "hidden",
                        }}
                      >
                        <Skeleton
                          variant="circular"
                          width={200}
                          height={200}
                          animation="wave"
                        />
                      </Box>
                      <Skeleton
                        width="60%"
                        height={24}
                        sx={{ margin: "8px auto" }}
                      />
                    </Box>
                  </SwiperSlide>
                ))
              : processedList.map((artist) => (
                  <SwiperSlide key={artist.ArtistMasterid}>
                    <Box textAlign="center">
                      <Link
                        to={`/artist/${artist.ArtistMasterid}/${generateSlug(
                          artist.ArtistName
                        )}`}
                        aria-label={`View artist ${artist.ArtistName}`}
                        style={{ textDecoration: "none", color: "inherit" }}
                      >
                        <Box
                          sx={{
                            width: { xs: "160px", sm: "180px", md: "200px" },
                            height: { xs: "160px", sm: "180px", md: "200px" },
                            margin: "0 auto",
                            borderRadius: "50%",
                            overflow: "hidden",
                            cursor: "pointer",
                            transition: "transform 0.3s ease",
                            "&:hover": { transform: "scale(1.01)" },
                          }}
                        >
                          {isJsonFile(artist.ArtistImage) ? (
                            artist.lottieData ? (
                              <Lottie
                                animationData={artist.lottieData}
                                loop
                                style={{ width: "100%", height: "100%" }}
                              />
                            ) : (
                              <Skeleton
                                variant="circular"
                                width="100%"
                                height="100%"
                                animation="wave"
                              />
                            )
                          ) : (
                            <img
                              src={artist.ArtistImage || images.nofound}
                              alt={artist.ArtistName}
                              width="300"
                              height="300"
                              loading="lazy"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = images.nofound;
                              }}
                            />
                          )}
                        </Box>
                      </Link>
                      <Typography mt={1} fontSize="0.9rem">
                        {artist.ArtistName}
                      </Typography>
                    </Box>
                  </SwiperSlide>
                ))}
          </Swiper>
          {/* No Artist Found Fallback */}
          {!isLoading && artistList.length === 0 && !error && (
            <Box textAlign="center" mt={3}>
              <Box
                component="img"
                src={images.nofound}
                alt="No Artists Found"
                sx={{ width: "100%", maxWidth: 300, margin: "0 auto" }}
              />
              <Typography variant="body1" color="error.main" mt={2}>
                No artists found at the moment. Please check back later!
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    </>
  );
}
