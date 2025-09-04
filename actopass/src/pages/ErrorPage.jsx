import React from "react";
import { Box, Typography, Button } from "@mui/material";
import styles from "../pages/Error404.module.css";

const ErrorPage = () => {
  return (
    <Box className={styles.section}>
      <Typography variant="h1" className={styles.error}>
        404
      </Typography>
      <Typography variant="body1" className={styles.page}>
        Ooops!!! The page you are looking for is not found
      </Typography>
      <Button
        variant="contained"
        className={styles.backHome}
        onClick={() => (window.location.href = "/")}
      >
        Back to Home
      </Button>
    </Box>
  );
};

export default ErrorPage;

