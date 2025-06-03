import React from "react";
import { Box, Button, Container, Typography, useMediaQuery, useTheme } from "@mui/material";
import { images } from "../image";

const MainOfferBanner = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <Container maxWidth="lg">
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
          borderRadius: "15px",
        }}
      >
        <Box
          sx={{
            // flex: 1,
            // bgcolor: 'rgba(0, 0, 0, 0.7)',
            //   display: 'flex',
            //   justifyContent: 'flexStart',
            //   alignItems: 'center',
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
    // <Box
    //   sx={{
    //     backgroundImage: `url(${images.offerbannerdesk})`,
    //     backgroundSize: "cover",
    //     backgroundPosition: "center",
    //     height: { xs: "300px", md: "350px" },
    //     borderRadius: "20px",
    //     overflow: "hidden",
    //     display: "flex",
    //     alignItems: "center",
    //     position: "relative",
    //     px: 2,
    //     mb: 4,
    //   }}
    // >
    //   {/* Overlay */}
    //   <Box
    //     sx={{
    //       position: "absolute",
    //       width: "100%",
    //       height: "100%",
    //       backgroundColor: "rgba(0,0,0,0.5)",
    //       top: 0,
    //       left: 0,
    //     }}
    //   />

    //   {/* Content */}
    //   <Container
    //     sx={{
    //       position: "relative",
    //       zIndex: 1,
    //       color: "white",
    //       textAlign: { xs: "center", md: "center" },
    //     }}
    //   >
    //     <Typography
    //       variant="h4"
    //       fontWeight="bold"
    //       sx={{
    //         fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
    //         mb: 2,
    //       }}
    //     >
    //       Grab Exclusive Deals on Event<br></br> Tickets Near You

    //     </Typography>
    //     <Button
    //       variant="contained"
    //       color="primary"
    //       sx={{ borderRadius: "30px", px: 4 }}
    //     >
    //       Explore Now
    //     </Button>
    //   </Container>
    // </Box>
  );
};

export default MainOfferBanner;
