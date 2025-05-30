import React from "react";
import { Box, Button, Container, Typography, useMediaQuery, useTheme } from "@mui/material";
import { images } from "../image";

const MainOfferBanner = () => {
  return (
    <Box
      sx={{
        backgroundImage: `url(${images.offerbannerdesk})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: { xs: "300px", md: "350px" },
        borderRadius: "20px",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        position: "relative",
        px: 2,
        mb: 4,
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
          top: 0,
          left: 0,
        }}
      />

      {/* Content */}
      <Container
        sx={{
          position: "relative",
          zIndex: 1,
          color: "white",
          textAlign: { xs: "center", md: "center" },
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{
            fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
            mb: 2,
          }}
        >
          Grab Exclusive Deals on Event<br></br> Tickets Near You
          
        </Typography>
        <Button
          variant="contained"
          color="primary"
          sx={{ borderRadius: "30px", px: 4 }}
        >
          Explore Now
        </Button>
      </Container>
    </Box>
  );
};

export default MainOfferBanner;
