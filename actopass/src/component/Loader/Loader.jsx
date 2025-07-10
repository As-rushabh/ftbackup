import React from "react";
import Box from "@mui/material/Box";
import styles from "./Loader.module.css";

const Loader = () => (
  <Box
    sx={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "rgba(0, 0, 0, 0.9)",
      zIndex: 9999,
      overflow: "hidden",
    }}
  >
    <div className={styles.wrap}>
      <div className={`${styles.loader} ${styles.active}`}>
        <span className={styles.deal}></span>
        <span className={styles.deal}></span>
        <span className={styles.deal}></span>
        <div className={styles.open}></div>
      </div>
      <h2
        className={styles.state}
        data-before="loading..."
        data-after="complete!"
      ></h2>
    </div>
  </Box>
);

export default Loader;
