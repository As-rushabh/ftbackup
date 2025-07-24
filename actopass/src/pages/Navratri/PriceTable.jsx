import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";

const pricingData = [
  { type: "Gold", early: "499", late: "899" },
  { type: "Platinum", early: "899", late: "1299" },
  { type: "3 Days Gold", early: "1299", late: "2299" },
  { type: "3 Days Platinum", early: "2299", late: "2999" },
];

const PriceTable = () => {
  return (
    <TableContainer
      component={Paper}
      sx={{
        maxWidth: { xs: "100%", md: "900px" },
        mx: { xs: "auto", md: "auto" },
        width: { xs: "95%", md: "100%" },
        my: 4,
        borderRadius: "16px",
        overflow: "hidden",
        background:
          "linear-gradient(#38105b, #7531b1) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
        border: "2px solid transparent !important",
        boxShadow: "none",
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell
              align="center"
              sx={{
                borderBottom: "1px solid #a678d6",
                borderRight: "1px solid #a678d6",
                color: "#fff",
                fontWeight: "bold",
                fontSize: {
                  xs: "14px",
                  sm: "18px",
                  md: "20px",
                },
                p: { xs: "16px 8px", md: "16px" },
              }}
            >
              Pass Type
            </TableCell>
            <TableCell
              align="center"
              sx={{
                borderBottom: "1px solid #a678d6",
                borderRight: "1px solid #a678d6",
                color: "#fff",
                fontWeight: "bold",
                fontSize: {
                  xs: "14px",
                  sm: "18px",
                  md: "20px",
                },
                p: { xs: "16px 8px", md: "16px" },
              }}
            >
              01-07-2025
            </TableCell>
            <TableCell
              align="center"
              sx={{
                borderBottom: "1px solid #a678d6",
                color: "#fff",
                fontWeight: "bold",
                fontSize: {
                  xs: "14px",
                  sm: "18px",
                  md: "20px",
                },
                p: { xs: "16px 8px", md: "16px" },
              }}
            >
              16-07-2025
            </TableCell>
          </TableRow>
        </TableHead>

        {/*  */}
        <TableBody>
          {pricingData.map((row, index) => (
            <TableRow key={index}>
              <TableCell
                align="center"
                sx={{
                  color: "#fff",
                  fontWeight: 600,
                  border: "none",
                  borderRight: "1px solid #a678d6",
                  borderBottom: "1px solid #a678d6",
                  fontSize: {
                    xs: "14px",
                    sm: "16px",
                    md: "18px",
                  },
                  // backgroundColor: "#481277",
                  // border: "1px solid #c499e9",
                }}
              >
                {row.type}
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  color: "#fff",
                  border: "none",
                  borderRight: "1px solid #a678d6",
                  borderBottom: "1px solid #a678d6",
                  fontSize: {
                    xs: "14px",
                    sm: "16px",
                    md: "18px",
                  },
                  // backgroundColor: "#481277",
                  // border: "1px solid #c499e9",
                }}
              >
                {row.early}
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  color: "#fff",
                  border: "none",
                  borderBottom: "1px solid #a678d6",
                  fontSize: {
                    xs: "14px",
                    sm: "16px",
                    md: "18px",
                  },
                  // backgroundColor: "#481277",
                  // border: "1px solid #c499e9",
                }}
              >
                {row.late}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default PriceTable;
