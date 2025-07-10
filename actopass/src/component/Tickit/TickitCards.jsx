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
import { theme } from "../../utils/Fonts";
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
          justifyContent: "center",
          boxShadow: "0 0 0 1px inset rgba(237, 234, 234, 1)",
          p: 2,
          position: "relative",
          gap: 2,
          "&::before, &::after": {
            content: '""',
            position: "absolute",
            transform: "translateY(-50%)",
            width: 24,
            height: 24,
            bgcolor: "custom.venueHoverBg",
            borderRadius: "24px",
            zIndex: 1,
          },
          "&::before": {
            left: { xs: "24%", sm: "22%", md: "23%" },
            top: 0,
            boxShadow: "inset 0 -2px 0 rgba(204, 204, 204, 1)",
          },
          "&::after": {
            left: { xs: "24%", sm: "22%", md: "23%" },
            bottom: -25,
            boxShadow: "inset 0 2px 0 rgba(204, 204, 204, 1)",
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
              flexBasis: { xs: "100%", sm: "30%", md: "25%" },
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
            flexBasis: { xs: "100%", sm: "70%", md: "75%" },
            pl: 2,
          }}
        >
          <CardContent sx={{ padding: "16px 0px !important" }}>
            <Box display="flex" justifyContent="space-between" flexWrap="wrap">
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontSize: { xs: 14, sm: 20 }, fontWeight: 600 }}
                >
                  {EventName}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontSize: { xs: 12, sm: 14 }, mt: 0.5 }}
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

            {SubDetails?.length > 0 ? (
              <>
                {SubDetails.map((item, index) => (
                  <Box key={index} mb={0.5}>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      flexWrap="wrap"
                      gap={2}
                      width="100%"
                    >
                      <Box
                        width="65%"
                        display="flex"
                        alignItems="center"
                        gap={1}
                      >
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
                        sx={{
                          color: "#555",
                          fontSize: { xs: "12px", sm: "14px" },
                        }}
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
              </>
            ) : (
              "  "
            )}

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
                  backgroundColor: theme.palette.primary.light,
                  color: theme.palette.primary.main,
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
        size={{ md: 12 }}
        spacing={2}
        sx={{ py: 0.5, mt: 1 }}
        alignItems="flex-start"
        justifyContent="space-between"
      >
        <Grid
          item
          size={{ xs: 12, sm: 12, md: 6 }}
          display="flex"
          gap={2}
          justifyContent="space-between"
        >
          <Grid item size={{ xs: 12, sm: 4 }}>
            <Typography variant="caption" color="text.secondary">
              BOOKING DATE & TIME
            </Typography>
            <Typography variant="body2" sx={{ fontSize: "13px" }}>
              Apr 11 2025 09:45PM
            </Typography>
          </Grid>
          <Grid item size={{ xs: 12, sm: 4 }}>
            <Typography variant="caption" color="text.secondary">
              PAYMENT METHOD
            </Typography>
            <Typography variant="body2" sx={{ fontSize: "13px" }}>
              Credit/Debit Card
            </Typography>
          </Grid>
          <Grid item size={{ xs: 12, sm: 4 }}>
            <Typography variant="caption" color="text.secondary">
              BOOKING ID
            </Typography>
            <Typography variant="body2" sx={{ fontSize: "13px" }}>
              {BookTicketid}
            </Typography>
          </Grid>
        </Grid>

        <Grid item size={{ xs: 12, sm: 12, md: 6 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",

              mb: 1.5,
            }}
          >
            <Button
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
