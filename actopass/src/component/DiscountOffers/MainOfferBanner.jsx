import React from "react";
import { Box, Button, Container, Typography, useMediaQuery, useTheme } from "@mui/material";
import { images } from "../image";

const MainOfferBanner = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <Container maxWidth="xxl">
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          minHeight: "auto",
          backgroundImage: `url(${
            isMobile ? images.mainbannervendormobile : images.mainbannervendor
          })`, // You can change this
          backgroundSize: "cover",
          backgroundPosition: "center",
          overflow: "hidden",
          backgroundRepeat: "no-repeat",
          // boxShadow: 3,
          pt: 3,
          pb: 0,
          mb: 3,
          mt:3,
          borderRadius: "15px",
        }}
      >
        <Box
          sx={{
            width: "100% !important",
            pt: 12,
            pb: 12,
            textAlign: "center",
            position: "relative",
            // bottom: -40,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "#000",
              maxWidth: 1000,
              margin: "0 auto",
              fontWeight: 600,
              background: "#ffffffb0",
              width: "maxContent",
              padding: "5px 20px",
              borderRadius: "25px",
            }}
          >
            Grab Exclusive Deals on Event Tickets Near You
          </Typography>
          <Button variant="contained" color="primary" sx={{ borderRadius: "30px", px: 4, mt: 2 }}> Explore Now </Button>
        </Box>
      </Box>
    </Container>
 
  );
};

export default MainOfferBanner;
