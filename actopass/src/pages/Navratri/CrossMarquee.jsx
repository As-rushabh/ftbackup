// import React from "react";
// import styles from "./CrossMarquee.module.css";

// const CrossMarquee = ({
//   items = [],
//   bgColor = "#000",
//   textColor = "#fff",
//   speed = 20,
// }) => {
//   const repeatedItems = [...items, ...items];
//   return (
//     <div className={styles.wrapper} style={{ backgroundColor: bgColor,  }}>
//       <div
//         className={styles.marquee}
//         style={{ animationDuration: `${speed}s` }}
//       >
//         <div className={styles.track}>
//           {repeatedItems.map((text, idx) => (
//             <span
//               key={idx}
//               className={styles.item}
//               style={{ color: "#481277" }}
              
//             >
//               {text}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CrossMarquee;



import React from "react";
import { Box, Typography } from "@mui/material";
import styles from "../../pages/Navratri/MarqueeBanner.module.css";
import Dancer1 from "../../images/Navratriimages/boyicon.png"; // First image
import Dancer2 from "../../images/Navratriimages/girlicon.png"; // Second image

const CrossMarquee = () => {
  // Marquee texts
  const texts = [
    "#MagicToHoga",
    "#SuvranNiRaat",
    "Be Ready For Most Premium Navratri",
    "#MagicToHoga",
    "#SuvranNiRaat",
    "Be Ready For Most Premium Navratri",
  ];

  // Two images to loop
  const images = [Dancer1, Dancer2];

  // Prepare content => alternating [text → image → text → image]
  const marqueeItems = [];
  texts.forEach((text, index) => {
    marqueeItems.push({ type: "text", value: text });
    marqueeItems.push({ type: "image", value: images[index % 2] }); // alternate images
  });

  return (
    <Box className={styles.bannerWrapper}>
      {/* Yellow Marquee */}
      <Box className={`${styles.marqueeContainer} ${styles.yellowMarquee}`}>
        <Box className={styles.marqueeTrack}>
          {[...marqueeItems, ...marqueeItems].map((item, index) =>
            item.type === "text" ? (
              <Typography
                key={index}
                className={styles.marqueeText}
                variant="h6"
              >
                {item.value}
              </Typography>
            ) : (
              <img
                key={index}
                src={item.value}
                alt="icon"
                className={styles.marqueeIcon}
              />
            )
          )}
        </Box>
      </Box>

      {/* Brown Marquee */}
      <Box className={`${styles.marqueeContainer} ${styles.brownMarquee}`}>
        <Box className={`${styles.marqueeTrack} ${styles.reverseAnimation}`}>
          {[...marqueeItems, ...marqueeItems].map((item, index) =>
            item.type === "text" ? (
              <Typography
                key={index}
                className={styles.marqueeText}
                variant="h6"
              >
                {item.value}
              </Typography>
            ) : (
              <img
                key={index}
                src={item.value}
                alt="icon"
                className={styles.marqueeIcon}
              />
            )
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default CrossMarquee;
