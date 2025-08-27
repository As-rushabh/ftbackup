import React, { useRef } from "react";
import {
  Typography,
  Avatar,
  Box,
  Tooltip,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";
import KeyboardArrowLeftRoundedIcon from "@mui/icons-material/KeyboardArrowLeftRounded";
import { useNavigate } from "react-router-dom";
import { generateSlug } from "../../utils/generateSlug";

const CardSlider = ({ title, items = [], type = "artist" }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  // ✅ Different visible slides for artist & organizer
  const visibleSlides =
    type === "organizer" ? (isMobile ? 3 : 6) : isMobile ? 3 : 5;

  const shouldEnableSlider = items.length > visibleSlides;

  const handleClick = (item) => {
    if (type === "artist" && item.ArtistMasterid) {
      navigate(
        `/artist/${item.ArtistMasterid}/${generateSlug(item.ArtistName)}`,
        { state: item }
      );
    }
    if (type === "organizer" && item.OrganizerLoginid) {
      navigate(
        `/organizer/${item.OrganizerLoginid}/${generateSlug(
          item.OrganizerName
        )}`,
        { state: item }
      );
    }
  };

  return (
    <>
      {items?.length > 0 &&
        ((type === "artist" &&
          items.some((item) => item.ArtistImage && item.ArtistName)) ||
          (type === "organizer" &&
            items.some(
              (item) => item.OrganizerPhotopath && item.OrganizerName
            ))) && (
          <Box sx={{ mt: 3, mb: 0, position: "relative" }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              {title}
            </Typography>

            <Swiper
              slidesPerView={visibleSlides}
              spaceBetween={20}
              loop={shouldEnableSlider}
              modules={[Navigation]}
              navigation={
                shouldEnableSlider
                  ? {
                      prevEl: prevRef.current,
                      nextEl: nextRef.current,
                    }
                  : false
              }
              onBeforeInit={(swiper) => {
                if (shouldEnableSlider) {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                }
              }}
              style={{
                maxWidth: 700,
                width: "100%",
                margin: "0px",
                borderRadius: 12,
                overflow: "hidden",
                gap: "10px"
                // paddingBottom: 20,
              }}
            >
              {items
                .filter((item) =>
                  type === "artist"
                    ? item.ArtistImage && item.ArtistName
                    : item.OrganizerPhotopath && item.OrganizerName
                )
                .map((item, i) => (
                  <SwiperSlide key={i} >
                    {type === "artist" ? (
                      // 🎨 Artist Card
                      <Box
                        onClick={() => handleClick(item)}
                        sx={{
                          backdropFilter: "blur(10px)",
                          borderRadius: 4,
                          mx: "auto",
                          mb: 1,
                          width: 120,
                          textAlign: "center",
                          transition: "transform 0.3s ease",
                          cursor: "pointer",
                        }}
                      >
                        <Avatar
                          src={item.ArtistImage}
                          alt={item.ArtistName}
                          sx={{
                            bottom: "-16px",
                            width: 80,
                            height: 80,
                            mx: "auto",
                            border: "1px solid #e7e7e7",
                            transition: "transform 0.3s ease",
                            "&:hover": { transform: "scale(1.1)" },
                          }}
                        />
                        <Tooltip title={item.ArtistName}>
                          <Typography
                            fontWeight={600}
                            fontSize={"13px"}
                            sx={{
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              border: "1px solid #dddddd",
                              padding: "24px 10px 10px 10px",
                              borderRadius: "16px",
                            }}
                          >
                            {item.ArtistName}
                          </Typography>
                        </Tooltip>
                      </Box>
                    ) : (
                      // 🧩 Organizer Card
                      <Box
                        onClick={() => handleClick(item)}
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          borderRadius: 3,
                          overflow: "hidden",
                          border: "1px solid #e0e0e0",
                          backgroundColor: "#fff",
                          cursor: "pointer",
                          boxShadow: "0 2px 6px rgba(0, 0, 0, 0.08)",
                          transition: "all 0.3s ease",
                          transform: "scale(1)",
                          "&:hover": {
                            borderColor: "#d1b3ff",
                          },
                          width: 100, // ✅ Smaller organizer card width
                          mx: "auto",
                           mb:"0px"
                        }}
                      >
                        <Box
                          component="img"
                          src={item.OrganizerPhotopath}
                          alt={item.OrganizerName}
                          sx={{
                            width: "auto",
                            height: "auto",
                            maxWidth: "100%",
                            objectFit: "contain",
                            display: "block",
                            margin: "0 auto",
                            backgroundColor: "#f9ecff",
                            padding: "8px",
                            borderRadius: "8px 8px 0 0",
                          }}
                        />

                        <Tooltip title={item.OrganizerName}>
                          <Typography
                            variant="body2"
                            fontWeight={600}
                            sx={{
                              p: 1,
                              textAlign: "center",
                              width: "100%",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {item.OrganizerName}
                          </Typography>
                        </Tooltip>
                      </Box>
                    )}
                  </SwiperSlide>
                ))}
            </Swiper>

            {/* Navigation Arrows */}
            <Box
              ref={prevRef}
              sx={{
                position: "absolute",
                top: "50%",
                left: -20,
                zIndex: 1,
                cursor: "pointer",
                fontSize: 24,
                color: "#333",
                backgroundColor: "#fff",
                borderRadius: "50%",
                width: 40,
                height: 40,
                display: shouldEnableSlider ? "flex" : "none",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                transform: "translateY(-50%)",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "#eee",
                },
              }}
            >
              <KeyboardArrowLeftRoundedIcon />
            </Box>

            <Box
              ref={nextRef}
              sx={{
                position: "absolute",
                top: "50%",
                right: -20,
                zIndex: 1,
                cursor: "pointer",
                fontSize: 24,
                color: "#333",
                backgroundColor: "#fff",
                borderRadius: "50%",
                width: 40,
                height: 40,
                display: shouldEnableSlider ? "flex" : "none",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                transform: "translateY(-50%)",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "#eee",
                },
              }}
            >
              <KeyboardArrowRightRoundedIcon />
            </Box>
          </Box>
        )}
    </>
  );
};

export default CardSlider;
