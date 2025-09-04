import { Box } from "@mui/material";
import React from "react";
import { images } from "../image";

const PaymentIcons = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: "16px",
        padding: "5px 0",
      }}
    >
      <img
        src={images.paymentsfooter}
        alt="Payment Methods"
        width="120"
        height="32"
        style={{ height: "32px", width: "auto", objectFit: "contain" }}
        loading="lazy"
      />
    </Box>
  );
};

export default PaymentIcons;
