import React from "react";
import styles from "./Scrolldown.module.css";
import { Box, Container, Typography } from "@mui/material";

const Scrolldown = () => {
  return (
    <Box
      sx={{
        pt: 3,
        pb: 15,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box className={styles.body}>
        <Box className={styles.container}>
          <Box className={styles.chevron}></Box>
          <Box className={styles.chevron}></Box>
          <Box className={styles.chevron}></Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Scrolldown;
