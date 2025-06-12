import React from "react";
import PropTypes from "prop-types";
import {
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
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  },
  media: {
    width: "100%",
    objectFit: "cover",
    display: "block",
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

const MediaItem = ({ item, isMobile }) => {
  const height = isMobile ? "250px" : "400px";

  return item.Event_FileType === "Image" ? (
    <img
      src={item.Event_FilePath}
      alt="venue media"
      style={{ ...styles.media, height }}
      onError={(e) => {
        e.target.src = FALLBACK_IMAGE;
      }}
    />
  ) : (
    <video
      src={item.Event_FilePath}
      autoPlay
      muted
      loop
      controls
      playsInline
      style={{ ...styles.media, height }}
      onError={(e) => {
        e.target.src = FALLBACK_VIDEO;
      }}
    />
  );
};

MediaItem.propTypes = {
  item: PropTypes.object.isRequired,
  isMobile: PropTypes.bool.isRequired,
};

const EventAccordion = ({ EventAddress, MapUrl, media = [] }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Accordion defaultExpanded sx={styles.accordion}>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={styles.accordionSummary}
      >
        <Typography fontWeight={700} variant="h6">
          Venue Location
        </Typography>
      </AccordionSummary>

      <AccordionDetails sx={{ px: 0 }}>
        {/* Layout slider */}
        {media.length > 0 && (
          <Box sx={{ mb: 4 }}>
            <Typography fontWeight={600} variant="subtitle1" sx={{ mb: 2 }}>
              Venue Layout
            </Typography>
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000 }}
              loop
              spaceBetween={20}
              slidesPerView={1}
              style={styles.swiper}
            >
              {media.map((item) => (
                <SwiperSlide key={item.EventMaster_Venu_multipleImageid}>
                  <MediaItem item={item} isMobile={isMobile} />
                </SwiperSlide>
              ))}
            </Swiper>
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

        {/* Google Map iframe */}

        {MapUrl && MapUrl.includes("https://www.google.com/maps/embed") ? ( 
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
        )}
      </AccordionDetails>
    </Accordion>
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
