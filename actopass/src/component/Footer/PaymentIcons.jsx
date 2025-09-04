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
        style={{ height: "32px", objectFit: "contain" }}
      />
    </Box>
  );
};

export default PaymentIcons;