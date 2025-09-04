import React, { useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
  Box,
  Typography,
  Tooltip,
  useTheme,
  useMediaQuery,
  Button,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import PropTypes from "prop-types";
import { images } from "../image";

// Constants
const FALLBACK_IMAGE =
  "https://via.placeholder.com/800x400?text=Media+Not+Found";
const FALLBACK_VIDEO = "fallback-video-url.mp4";

// Styles
const styles = {
  accordion: {
    border: "none",
    boxShadow: "none",
    width: "100%",
    "&::before": { display: "none" },
  },
  accordionSummary: {
    px: 0,
    "&::before": { display: "none" },
  },
  
  swiper: {
    maxWidth: 800,
    width: "100%",
    borderRadius: 2,
    overflow: "hidden",
    // boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  },
  media: {
    width: "100%",
    objectFit: "contain",
    display: "block",
    objectPosition: "center center",
  },
  venuePaper: {
    border: "1px solid #e0b3ff",
    backgroundColor: "#f9ecff",
    borderRadius: 3,
    px: 3,
    py: 2.5,
    display: "flex",
    alignItems: "center",
    gap: 3,
    flexWrap: "wrap",
  },
  locationBox: {
    backgroundColor: "#e0b3ff",
    px: 2,
    py: 1,
    borderRadius: 2,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minWidth: 100,
  },
  mapIframe: {
    border: 0,
    borderRadius: 16,
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
};

const MediaItem = ({ item, isMobile, onClickMedia }) => {
  const sharedStyles = {
    width: "99%",
    height: "auto",
    maxHeight: isMobile ? "250px" : "500px",
    objectFit: "contain",
    borderRadius: 12,
    aspectRatio: "16 / 9",
    backgroundColor: "#f5f5f5",
    cursor: "zoom-in",
    border: "1px solid rgb(224, 179, 255)",
  };

  return item.Event_FileType === "Image" ? (
    <img
      src={item.Event_FilePath || images.nofound}
      alt="venue media"
      style={sharedStyles}
      onClick={() => onClickMedia({ type: "Image", src: item.Event_FilePath })}
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = images.nofound;
      }}
    />
  ) : (
    <video
      src={item.Event_FilePath || images.nofound}
      autoPlay
      muted
      loop
      controls
      playsInline
      style={{ ...sharedStyles, backgroundColor: "#000" }}
      onClick={(e) => {
        e.target.play();
        onClickMedia({ type: "Video", src: item.Event_FilePath });
      }}
      // onClick={() => onClickMedia({ type: "Video", src: item.Event_FilePath })}
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = images.nofound;
      }}
    />
  );
};

MediaItem.propTypes = {
  item: PropTypes.object.isRequired,
  isMobile: PropTypes.bool.isRequired,
  onClickMedia: PropTypes.func.isRequired,
};

const EventAccordion = ({ EventAddress, MapUrl, media = [] }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const swiperRef = useRef(null);
  const [zoomedMedia, setZoomedMedia] = useState(null);

  const handleMediaClick = (media) => {
    setZoomedMedia(media);
  };

  const handleCloseZoom = () => {
    setZoomedMedia(null);
  };

  return (
    <>
      <Accordion
        defaultExpanded
        sx={styles.accordion}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          sx={{
            ...styles.accordionSummary,
            minHeight: "auto !important", // Remove default min-height
            "&.Mui-expanded": {
              minHeight: "auto !important", // Even when expanded
            },
            "& .MuiAccordionSummary-content": {
              margin: 0, // Remove extra content margin
            },
          }}
        >
          <Typography fontWeight={600} variant="h6" sx={{ m: 0, p: 0 }}>
            Venue Location
          </Typography>
        </AccordionSummary>

        <AccordionDetails sx={{ px: 0 }} m={0}>
          {/* Media Slider */}
          {media.length > 0 && (
            <Box
              sx={{
                mb: 4,
              }}
            >
              <Typography fontWeight={600} variant="subtitle1" sx={{ mb: 2 }}>
                Venue Layout
              </Typography>
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                // navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 8000, disableOnInteraction: false }}
                loop
                spaceBetween={20}
                slidesPerView={1}
                style={{
                  ...styles.swiper,
                }}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
                onMouseLeave={() => swiperRef.current?.autoplay?.start()}
              >
                {media.map((item) => (
                  <SwiperSlide key={item.EventMaster_Venu_multipleImageid}>
                    <MediaItem
                      item={item}
                      isMobile={isMobile}
                      onClickMedia={handleMediaClick}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
              {/* Swiper Navigation Arrows */}
            </Box>
          )}

          {/* Venue Info */}
          <Paper elevation={2} sx={styles.venuePaper}>
            <Box sx={styles.locationBox}>
              <LocationOnIcon color="secondary" />
              <Typography variant="body2" fontWeight={600}>
                Venue
              </Typography>
              <Typography variant="caption">Location</Typography>
            </Box>

            <Box sx={{ flex: 1 }}>
              <Tooltip title={EventAddress} placement="top" arrow>
                <Typography variant="body2" sx={{ maxWidth: 400 }}>
                  {EventAddress}
                </Typography>
              </Tooltip>

              {EventAddress && (
                <Button
                  href={`https://www.google.com/maps/search/?q=${encodeURIComponent(
                    EventAddress
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="text"
                  size="small"
                  sx={{ mt: 1 }}
                >
                  Find Us on the Map
                </Button>
              )}
            </Box>
          </Paper>

          {/* Google Map */}
          {/* {MapUrl && MapUrl.includes("https://www.google.com/maps/embed") ? (
            <Box mt={4}>
              <iframe
                title={EventAddress || "Event Location"}
                width="100%"
                height="300"
                style={styles.mapIframe}
                loading="lazy"
                allowFullScreen
                src={MapUrl}
                referrerPolicy="no-referrer-when-downgrade"
                onError={(e) => {
                  console.error("Invalid map URL:", MapUrl);
                  e.target.style.display = "none";
                }}
              />
            </Box>
          ) : (
            <Typography
              variant="body2"
              mt={2}
              color="text.secondary"
              textAlign="center"
            >
              Map not available or URL invalid
            </Typography>
          )} */}
        </AccordionDetails>
      </Accordion>

      {/* Zoom Dialog */}
      <Dialog
        open={!!zoomedMedia}
        onClose={handleCloseZoom}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            position: "relative",
            backgroundColor: "transparent",
            boxShadow: "none",
          },
        }}
      >
        <IconButton
          onClick={handleCloseZoom}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            color: "#fff",
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: 10,
            "&:hover": {
              backgroundColor: "rgba(0,0,0,0.7)",
            },
          }}
        >
          <CloseIcon />
        </IconButton>

        <DialogContent
          sx={{
            p: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0, 0, 0, 0.85)",
          }}
        >
          {zoomedMedia &&
            (zoomedMedia.type === "Image" ? (
              <img
                src={zoomedMedia.src || images.nofound}
                alt="Zoomedmedia"
                style={{
                  width: "100%",
                  height: "auto",
                  maxHeight: "80vh",
                  objectFit: "contain",
                }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = images.nofound;
                }}
              />
            ) : (
              <video
                src={zoomedMedia.src || images.nofound}
                controls
                autoPlay
                style={{
                  width: "100%",
                  height: "auto",
                  maxHeight: "80vh",
                  objectFit: "contain",
                }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = images.nofound;
                }}
              />
            ))}
        </DialogContent>
      </Dialog>
    </>
  );
};

EventAccordion.propTypes = {
  EventAddress: PropTypes.string,
  MapUrl: PropTypes.string,
  media: PropTypes.arrayOf(
    PropTypes.shape({
      EventMaster_Venu_multipleImageid: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number,
      ]).isRequired,
      Event_FileType: PropTypes.string.isRequired,
      Event_FilePath: PropTypes.string.isRequired,
    })
  ),
};

EventAccordion.defaultProps = {
  media: [],
};

export default EventAccordion;
