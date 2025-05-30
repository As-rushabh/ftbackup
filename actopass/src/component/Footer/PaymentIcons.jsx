import { Box } from "@mui/material";
import React from "react";
import {
  SiPaytm,
  SiGooglepay,
  SiVisa,
  SiMastercard,
  SiPaypal,
  SiPhonepe,
} from "react-icons/si";

const PaymentIcons = () => {
  return (
    <Box
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: "16px",
        padding: "20px 0px",
      }}
    >
      <SiPaytm size={32} />
      <SiGooglepay size={32} />
      <SiVisa size={32} />
      <SiMastercard size={25} />
      <SiPaypal size={20} />
      <SiPhonepe size={22} />
    </Box>
  );
};

export default PaymentIcons;
