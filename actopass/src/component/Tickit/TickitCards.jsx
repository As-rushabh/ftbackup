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
import { TbTicket, TbTrash } from "react-icons/tb";
import { theme } from "../../utils/Fonts";
import { generateSlug } from "../../utils/generateSlug";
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
    TicketType,
    EventMasterid,
    TotalAvailableTicketQty,
    IsDelete,
  } = ticket;
  const slug = generateSlug(EventName);
  const handleViewBooking = () => {
    if (!IsDelete) {
      navigate(`ticket-details/${BookTicketid}/${slug}`, {
        state: { ticketType: TicketType, EventMasterid: EventMasterid },
      });
    }
  };

  return (
    <Container sx={{ mt: 4, px: 0 }}>
      {/* Desktop View Booking Button */}

      <Card
        sx={{
          display: "flex",
          flexDirection: "row",
          borderRadius: 2,
          justifyContent: "space-evenly",
          boxShadow: "0 0 0 1px inset rgba(237, 234, 234, 1)",
          p: 2,
          position: "relative",
          gap: { xs: 0, md: 2 },
          flexWrap: { xs: "wrap", md: "nowrap" },
          opacity: IsDelete ? 0.6 : 1,
          pointerEvents: IsDelete ? "none" : "auto",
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
            left: { xs: "37%", sm: "22%", md: "27.5%" },
            top: 0,
            boxShadow: "inset 0 -2px 0 rgba(204, 204, 204, 1)",
            display: { xs: "none", md: "none" },
          },
          "&::after": {
            left: { xs: "37%", sm: "22%", md: "27.5%" },
            bottom: -25,
            boxShadow: "inset 0 2px 0 rgba(204, 204, 204, 1)",
            display: { xs: "none", md: "none" },
          },
        }}
      >
        {/* Card Image */}
        <Box
          sx={{
            width: {
              xs: "45%",
              md: "25%",
              position: "relative",
            },
          }}
        >
          <CardMedia
            component="img"
            image={EventMainImage}
            alt="Event Poster"
            sx={{
              width: "100%",
              objectFit: "cover",
              height: "100%",
              borderRadius: 2,
            }}
          />
          {/* Deleted Overlay */}
          {IsDelete && (
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                bgcolor: "rgba(0,0,0,0.5)",
                color: "#fff",
                px: 2,
                py: 1,
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <TbTrash size={20} />
              <Typography variant="body2" fontWeight={600}>
                Deleted
              </Typography>
            </Box>
          )}
        </Box>
        {/* <Box sx={{ width: "max-content", border: "2px dashed #e5e5e5ff"}}>
        </Box> */}
        {/* Card Content */}
        <Box
          sx={{
            width: {
              xs: "55%",
              md: "73%",
            },
            display: "flex",
            flexDirection: "column",
            borderLeft: { xs: "none", md: "2px dashed rgb(229, 229, 229)" },
            pl: 2,
          }}
        >
          <CardContent
            sx={{
              padding: { xs: "0px 0px !important", md: "16px 0px !important" },
            }}
          >
            <Box display="flex" justifyContent="space-between" flexWrap="wrap">
              <Box sx={{ maxWidth: "100%" }}>
                {/* Event Name in Ticket - your orders */}
                <Typography variant="h6" noWrap sx={{ fontWeight: 600 }}>
                  {EventName}
                </Typography>

                {/*  */}
                {/* <Typography variant="body2" noWrap sx={{ mt: 0.5 }}>
                  {EventDate} | {EventTime}
                </Typography> */}
                <Typography variant="body2" noWrap sx={{ mt: 0.5 }}>
                  {EventDate === "Session Pass" ? "Season Pass" : EventDate} |{" "}
                  {EventTime}
                </Typography>
                <Typography variant="body2" noWrap color="text.secondary">
                  {EventAddress}
                </Typography>
                <Typography
                  variant="body2"
                  noWrap
                  sx={{
                    display: { xs: "block", md: "block" },
                  }}
                >
                  Quantity: {BookingTicketQty} Tickets
                </Typography>
              </Box>
              <Box
                sx={{ display: { xs: "block", md: "block" } }}
                textAlign={{ xs: "left", sm: "right" }}
              >
                <Typography variant="body2" noWrap>
                  E-Ticket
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
                      <Box display="flex" alignItems="center" gap={1}>
                        <HiOutlineTicket size={18} />
                        <Typography
                          noWrap
                          variant="body2"
                          fontWeight={600}
                          sx={{
                            color: "#333",
                            fontSize: { xs: "13px", sm: "15px" },
                          }}
                        >
                          {item.TicketName &&
                          item.TicketType &&
                          item.TicketName !== item.TicketType
                            ? item.TicketName
                            : item.TicketType ||
                              item.ComboName ||
                              item.TypeName}
                        </Typography>
                      </Box>
                      <Typography
                        variant="body2"
                        noWrap
                        textAlign="right"
                        sx={{
                          color: "#555",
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
                variant="body2"
                noWrap
                sx={{ fontSize: { xs: "14px", sm: "16px" } }}
              >
                Amount Paid
              </Typography>
              <Typography
                variant="body2"
                fontWeight="bold"
                display="flex"
                alignItems="center"
                noWrap
              >
                <CurrencyRupeeIcon sx={{ fontSize: 16 }} />
                {FinalAmount.toFixed(2)}
              </Typography>
            </Box>

            {/* Available tickets */}
            {!IsDelete && (
              <Box
                mt={1}
                textAlign="center"
                sx={{ display: { xs: "none", md: "block" } }}
              >
                <Chip
                  label={`Available ticket quantity: ${TotalAvailableTicketQty}`}
                  size="small"
                  sx={{
                    backgroundColor: theme.palette.primary.light,
                    color: theme.palette.primary.main,
                    fontWeight: 500,
                  }}
                />
              </Box>
            )}
          </CardContent>
        </Box>
        <Box
          mt={1}
          textAlign="center"
          sx={{ display: { xs: "block", md: "none" } }}
        >
          <Chip
            label={`Available ticket quantity: ${TotalAvailableTicketQty}`}
            size="small"
            sx={{
              backgroundColor: theme.palette.primary.light,
              color: theme.palette.primary.main,
              fontWeight: 500,
              fontSize: "12px",
            }}
          />
        </Box>
      </Card>

      {/* Footer Booking Info */}
      {!IsDelete && (
        <Grid
          container
          size={{ md: 12 }}
          spacing={2}
          sx={{ py: 0.5, mt: 1 }}
          alignItems="flex-start"
          justifyContent="space-between"
        >
          <Grid
            size={{ xs: 12, sm: 12, md: 12 }}
            display="flex"
            gap={2}
            justifyContent="flex-end"
          >
            {/* <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant="caption" color="text.secondary">
              Booking Date & Time
            </Typography>
            <Typography variant="body2" sx={{ fontSize: "13px" }}>
              Apr 11 2025 09:45PM
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant="caption" color="text.secondary">
              Payment Method
            </Typography>
            <Typography variant="body2" sx={{ fontSize: "13px" }}>
              Credit/Debit Card
            </Typography>
          </Grid> */}
            {/* <Grid size={{ xs: 3, sm: 4, md: 6 }}>
            <Typography variant="body2" color="text.secondary">
              Booking ID
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {BookTicketid}
            </Typography>
          </Grid> */}
            <Grid size={{ xs: 8, sm: 8, md: 6 }}>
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

                    border: "1px solid #007aff",
                    color: "#007aff",
                  }}
                  onClick={handleViewBooking}
                >
                  <TbTicket size={20} color="#007aff" />
                  View Booking Info
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      )}
    </Container>
  );
}

export default TicketCard;
