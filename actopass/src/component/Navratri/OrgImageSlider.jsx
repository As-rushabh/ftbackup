import React from "react";

import {
  Box,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import styles from "../../component/Navratri/OrgImageSlider.module.css";

const OrgImageSlider = ({
  direction = "rtl",
  speed = 80,
  title = "",
  subheading = "",
  sponsorList = [],
}) => {
  const isLTR = direction === "ltr";
  const directionClass = isLTR ? styles.orgScrollRight : styles.orgScrollLeft;
  const animationStyle = {
    animationDuration: `${speed}s`,
  };
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 2, md: 0 } }}>
      <Box className={styles.orgSliderWrapper} sx={{ mb: 0 }}>
        {Array.isArray(sponsorList) && sponsorList.length > 0 && (
          <>
            {title && (
              <Typography
                variant={isMobile ? "h5" : "h4"}
                sx={{ fontFamily: "baltster !important" }}
                className={styles.orgTitle}
              >
                {title}
              </Typography>
            )}
            {subheading && (
              <Typography variant="subtitle1" className={styles.orgSubheading}>
                {subheading}
              </Typography>
            )}
          </>
        )}

        <Box className={styles.orgSliderContainer} sx={{ pt: 0 }}>
          <Box
            className={`${styles.orgSliderTrack} ${directionClass}`}
            style={animationStyle}
          >
            {[...Array(20)].map((_, loopIndex) =>
              sponsorList.map((sponsor, index) => (
                <Box
                  key={`${loopIndex}-${index}`}
                  className={styles.orgSponsorItem}
                  sx={{ textAlign: "center", px: 1 }}
                >
                  <Box
                    component="img"
                    src={sponsor?.SponsorLogo}
                    alt={sponsor?.SponsorTitle}
                    className={styles.orgSliderImage}
                  />
                  <Typography
                    variant="subtitle1"
                    sx={{ mt: 1, display: "block", color: "white" }}
                  >
                    {sponsor?.SponsorName}
                  </Typography>
                </Box>
              ))
            )}
          </Box>

          <Box className={styles.orgFadeLeft} />
          <Box className={styles.orgFadeRight} />
        </Box>
      </Box>
    </Container>
  );
};

export default OrgImageSlider;
