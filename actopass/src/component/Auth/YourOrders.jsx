import React from "react";
import { Box } from "@mui/material";
import TicketCard from "../Tickit/TickitCards";
export default function YourOrders() {
  const tickets = [
    {
      title: "Jaat",
      format: "2D",
      dateTime: "Fri, 11 Apr 2025 | 10:15 PM",
      venue: "Cinezza Multiplex, Jahangirpura, Surat",
      quantity: 2,
      screen: "Screen 3",
      seats: "Executive: L-11, L-12",
      price: 440,
      discount: 200,
      fee: 70.8,
      total: 310.8,
      paymentMethod: "Credit/Debit Card",
      bookingId: "0091B6-0376EE",
      poster: "https://in.bmscdn.com/events/moviecard/ET00416952.jpg",
    },
    // Add more tickets here
  ];
  return (
    <Box sx={{ p: 2, backgroundColor: "#f7f7f7" }}>
      {tickets.map((ticket, index) => (
        <TicketCard key={index} ticket={ticket} />
      ))}
    </Box>
  );
}
