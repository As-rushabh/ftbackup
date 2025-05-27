import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
  Box,
  Typography,
  Tooltip,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const EventAccordion = ({ EventAddress, MapUrl }) => {
  return (
    <Accordion
      defaultExpanded
      sx={{
        border: "none",
        boxShadow: "0",
        borderRadius: 2,
        padding: 0,
        "&::before": {
          display: "none",
        },
        width: "100%"
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{
          border: "none",
          boxShadow: "0",
          borderRadius: 2,
          "&::before": {
            display: "none",
          },
          px: 0,
        }}
      >
        <Typography fontWeight={600} variant="h6">Venue Location</Typography>
      </AccordionSummary>

      <AccordionDetails>
        {/* Check if MapUrl is available */}

        {/* Tag-style Venue Info */}
        <Paper
          elevation={0}
          sx={{
            border: "1px solid #e0b3ff",
            backgroundColor: "#f7e8ff",
            borderRadius: 2,
            px: 2,
            py: 2,
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          {/* Icon Column */}
          <Box
            sx={{
              backgroundColor: "#e0b3ff",
              px: 2,
              py: 1,
              borderRadius: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              minWidth: 100,
            }}
          >
            <LocationOnIcon color="secondary" />
            <Typography variant="body2" fontWeight={600}>
              Venue
            </Typography>
            <Typography variant="body2">Location</Typography>
          </Box>

          {/* Text + Link for Venue Address */}
          <Box>
            <Tooltip title={EventAddress} placement="top" arrow>
              <Typography variant="body2"  sx={{ maxWidth: 300 }}>
                {EventAddress}
              </Typography>
            </Tooltip>
            <Typography
              variant="body2"
              color="primary"
              fontWeight={500}
              sx={{ mt: 0.5, cursor: "pointer" }}
            >
              <a
                href={`https://www.google.com/maps/search/?q=${encodeURIComponent(
                  EventAddress
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                Find Us on the Map
              </a>
            </Typography>
          </Box>
        </Paper>
        {MapUrl ? (
          <>
            {/* Map Embed */}
            <Box mt={3}>
              <iframe
                title={EventAddress || "Event Location"}
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: 16 }}
                loading="lazy"
                allowFullScreen
                src={MapUrl}
              />
            </Box>
          </>
        ) : (
          // Display message if MapUrl is not available
          <Typography
            variant="body2"
            mt={2}
            color="text.secondary"
            textAlign="center"
          >
            Map not available
          </Typography>
        )}
      </AccordionDetails>
    </Accordion>
  );
};

export default EventAccordion;
