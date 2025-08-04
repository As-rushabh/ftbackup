import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

const PriceTable = ({ ticketsData = [] }) => {
  // Get all unique dates for header
  const allDates = [
    ...new Set(
      ticketsData.flatMap((ticket) => ticket.Dates.map((d) => d.Date))
    ),
  ];

  return (
    <TableContainer
      component={Paper}
      sx={{
        maxWidth: { xs: "100%", md: "800px" },
        mx: "auto",
        width: { xs: "95%", md: "100%" },
        my: 4,
        borderRadius: "16px",
        overflow: "hidden",
        margin: "15px auto",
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
                color: "#fff",
                fontWeight: "bold",
                fontSize: { xs: "14px", sm: "18px", md: "20px" },
              }}
            >
              Pass Type
            </TableCell>
            {allDates.map((date) => (
              <TableCell
                key={date}
                align="center"
                sx={{
                  borderBottom: "1px solid #a678d6",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: { xs: "14px", sm: "18px", md: "20px" },
                }}
              >
                {date}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {ticketsData.map((ticket, index) => (
            <TableRow key={index}>
              <TableCell
                align="center"
                sx={{
                  color: "#fff",
                  fontWeight: 600,
                  borderRight: "1px solid #a678d6",
                  borderBottom: "1px solid #a678d6",
                }}
              >
                {ticket.TicketType}
              </TableCell>
              {allDates.map((date, idx) => {
                const priceObj = ticket.Dates.find((d) => d.Date === date);
                return (
                  <TableCell
                    key={idx}
                    align="center"
                    sx={{
                      color: "#fff",
                      borderBottom: "1px solid #a678d6",
                      borderRight:
                        idx !== allDates.length - 1
                          ? "1px solid #a678d6"
                          : "none",
                    }}
                  >
                    {priceObj?.Price || "-"}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default PriceTable;
