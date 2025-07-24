import React from "react";
import styles from "./Scrolldown.module.css";
import { Box, Container, Typography } from "@mui/material";

const Scrolldown = () => {
    return (
        <Container maxWidth="lg" sx={{ pt: 3, pb: 8, display: "flex", justifyContent: "center", alignItems: "center"}}>
        <Box className={styles.body}>
          <Box className={styles.container}>
            <Box className={styles.chevron}></Box>
            <Box className={styles.chevron}></Box>
            <Box className={styles.chevron}></Box>
          </Box>
        </Box>
      </Container>
    );
};

export default Scrolldown;
