import React from "react";
import { Box, Typography, Paper } from "@mui/material";

const MapEmbed = () => {
  return (
    <Box
      sx={{
        height: "340px",
        position: "relative",
        overflow: "hidden",
        borderRadius: 2,
        boxShadow: 3,
        mb: 2,
      }}
    >
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.2090814487515!2d72.804293876002!3d21.22355608105808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04eb45bc8a43b%3A0xf88371af1c17173a!2sActoScript!5e0!3m2!1sen!2sin!4v1744366473583!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{
          border: 0,
          position: "absolute",
          top: 0,
          left: 0,
        }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </Box>
  );
};

export default MapEmbed;
