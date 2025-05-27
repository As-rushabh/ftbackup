import React from "react";
import { Box, Typography } from "@mui/material";

const PromoBanner = () => {
  return (
    <Container-fluid>
      <Box
        mt={4}
        sx={{
          backgroundImage:
            "url('https://berglundcenter.live/application/files/7816/8623/0730/events.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: { xs: "200px", md: "300px" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          position: "relative",
        }}
      >
        <Box sx={{ textAlign: "center", zIndex: 2 }}>
          <Typography
            variant="h6"
            sx={{
              background: "linear-gradient(to right, #E91E63, #9C27B0)",
              display: "inline-block",
              px: 2,
              py: 0.5,
              borderRadius: 1,
              fontWeight: 600,
              color: "#fff",
              mb: 1,
            }}
          >
            BOOK, ENTER, ENJOY
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              color: "#FFA726",
              textShadow: "0 0 10px rgba(0,0,0,0.5)",
            }}
          >
            Entertainment Made Easy!
          </Typography>
        </Box>
        <Box
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.4)",
            top: 0,
            left: 0,
          }}
        />
      </Box>
    </Container-fluid>
  );
};

export default PromoBanner;
