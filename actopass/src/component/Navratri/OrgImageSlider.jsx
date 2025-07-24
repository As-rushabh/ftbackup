// import React from "react";
// import { images } from "../../component/Navratri/organizer";
// import {
//   Box,
//   Container,
//   Typography,
//   useMediaQuery,
//   useTheme,
// } from "@mui/material";
// import styles from "../../component/Navratri/OrgImageSlider.module.css";

// const OrgImageSlider = ({
//   direction = "rtl",
//   speed = 80,
//   title = "",
//   subheading = "",
// }) => {
//   const infiniteImages = [...images, ...images]; // Just duplicate once for perfect seamless scroll
//   const isLTR = direction === "ltr";
//   const directionClass = isLTR ? styles.orgScrollRight : styles.orgScrollLeft;

//   const animationStyle = {
//     animationDuration: `${speed}s`,
//   };

//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   return (
//     <Container maxWidth="lg">
//       <Box className={styles.orgSliderWrapper} sx={{ mb: 2 }}>
//         {title && (
//           <Typography
//             variant={isMobile ? "h5" : "h4"}
//             sx={{ fontFamily: "baltster !important" }}
//             className={styles.orgTitle}
//           >
//             {title}
//           </Typography>
//         )}
//         {subheading && (
//           <Typography variant="subtitle1" className={styles.orgSubheading}>
//             {subheading}
//           </Typography>
//         )}

//         <Box className={styles.orgSliderContainer}>
//           <Box
//             className={`${styles.orgSliderTrack} ${directionClass}`}
//             style={animationStyle}
//           >
//             {infiniteImages.map((img, index) => (
//               <Box
//                 key={index}
//                 component="img"
//                 src={img}
//                 alt={`img-${index}`}
//                 className={styles.orgSliderImage}
//               />
//             ))}
//           </Box>

//           {isLTR && <Box className={styles.orgFadeBottom} />}
//         </Box>
//       </Box>
//     </Container>
//   );
// };

// export default OrgImageSlider;

// src/components/OrgImageSlider.jsx
import React from "react";
import { images } from "../../component/Navratri/organizer";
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
}) => {
  const isLTR = direction === "ltr";
  const directionClass = isLTR ? styles.orgScrollRight : styles.orgScrollLeft;

  const animationStyle = {
    animationDuration: `${speed}s`,
  };

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Container
      maxWidth="lg"
      sx={{
        pt: {
          xs: 2,
          md: 8,
        },
      }}
    >
      <Box className={styles.orgSliderWrapper} sx={{ mb: 2 }}>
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

        <Box className={styles.orgSliderContainer} sx={{ pt: 2 }}>
          <Box
            className={`${styles.orgSliderTrack} ${directionClass}`}
            style={animationStyle}
          >
            {[...Array(20)].map((_, loopIndex) =>
              images.map((img, index) => (
                <Box
                  key={`${loopIndex}-${index}`}
                  component="img"
                  src={img}
                  alt={`img-${loopIndex}-${index}`}
                  className={styles.orgSliderImage}
                />
              ))
            )}
          </Box>

          {/* ✅ Fade on both sides */}
          <Box className={styles.orgFadeLeft} />
          <Box className={styles.orgFadeRight} />
        </Box>
      </Box>
    </Container>
  );
};

export default OrgImageSlider;
