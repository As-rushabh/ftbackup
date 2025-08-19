import React from "react";
import styles from "./Scrolldown.module.css";
import { Box, Container, Typography } from "@mui/material";

const Scrolldown = () => {
  return (
    <Box
      sx={{
        m: "0 auto",
        mr: {xs: 3, sm: "32px !important", md: 0 },
        pt: { xs: 0, md: 3 },
        pb: { xs: 10, md: 15 },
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
