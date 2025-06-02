import React from "react";
import { Box } from "@mui/material";
import styles from "./InfiniteHorizontalScroll.module.css";
import { BiSolidOffer } from "react-icons/bi";

const ScrollingText = ({ text }) => {
  return (
    <Box className={styles.marquee} mt={5}>
      <Box className={styles.track}>
        <span className={styles.content}>
          {Array(20).fill(text).join("")} <BiSolidOffer />
        </span>
      </Box>
    </Box>
  );
};

export default ScrollingText;
