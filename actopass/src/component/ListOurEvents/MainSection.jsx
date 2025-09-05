import React from "react";
import {
  Box,
  Typography,
  Button,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import listbg from "/src/images/ListOurEvents/back.webp";
import listbgMobile from "/src/images/ListOurEvents/back_mobile.webp";
import leftimage from "/src/images/ListOurEvents/left_asset.webp";
import rightimage from "/src/images/ListOurEvents/right_asset.webp";
import { Link } from "react-router-dom";
import ArrowAnimation from "/src/component/ListOurEvents/ArrowAnimation.jsx";

const MainSection = ({ onScrollClick }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery("(max-width:768px)");

  return (
    <Box
      sx={{
        pt: 0,
        position: "relative",
        height: isMobile ? "70vh" : "85vh",
        width: "100%",
        backgroundImage: `url(${isMobile ? listbgMobile : listbg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        textAlign: "center",
        color: "#fff",
      }}
    >
      {/* Center Content */}
      <Box sx={{ mt: isMobile ? 5 : 10, px: 2 }}>
        <Typography
          variant={isMobile ? "h5" : "h2"}
          sx={{
            fontWeight: "bold",
            mb: 1,
            color: "#952cfd",
          }}
        >
          SIMPLIFYING EVENTS, <br />
          MAXIMIZING GROWTH
        </Typography>
        <Typography
          variant={isMobile ? "body2" : "h5"}
          sx={{
            mb: isMobile ? 1 : 3,
            color: "black",
          }}
        >
          Boost ticket sales and attendee engagement with FastTicket,
          <br />
          powered by smart AI & seamless UI, <br />
          designed for the india's fastest-growing event economy.
        </Typography>
        <Button
          variant="contained"
          size="large"
          sx={{
            mt: isMobile ? 1 : 4,
            bgcolor: "#000",
            color: "#fff",
            fontWeight: "bold",
            px: 5,
            py: 1.5,
            textTransform: "none",
            borderRadius: 1,
            boxShadow: "7px 7px 0px #aaa",
            transition: "all 0.3s ease",
            "&:hover": {
              bgcolor: "#111",
              boxShadow: "5px 5px 0px #888",
            },
          }}
        >
          Get in Touch
        </Button>
        <Link onClick={onScrollClick} sx={{ position: "absolute", bottom: 20 }}>
          <ArrowAnimation />
        </Link>
      </Box>

      {/* Bottom Left Image */}
      <Box
        component="img"
        src={leftimage}
        alt="Bottom Left"
        sx={{
          position: "absolute",
          bottom: isMobile ? 60 : 20,
          left: isMobile ? -18 : 20,
          width: {
            xs: 150,
            sm: 200,
            md: 250,
            lg: 320,
            xl: 500,
          },
          height: "auto",
        }}
      />

      {/* Bottom Right Image */}
      <Box
        component="img"
        src={rightimage}
        alt="Bottom Right"
        sx={{
          position: "absolute",
          bottom: isMobile ? 60 : 20,
          right: isMobile ? 20 : 20,
          width: {
            xs: 150,
            sm: 200,
            md: 250,
            lg: 320,
            xl: 500,
          },
          height: "auto",
        }}
      />
    </Box>
  );
}

export default MainSection;
