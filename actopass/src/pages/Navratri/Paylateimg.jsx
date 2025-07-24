import React from "react";
import { Box } from "@mui/material";
import { images } from "../../component/image";

const Paylateimg = () => {
  return (
    <Box
      sx={{
        pt: {
          xs: 2,
          md: 14,
        },
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        minHeight: "max-content", // fill screen vertically
      }}
    >
      <Box
        component="img"
        src={images.paylate}
        alt="Centered"
        sx={{
          width: "500px",
          maxWidth: "90%",
          // maxHeight: "200px",
          objectFit: "cover",
        }}
      />
    </Box>
  );
};

export default Paylateimg;
