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

import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DiscountIcon from "@mui/icons-material/LocalOffer";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { theme } from "../../utils/Fonts";
import TermsAndConditions from "./TermsAndConditions";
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
    // if (EventMasterid) {
    //   navigate(`/event/${EventMasterid}`, {
    //     state: { eventMasterId: EventMasterid },
    //   });
    // }

    if (offer?.EventMasterid) {
      const route = offer.IsPremium
        ? `/navratri/${offer.EventMasterid}`
        : `/event/${offer.EventMasterid}`;
      navigate(route);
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
    TermsConditions,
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
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        // boxShadow: 3,
        position: "relative",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        bgcolor: "#fff",
        boxShadow: "0 2px 4px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.08)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        "&:hover": {
          transform: "scale(1.015)",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1), 0 6px 20px rgba(0,0,0,0.1)",
        },
        border: "1px solid #e8acfbff !important",
        // "&:hover": {
        //   transform: "scale(1.02)",
        //   boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
        // },
      }}
    >
      <Box onClick={handleCardClick} sx={{ cursor: "pointer" }}>
        {/* Offer badge */}
        <Box
          sx={{
            position: "absolute",
            top: 12,
            left: 12,
            bgcolor: theme.palette.primary.main,
            // border: "1px solid #fff",
            // border: "1px solid #e8acfbff !important",
            overflow: "hidden",
            color: "#fff",
            px: 2,
            py: 0.5,
            borderRadius: "16px",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 0.5,
            boxShadow: 1,
            zIndex: 2,
          }}
        >
          {getDiscountLabel(offer)}
        </Box>

        {/* Main image */}
        <CardMedia
          component="img"
          image={EventMainImage}
          alt={DisCountCode}
          sx={{
            width: "100%",
            height: "auto",
            // aspectRatio: "2/ 2",
            objectFit: "cover",
            borderBottom: "1px solid #eee",
          }}
        />
      </Box>
      {/* Organizer/brand icon */}
      {/* {OrganizerImage && (
        <Box
          component="img"
          src={OrganizerImage}
          alt="brand"
          sx={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            border: "2px solid #fff",
            position: "absolute",
            bottom: 138,
            left: 12,
            boxShadow: 2,
            backgroundColor: "#fff",
            zIndex: 1,
            objectFit: "cover",
          }}
        />
      )} */}

      <CardContent
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
        onClick={handleCardClick}
      >
        <Stack spacing={1}>
          <Typography variant="body1" fontWeight={700} color="text.primary">
            {DiscountType}
          </Typography>
          {/* Chips */}
          <Box display="flex" flexWrap="wrap" gap={2} >
            {DisCountCode && (
              <Chip
                icon={<DiscountIcon fontSize="small" />}
                label={`Code: ${DisCountCode}`}
                size="medium"
                sx={{ padding: 1 }}
                variant="outlined"
              />
            )}
          </Box>

          {/* <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
            dangerouslySetInnerHTML={{
              __html: Description?.replace(/\r\n/g, "<br />"),
            }}
          /> */}

          {/* Validity */}
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            justifyContent="left"
          >
            <CalendarMonthIcon fontSize="5px" color="text.primary" />
            <Typography variant="body2" color="text.primary">
              {dayjs(ActiveDate).format("DD MMM YYYY")}{" "}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
      <CardContent sx={{ paddingTop: "0", paddingBottom: "0" }}>
        <TermsAndConditions
          termsHtml={String(TermsConditions || "")}
          description={String(Description || "")}
        />
      </CardContent>
    </Card>
  );
};

export default DiscountCard;
