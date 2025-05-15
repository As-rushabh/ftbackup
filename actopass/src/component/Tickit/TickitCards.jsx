import React from "react";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Divider,
  Grid,
  Chip,
} from "@mui/material";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { HiOutlineTicket } from "react-icons/hi";
function TicketCard({ ticket }) {
  const navigate = useNavigate();

  if (!ticket) return null;
  const {
    EventName,
    EventDate,
    EventTime,
    EventAddress,
    BookingTicketQty,
    EventMainImage,
    FinalAmount,
    BookTicketid,
    TotalBookingAmount,
  } = ticket;
  const handleViewBooking = (BookTicketid) => {
    navigate(`ticket-details/${BookTicketid}`);
  };

  return (
    <Container sx={{ mt: 4, position: "relative" }}>
      {/* Top-right Button */}
      <Box sx={{ width: "20%", position: "absolute", top: 0, right: 0 }}>
        <Button
          variant="outlined"
          color="error"
          sx={{
            mt: 1,
            backgroundColor: "white",
            display: "flex",
            justifyContent: "space-between",
            width: "200px",
            alignItems: "center",
            padding: "8px 16px",
            boxShadow: "rgba(0, 0, 0, 0.2) 0px 1px 2px 0px",
            borderRadius: "8px",
            height: "40px",
            marginBottom: "15px",
            background: "rgb(255, 255, 255)",
            border: "1px solid rgb(235, 78, 98)",
            position: "absolute",
            top: 0,
            right: 0,
            p: 1,
          }}
          onClick={() => handleViewBooking(BookTicketid)}
        >
          <ConfirmationNumberIcon sx={{ color: "rgb(235, 78, 98)" }} />
          View Booking Info
        </Button>
      </Box>

      {/* Ticket Card */}
      <Card
        sx={{
          width: "80%",
          display: "flex",
          borderRadius: 2,
          boxShadow: "rgb(237, 234, 234) 0px 0px 0px 1px inset",
          gap: "20px",
          p: 2,

          mt: 5,
          position: "relative",
          "&::before, &::after": {
            content: '""',
            position: "absolute",
            transform: "translateY(-50%)",
            width: 24,
            height: 24,
            bgcolor: "rgb(245, 245, 245)",
            borderRadius: "24px",

            zIndex: 1,
          },
          "&::before": {
            left: "22.5%",
            top: 0,
            boxShadow: "rgb(204, 204, 204) 0px -2px 0px inset",
          },
          "&::after": {
            left: "22.5%",
            bottom: -25,
            boxShadow: "rgb(204, 204, 204) 0px 2px 0px inset",
          },
        }}
      >
        <CardMedia
          component="img"
          image={EventMainImage}
          alt="Movie Poster"
          sx={{
            width: 150,
            aspectRatio: "2 / 3",
            objectFit: "cover",
            borderRadius: 2,
          }}
        />

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            borderLeft: "2px dashed rgb(229, 229, 229)",
          }}
        >
          <CardContent sx={{ flex: "1 0 auto", px: 2, py: 0 }}>
            <Box display="flex" justifyContent="space-between">
              <Box>
                <Typography variant="h6">{EventName}</Typography>

                <Typography variant="body2" mt={1}>
                  {EventDate} | {EventTime}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {EventAddress}
                </Typography>
                <Typography variant="body2">
                  Quantity :&nbsp;{BookingTicketQty} Tickets
                </Typography>

                {/* Ticket Type Chip */}
                {/* <Chip
                  icon={<ConfirmationNumberIcon sx={{ color: "white" }} />}
                  label="Executive: L-11, L-12"
                  sx={{
                    mt: 1,
                    backgroundColor: "black",
                    color: "white",
                    fontWeight: "bold",
                    fontSize: "0.8rem",
                    borderRadius: "16px",
                  }}
                /> */}
              </Box>
              <Box>
                <Typography variant="subtitle2" align="right">
                  M-Ticket
                </Typography>
              </Box>
            </Box>

            <Divider
              sx={{
                my: 1,
                borderStyle: "dashed",
                borderColor: "rgba(0, 0, 0, 0.2)",
              }}
            />

            <Box>
              {/* <Box display="flex" justifyContent="space-between" mb={0.5}>
                <Typography variant="body2">Ticket price</Typography>
                <Typography variant="body2" display="flex" alignItems="center">
                  <CurrencyRupeeIcon sx={{ fontSize: 16 }} />
                  440.00
                </Typography>
              </Box>

              <Divider
                sx={{
                  my: 1,
                  borderStyle: "dashed",
                  borderColor: "rgba(0, 0, 0, 0.2)",
                }}
              />

              <Box display="flex" justifyContent="space-between">
                <Typography variant="subtitle1">Amount Paid</Typography>
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  display="flex"
                  alignItems="center"
                  sx={{ fontSize: "1.2rem" }}
                >
                  <CurrencyRupeeIcon sx={{ fontSize: 18 }} />
                  310.80
                </Typography>
              </Box> */}
              {ticket.SubDetails?.map((item, index) => (
                <Box
                  key={index}
                  sx={{
                    mb: 0.5,
                  }}
                >
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    flexWrap="wrap"
                    gap={2}
                  >
                    <Box
                      display="flex"
                      alignItems="center"
                      flexWrap="wrap"
                      gap={1}
                    >
                      {/* Ticket Type with Icon */}
                      <Box
                        display="flex"
                        alignItems="center"
                        sx={{ flex: 1, minWidth: 100 }}
                      >
                        <HiOutlineTicket
                          sx={{
                            color: "#5555",
                            fontSize: 20,
                          }}
                        />
                        <Typography
                          variant="subtitle1"
                          fontWeight={600}
                          sx={{
                            color: "#333",
                            wordBreak: "break-word",
                            whiteSpace: "normal",
                            ml: 0.5,
                          }}
                        >
                          {item.TicketType}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Price */}
                    <Box>
                      {/* Quantity */}
                      <Typography variant="body2" sx={{ color: "#555" }}>
                        <strong>{item.BookingTicketQty} Tickets</strong>
                      </Typography>
                      {/* <CurrencyRupeeIcon
                        sx={{ fontSize: 18, color: "#212121" }}
                      />
                      <Typography
                        variant="body1"
                        fontWeight={500}
                        sx={{ color: "#212121" }}
                      >
                        {item.BookingAmount.toFixed(2)}
                      </Typography> */}
                    </Box>
                  </Box>
                </Box>
              ))}

              <Divider
                sx={{
                  my: 1,
                  borderStyle: "dashed",
                  borderColor: "rgba(0, 0, 0, 0.2)",
                }}
              />
              <Box display="flex" justifyContent="space-between">
                <Typography variant="subtitle1">Amount Paid</Typography>
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  display="flex"
                  alignItems="center"
                  sx={{ fontSize: "1.2rem" }}
                >
                  <CurrencyRupeeIcon sx={{ fontSize: 18 }} />
                  {FinalAmount.toFixed(2)}
                </Typography>
              </Box>

              {/* Total Available Ticket Quantity */}
              <Box mt={1} sx={{ textAlign: "center" }}>
                <Chip
                  label={`Available ticket quantity: ${ticket.SubDetails?.reduce(
                    (total, item) => total + (item.AvailableTicketQty || 0),
                    0
                  )}`}
                  size="small"
                  sx={{
                    backgroundColor: "#e8f5e9",
                    color: "#2e7d32",
                    fontWeight: 500,
                  }}
                />
              </Box>
            </Box>
          </CardContent>
        </Box>
      </Card>

      {/* Booking Info Row */}
      <Grid container spacing={2} sx={{ p: 2 }}>
        <Grid item xs={4}>
          <Typography
            variant="caption"
            display="block"
            gutterBottom
            color="rgb(102, 102, 102)"
          >
            BOOKING DATE & TIME
          </Typography>
          <Typography variant="body2" sx={{ fontSize: "12px" }}>
            Apr 11 2025 09:45PM
          </Typography>
        </Grid>
        <Grid item xs={4}>
          <Typography
            variant="caption"
            display="block"
            gutterBottom
            color="rgb(102, 102, 102)"
          >
            PAYMENT METHOD
          </Typography>
          <Typography variant="body2" sx={{ fontSize: "12px" }}>
            Credit/Debit Card
          </Typography>
        </Grid>
        <Grid item xs={4}>
          <Typography
            variant="caption"
            display="block"
            gutterBottom
            color="rgb(102, 102, 102)"
          >
            BOOKING ID
          </Typography>
          <Typography variant="body2" sx={{ fontSize: "12px" }}>
            {BookTicketid}
          </Typography>
        </Grid>
      </Grid>
    </Container>
  );
}

export default TicketCard;
