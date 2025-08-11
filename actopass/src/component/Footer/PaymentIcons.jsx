// import { Box } from "@mui/material";
// import React from "react";
// import {
//   SiPaytm,
//   SiGooglepay,
//   SiVisa,
//   SiMastercard,
//   SiPaypal,
//   SiPhonepe,
// } from "react-icons/si";

// const PaymentIcons = () => {
//   return (
//     <Box
//       style={{
//         display: "flex",
//         flexWrap: "wrap",
//         justifyContent: "center",
//         alignItems: "center",
//         gap: "16px",
//         padding: "05px 0px",
//       }}
//     >
//       <SiPaytm size={32} />
//       <SiGooglepay size={32} />
//       <SiVisa size={32} />
//       <SiMastercard size={25} />
//       <SiPaypal size={20} />
//       <SiPhonepe size={22} />
//     </Box>
//   );
// };

// export default PaymentIcons;


import { Box } from "@mui/material";
import React from "react";
import { images } from "../image"; // adjust path as needed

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