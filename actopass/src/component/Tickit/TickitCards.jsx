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
// import { HiTicket } from "react-icons/hi2";
import { TbTicket } from "react-icons/tb";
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
    SubDetails,
  } = ticket;
  const handleViewBooking = () => {
    navigate(`ticket-details/${BookTicketid}`);
  };

  return (
    <Container sx={{ mt: 4, px: 0 }}>
      {/* Desktop View Booking Button */}

      <Card
        sx={{
          display: "flex",
          flexDirection: "row",
          borderRadius: 2,
          boxShadow: "rgb(237, 234, 234) 0px 0px 0px 1px inset",
          p: 2,
          position: "relative",
          gap: 2,
          flexWrap: "nowrap",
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
            left: { xs: "24%", sm: "22%", md: "21%" },
            top: 0,
            boxShadow: "rgb(204, 204, 204) 0px -2px 0px inset",
          },
          "&::after": {
            left: { xs: "24%", sm: "22%", md: "21%" },
            bottom: -25,
            boxShadow: "rgb(204, 204, 204) 0px 2px 0px inset",
          },
        }}
      >
        {/* Card Image */}
        <Box
          sx={{
            width: {
              xs: "20%",
              sm: "20%",
              md: "25%",
              display: "flex",
              alignItems: "flex-start",
            },
          }}
        >
          <CardMedia
            component="img"
            image={EventMainImage}
            alt="Event Poster"
            sx={{
              width: { xs: "100%", sm: "100%" },
              // aspectRatio: "2 / 3",
              objectFit: "cover",
              height: "max-content",
              borderRadius: 2,
            }}
          />
        </Box>

        {/* Card Content */}
        <Box
          sx={{
            width: { xs: "75%", sm: "100%" },
            display: "flex",
            flexDirection: "column",
            borderLeft: "2px dashed rgb(229, 229, 229)",
            pl: 2,
          }}
        >
          <CardContent sx={{ padding: "16px 0px !important" }}>
            <Box display="flex" justifyContent="space-between" flexWrap="wrap">
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontSize: { xs: "14px", sm: "20px" } }}
                >
                  {EventName}
                </Typography>
                <Typography
                  variant="body2"
                  mt={1}
                  sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                >
                  {EventDate} | {EventTime}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                >
                  {EventAddress}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                >
                  Quantity: {BookingTicketQty} Tickets
                </Typography>
              </Box>
              <Box textAlign={{ xs: "left", sm: "right" }}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                >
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

            {SubDetails?.map((item, index) => (
              <Box key={index} mb={0.5}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  flexWrap="wrap"
                  gap={2}
                  width="100%"
                >
                  <Box width="65%" display="flex" alignItems="center" gap={1}>
                    <HiOutlineTicket size={18} />
                    <Typography
                      variant="subtitle1"
                      fontWeight={600}
                      sx={{
                        color: "#333",
                        fontSize: { xs: "13px", sm: "15px" },
                      }}
                    >
                      {item.TicketType}
                    </Typography>
                  </Box>
                  <Typography
                    variant="body2"
                    width="25%"
                    textAlign="right"
                    sx={{ color: "#555", fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    <strong>{item.BookingTicketQty} Tickets</strong>
                  </Typography>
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

            <Box display="flex" justifyContent="space-between" flexWrap="wrap">
              <Typography
                variant="subtitle1"
                sx={{ fontSize: { xs: "14px", sm: "16px" } }}
              >
                Amount Paid
              </Typography>
              <Typography
                variant="subtitle1"
                fontWeight="bold"
                display="flex"
                alignItems="center"
                sx={{ fontSize: { xs: "14px", sm: "16px" } }}
              >
                <CurrencyRupeeIcon sx={{ fontSize: 16 }} />
                {FinalAmount.toFixed(2)}
              </Typography>
            </Box>

            <Box mt={1} textAlign="center">
              <Chip
                label={`Available ticket quantity: ${SubDetails?.reduce(
                  (total, item) => total + (item.AvailableTicketQty || 0),
                  0
                )}`}
                size="small"
                sx={{
                  backgroundColor: "#e5f2ff",
                  color: "#007aff",
                  fontWeight: 500,
                  fontSize: "12px",
                }}
              />
            </Box>
          </CardContent>
        </Box>
      </Card>

      {/* Footer Booking Info */}
      <Grid
        container
        item
        md={12}
        spacing={2}
        sx={{ py: 2, mt: 1 }}
        alignItems="center"
        justifyContent="space-between"
      >
        <Grid
          item
          xs={12}
          sm={12}
          md={6}
          display="flex"
          gap={2}
          justifyContent="space-between"
        >
          <Grid item xs={12} sm={4}>
            <Typography variant="caption" color="text.secondary">
              BOOKING DATE & TIME
            </Typography>
            <Typography variant="body2" sx={{ fontSize: "13px" }}>
              Apr 11 2025 09:45PM
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="caption" color="text.secondary">
              PAYMENT METHOD
            </Typography>
            <Typography variant="body2" sx={{ fontSize: "13px" }}>
              Credit/Debit Card
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="caption" color="text.secondary">
              BOOKING ID
            </Typography>
            <Typography variant="body2" sx={{ fontSize: "13px" }}>
              {BookTicketid}
            </Typography>
          </Grid>
        </Grid>

        <Grid item xs={12} sm={12} md={6}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",

              mb: 1.5,
            }}
          >
            <Button
              alignItems="center"
              variant="outlined"
              color="error"
              sx={{
                backgroundColor: "white",
                px: 2,
                py: 1,
                fontSize: "15px",
                gap: 1,
                borderRadius: "8px",
                // border: "1px solid rgb(235, 78, 98)",
                border: "1px solid #007aff",
                color: "#007aff",
              }}
              onClick={handleViewBooking}
            >
              <TbTicket size={20} color="#007aff" />
              {/* <HiTicket sx={{ fontSize: 20, fill: "#007aff !important" }} /> */}
              View Booking Info
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}

export default TicketCard;
