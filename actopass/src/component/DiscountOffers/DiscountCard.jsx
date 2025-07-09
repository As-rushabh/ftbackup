import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
  Stack,
  Box,
  Divider,
  Tooltip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DiscountIcon from "@mui/icons-material/LocalOffer";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const getDiscountLabel = (offer) => {
  if (offer.DiscountValueType === "Percentage") {
    return `${offer.DiscountValue_PerCentage}% OFF`;
  } else if (offer.DiscountValueType === "Amount") {
    return `₹${offer.DiscountValue_Amount} OFF`;
  } else if (offer.DiscountValueType === "Free") {
    return "FREE";
  }
  return offer.DiscountType || "Offer";
};

const DiscountCard = ({ offer }) => {
  const navigate = useNavigate();
  const { EventMasterid } = offer;

  const handleCardClick = () => {
    if (EventMasterid) {
      navigate(`/event/${EventMasterid}`, {
        state: { eventMasterId: EventMasterid },
      });
    }
  };
  const {
    EventMainImage,
    DisCountCode,
    Description,
    DiscountType,
    DiscountValueType,
    MinimumPurchaseType,
    ActiveDate,
    ValidTillDate,
    OrganizerImage,
  } = offer;
  const formattedValidity = ValidTillDate
    ? `Valid till ${new Date(ValidTillDate).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })} ${new Date(ValidTillDate).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      })}`
    : "Valid till date not available";

  return (
    <Card
      onClick={handleCardClick}
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        boxShadow: 2,
        position: "relative",
        transition: "transform 0.3s ease",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        "&:hover": {
          transform: "scale(1.02)",
        },
      }}
    >
      {/* Offer badge */}
      <Box
        sx={{
          position: "absolute",
          top: 10,
          left: 10,
          bgcolor: "primary.main",
          color: "#fff",
          px: 1.2,
          py: 0.5,
          borderRadius: 1,
          fontSize: 12,
          fontWeight: 600,
          zIndex: 0,
        }}
      >
        {getDiscountLabel(offer)}
      </Box>

      {/* Main image */}
      <CardMedia
        component="img"
        height="150"
        image={EventMainImage}
        alt={DisCountCode}
        sx={{ objectFit: "cover" }}
      />

      {/* Organizer/brand icon */}
      {OrganizerImage && (
        <Box
          component="img"
          src={OrganizerImage}
          alt="brand"
          sx={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "2px solid white",
            position: "absolute",
            bottom: 150,
            left: 10,
            bgcolor: "#fff",
            objectFit: "contain",
          }}
        />
      )}

      <CardContent
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
      >
        <Stack spacing={1}>
          <Typography variant="subtitle1" fontWeight={600}>
            {DiscountType}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              minHeight: 60,
            }}
            dangerouslySetInnerHTML={{
              __html: Description?.replace(/\r\n/g, "<br />"),
            }}
          />

          {/* Chips */}
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {DisCountCode && (
              <Chip
                icon={<DiscountIcon fontSize="small" />}
                label={`Code: ${DisCountCode}`}
                size="small"
                variant="outlined"
              />
            )}
            {MinimumPurchaseType && (
              <Chip
                label={MinimumPurchaseType}
                size="small"
                variant="outlined"
              />
            )}
          </Stack>

          {/* Validity */}
          <Stack direction="row" spacing={1} alignItems="center" mt={1}>
            <CalendarMonthIcon fontSize="small" color="action" />
            <Typography variant="caption" color="text.secondary">
              {/* {formattedValidity} ||  */}
              {ActiveDate}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default DiscountCard;
