import React from "react";
import {
  Container,
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Divider,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Link,
  Skeleton,
} from "@mui/material";

import { useParams, useLocation, useNavigate } from "react-router-dom";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import NearMeIcon from "@mui/icons-material/NearMe";
import {
  useGetTicketByIdQuery,
  useGetTicketSessionTypeQuery,
} from "../../Redux/Apislice/TickitSlice";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import EventIcon from "@mui/icons-material/Event";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { generateSlug } from "../../utils/generateSlug";
import SponsorGrid from "./SponsorCarousel";
import SponsorSlider from "./SponsorSlider";
import { sub } from "date-fns";

export default function TicketDetail() {
  const navigate = useNavigate();
  const { BookTicketid } = useParams();
  const location = useLocation();
  const EventMasterid = location.state?.EventMasterid;
  const TicketType = location.state?.ticketType || "defaultType";
  let data, isLoading;

  if (TicketType === "Session Pass") {
    ({ data, isLoading } = useGetTicketSessionTypeQuery({
      eventMasterId: BookTicketid,
    }));
  } else {
    ({ data, isLoading } = useGetTicketByIdQuery(BookTicketid));
  }

  if (isLoading || !data || !data.length) {
    return (
      <Container maxWidth="sm" sx={{ py: 6 }}>
        <Card
          sx={{
            borderRadius: 3,
            boxShadow: "0 6px 24px rgba(0, 0, 0, 0.1)",
            p: 3,
          }}
        >
          <Box display="flex" gap={2} mb={2}>
            <Skeleton
              variant="rectangular"
              width={120}
              height={160}
              sx={{ borderRadius: 2 }}
            />
            <Box flex={1}>
              <Skeleton variant="text" width="80%" height={30} />
              <Skeleton variant="text" width="60%" height={20} />
              <Skeleton variant="text" width="90%" height={20} />
              <Skeleton variant="text" width="70%" height={20} />
              <Skeleton variant="text" width="40%" height={20} />
            </Box>
          </Box>

          {[...Array(2)].map((_, i) => (
            <Box key={i} mb={2}>
              <Skeleton
                variant="rectangular"
                height={60}
                sx={{ borderRadius: 2 }}
              />
              <Skeleton variant="text" width="50%" height={20} sx={{ mt: 1 }} />
              <Skeleton
                variant="rectangular"
                height={120}
                sx={{ borderRadius: 2, mt: 1 }}
              />
            </Box>
          ))}
        </Card>
      </Container>
    );
  }

  const ticketDetail = data[0];
  const {
    EventMainImage,
    DisplayBookTicketId,
    EventName,
    EventDate,
    EventTime,
    EventAddress,
    CityName,
    SubDetails,
    BookingTicketQty,
    DiscountAmount,
    SubBannerDeatils,
    DisCountCode,
    TotalAmount,
    ICON,
  } = ticketDetail;

  return (
    <Container
      maxWidth="lg"
      sx={{
        py: { xs: 2, md: 6 },
        backgroundColor: "#ffffff",
        minHeight: "100vh",
      }}
    >
      <Card
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          maxWidth: "500px",
          m: "0 auto",
          borderRadius: 3,
          boxShadow: "0px 6px 20px rgba(0,0,0,0.08)",
          gap: { xs: 2, sm: 2, md: 3 },
          p: 3,
          backgroundColor: "#ffffff",
        }}
      >
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: { xs: 2, sm: 3 },
            flexWrap: "nowrap",
            alignItems: { xs: "center", sm: "flex-start" },
            width: "100%",
          }}
        >
          {/* Image */}
          <CardMedia
            component="img"
            sx={{
              width: { xs: "100%", sm: "35%", md: "35%" },
              borderRadius: 2,
              objectFit: "cover",
              aspectRatio: "2 / 3",
              maxWidth: { xs: "100%", sm: "150px", md: "180px" },
              minWidth: { sm: "100px" },
            }}
            image={EventMainImage}
            alt="Event Poster"
          />

          {/* Info */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderLeft: { xs: "none", sm: "2px dashed rgb(229, 229, 229)" },
              pl: { xs: 0, sm: 3 },
              pt: { xs: 2, sm: 0 },
              width: "100%",
            }}
          >
            <CardContent sx={{ flex: 1, px: 0, py: 0 }}>
              <Typography
                variant="body2"
                sx={{ fontWeight: 500, color: "#333" }}
              >
                {DisplayBookTicketId}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: "#333" }}>
                {EventName}
              </Typography>

              <Typography
                variant="body2"
                mt={1}
                sx={{ color: "#333", display: "flex", alignItems: "center" }}
              >
                <ConfirmationNumberIcon
                  sx={{ color: "#4caf50", fontSize: 18, mr: 1 }}
                />
                Quantity: {BookingTicketQty} Tickets
              </Typography>

              {/* Date */}
              <Typography
                variant="body2"
                mt={0.5}
                sx={{
                  color: "#333",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                }}
              >
                {EventDate && (
                  <>
                    <EventIcon sx={{ color: "#2196f3", fontSize: 18, mr: 1 }} />
                    <Typography
                      variant="body2"
                      component="span"
                      sx={{ color: "#333" }}
                    >
                      {new Date(EventDate).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </Typography>
                  </>
                )}
              </Typography>

              {/* Time */}
              <Typography
                variant="body2"
                mt={0.5}
                sx={{
                  color: "#333",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                }}
              >
                {EventTime && (
                  <>
                    <AccessTimeIcon
                      sx={{ color: "#ff9800", fontSize: 18, mr: 1 }}
                    />
                    <Typography
                      component="span"
                      variant="body2"
                      sx={{ color: "#333" }}
                    >
                      {EventTime}
                    </Typography>
                  </>
                )}
              </Typography>

              {/* Address */}
              <Typography
                variant="body2"
                mt={0.5}
                sx={{
                  color: "#333",
                  display: "flex",
                  alignItems: "flex-start",
                }}
              >
                <LocationOnIcon
                  sx={{ color: "#f44336", fontSize: 18, mr: 1 }}
                />
                Address: {EventAddress}
              </Typography>

              {/* Location Link */}
              <Typography
                variant="body2"
                component="div"
                color="text.secondary"
                mt={0.5}
              >
                <Link
                  href={`https://www.google.com/maps?q=${encodeURIComponent(
                    EventAddress
                  )}`}
                  target="_blank"
                  display="flex"
                  alignItems="center"
                  rel="noopener noreferrer"
                  sx={{ color: "purple", textDecoration: "underline" }}
                >
                  Location
                  <NearMeIcon sx={{ fontSize: 16, ml: 0.5 }} />
                </Link>
              </Typography>
            </CardContent>
          </Box>
        </Box>

        {/* Ticket Accordions */}
        {SubDetails.map((ticket, index) => (
          <Accordion
            key={ticket.BookTicketDeatilsid || index}
            defaultExpanded
            sx={{
              border: "1px solid #e0e0e0",
              boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)",
              borderRadius: 2,
              backgroundColor: "#fafafa",
              overflow: "hidden",
              mt: 2,
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls={`panel-${index}-content`}
              id={`panel-${index}-header`}
            >
              <Box sx={{ my: 1 }}>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  fontWeight="bold"
                >
                  {ticket.BookingTicketQty} Ticket(s)
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {ticket.TicketName &&
                  ticket.TicketType &&
                  ticket.TicketName !== ticket.TicketType
                    ? ticket.TicketName
                    : ticket.TicketType || ticket.ComboName || ticket.TypeName}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Booking ID: {ticket.BookingId}
                </Typography>

                <Box mt={2} display="flex" gap={1} flexWrap="wrap">
                  <Chip
                    label={`${ticket.AvailableTicketQty} Available`}
                    color="success"
                    size="small"
                  />
                  <Chip
                    label={`${ticket.SacnneTicketQty} Scanned`}
                    color="error"
                    size="small"
                  />
                  <Chip
                    label={`${ticket.BookingTicketQty} Total`}
                    color="primary"
                    size="small"
                  />
                </Box>
              </Box>
            </AccordionSummary>

            <AccordionDetails>
              {/* QR Code Section */}
              <Box
                mt={2}
                mb={1}
                display="flex"
                justifyContent="center"
                alignItems="center"
                sx={{
                  backgroundColor:
                    ticket.SacnneTicketQty >= ticket.BookingTicketQty ||
                    ticket.Expired === "Yes"
                      ? "#e0e0e0"
                      : "#f0f0f0",
                  p: 2,
                  borderRadius: 2,
                  width: "fit-content",
                  mx: "auto",
                  boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.1)",
                  opacity:
                    ticket.SacnneTicketQty >= ticket.BookingTicketQty ||
                    ticket.Expired === "Yes"
                      ? 0.5
                      : 1,
                  pointerEvents:
                    ticket.SacnneTicketQty >= ticket.BookingTicketQty ||
                    ticket.Expired === "Yes"
                      ? "none"
                      : "auto",
                  position: "relative",
                }}
              >
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${ticket.ORCode}`}
                  alt="QR Code"
                  style={{
                    width: 120,
                    height: 120,
                    filter:
                      ticket.SacnneTicketQty >= ticket.BookingTicketQty ||
                      ticket.Expired === "Yes"
                        ? "grayscale(100%)"
                        : "none",
                  }}
                  loading="lazy"
                />

                {ticket.Expired === "Yes" && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      backgroundColor: "rgba(0, 0, 0, 0.6)",
                      borderRadius: 2,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexDirection: "column",
                      color: "#fff",
                      fontWeight: "bold",
                      fontSize: 14,
                      textAlign: "center",
                      px: 1,
                      backdropFilter: "blur(2px)",
                    }}
                  >
                    <Typography variant="body2" sx={{ fontSize: 16 }}>
                      Expired
                    </Typography>
                    {ticket.BloodType && (
                      <Typography variant="caption" sx={{ mt: 0.5 }}>
                        Blood Type: {ticket.BloodType}
                      </Typography>
                    )}
                  </Box>
                )}
              </Box>
            </AccordionDetails>
          </Accordion>
        ))}

        {/* Separate Accordion for Ticket Price, Discount, Total */}
        <Accordion
          defaultExpanded
          sx={{
            border: "1px solid #e0e0e0",
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.04)",
            borderRadius: 2,
            backgroundColor: "#fafafa",
            mt: 3,
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="price-panel-content"
            id="price-panel-header"
          >
            <Typography variant="h6" fontWeight="bold">
              Price Details
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {/* Ticket Price */}
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={1}
            >
              <Typography variant="subtitle2" color="text.secondary">
                Ticket Price
              </Typography>
              <Typography
                variant="subtitle2"
                fontWeight="bold"
                display="flex"
                alignItems="center"
                color="#212121"
              >
                <CurrencyRupeeIcon sx={{ fontSize: 16, mr: 0.3 }} />
                {ticketDetail.TotalAmount ||
                  SubDetails.map((item) => item.BookingAmount)}
              </Typography>
            </Box>

            {/* Discount Amount */}
            {DiscountAmount > 0 && (
              <>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1}
                >
                  <Typography variant="subtitle2" color="text.secondary">
                    Discount Amount ({DisCountCode})
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    fontWeight="bold"
                    display="flex"
                    alignItems="center"
                    color="#212121"
                  >
                    - <CurrencyRupeeIcon sx={{ fontSize: 16, mr: 0.3 }} />
                    {DiscountAmount}
                  </Typography>
                </Box>

                {/* Total After Discount */}

                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1}
                >
                  <Typography variant="subtitle2" color="text.secondary">
                    Total Amount
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    fontWeight="bold"
                    display="flex"
                    alignItems="center"
                    color="#212121"
                  >
                    <CurrencyRupeeIcon sx={{ fontSize: 16, mr: 0.3 }} />
                    {DiscountAmount - ticketDetail.TotalAmount}
                  </Typography>
                </Box>
              </>
            )}
          </AccordionDetails>
        </Accordion>
      </Card>

      {/* Sponsor Static Banner Section */}
      <SponsorSlider
        SubBannerDeatils={SubBannerDeatils}
        navigate={navigate}
        generateSlug={generateSlug}
      />
      <SponsorGrid eventId={EventMasterid} />
    </Container>
  );
}
