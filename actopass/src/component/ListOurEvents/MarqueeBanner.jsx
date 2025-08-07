import React from "react";
import { Box, Typography } from "@mui/material";

const MarqueeBanner = () => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        backgroundColor: "black",
        transform: "rotate(-5deg)",
        py: 1,
        mt: 3,
        mb: 3,
      }}
    >
      <Box
        sx={{
          display: "flex",
          whiteSpace: "nowrap",
          animation: "marquee 15s linear infinite",
        }}
      >
        {[...Array(20)].map((_, i) => (
          <Typography
            key={i}
            sx={{
              color: "white",
              fontWeight: 700,
              fontSize: "1rem",
              mx: 3,
            }}
          >
            GROW WITH FASTTICKET!!
          </Typography>
        ))}
      </Box>

      {/* Keyframes inside a style tag */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>
    </Box>
  );
};

export default MarqueeBanner;
