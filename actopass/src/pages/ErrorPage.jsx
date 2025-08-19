// import React from "react";
// import { Button, Box, Typography } from "@mui/material";
// import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
// export default function ErrorPage() {
//   const navigate = useNavigate();
//   return (
//     <Box
//       sx={{
//         height: "80vh",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "center",
//         textAlign: "center",
//         p: 3,
//       }}
//     >
//       <Typography variant="h2" color="error" gutterBottom>
//         404
//       </Typography>
//       <Typography variant="h5" gutterBottom>
//         Page Not Found
//       </Typography>
//       <Typography variant="body1" sx={{ mb: 3 }}>
//         Sorry, the page you’re looking for doesn’t exist or has been moved.
//       </Typography>
//       <Button
//         variant="contained"
//         component={Link}
//         onClick={() => navigate("/")}
//       >
//         Go to Homepage
//       </Button>
//     </Box>
//   );
// }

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

