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
    "https://berglundcenter.live/application/files/7816/8623/0730/events.png"; 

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
          
        </Box>
      </Box>
    </Container>
  );
};

export default PromoBanner;
