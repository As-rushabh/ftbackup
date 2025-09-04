import React from "react";
import {
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  Container,
} from "@mui/material";
import { images } from "../image";

const PromoBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const desktopImage =
    "https://berglundcenter.live/application/files/7816/8623/0730/events.png";
  const mobileImage =
    "https://berglundcenter.live/application/files/7816/8623/0730/events.png"; // Replace with your mobile image URL

  return (
    <Container disableGutters maxWidth={false}>
      <Box
        loading="lazy"
        sx={{
          backgroundImage: `url(${
            isMobile ? images.promomobimg : images.promodeskimg
          })`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: { xs: "220px", sm: "250px", md: "320px" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          position: "relative",
          mt: { xs: 4, md: 8 },
          mb: { xs: 4, md: 8 },
        }}
      >
        {/* Overlay */}
        <Box
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            // backgroundColor: "rgba(0,0,0,0.4)",
            top: 0,
            left: 0,
            zIndex: 1,
          }}
        />

        {/* Text Content */}
        <Box
          sx={{
            textAlign: "center",
            zIndex: 2,
            px: 2,
          }}
        >
          {/* <Typography
            variant="subtitle2"
            sx={{
              background: "linear-gradient(to right, #E91E63, #9C27B0)",
              display: "inline-block",
              px: 2,
              py: 0.5,
              borderRadius: 1,
              fontWeight: 600,
              color: "#fff",
              fontSize: { xs: "0.8rem", sm: "1rem" },
              mb: 1,
            }}
          >
            BOOK, ENTER, ENJOY
          </Typography>
          <Typography
            variant="h5"
            sx={{
              fontWeight: "bold",
              color: "#FFA726",
              textShadow: "0 0 10px rgba(0,0,0,0.5)",
              fontSize: { xs: "1.2rem", sm: "1.5rem", md: "2rem" },
            }}
          >
            Entertainment Made Easy!
          </Typography> */}
        </Box>
      </Box>
    </Container>
  );
};

export default PromoBanner;
