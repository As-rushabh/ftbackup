import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
  Stack,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DiscountIcon from "@mui/icons-material/LocalOffer";
import InfoIcon from "@mui/icons-material/Info";
import { theme } from "../../utils/Fonts";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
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

  const handleCardClick = () => {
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
    DiscountType,
    ActiveDate,
    TermsConditions,
    Description,
  } = offer;

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // detect mobile

  return (
    <Card
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        boxShadow: 3,
        position: "relative",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        bgcolor: "#fff",
        "&:hover": {
          transform: "scale(1.02)",
          boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
        },
      }}
    >
      <Box onClick={handleCardClick} sx={{ cursor: "pointer" }}>
        {/* Offer badge */}
        <Typography
          variant="body1"
          sx={{
            position: "absolute",
            top: 12,
            left: 12,
            bgcolor: "#fec705",
            color: "#000",
            px: "10px",
            py: "5px",
            borderRadius: "16px",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 0.5,
            boxShadow: 1,
            zIndex: 2,
          }}
        >
          {getDiscountLabel(offer)}
        </Typography>

        {/* Main image */}
        <CardMedia
          component="img"
          image={EventMainImage}
          alt={DisCountCode}
          sx={{
            width: "100%",
            height: "auto",
            objectFit: "cover",
            borderBottom: "1px solid #eee",
          }}
        />
      </Box>

      {/* Card content */}
      <CardContent sx={{ p: 1, pb: "8px !important" }}>
        <Stack spacing={1.5}>
          {/* Discount Type */}
          <Typography
            variant="subtitle1"
            fontWeight={700}
            color="text.primary"
            lineHeight="1"
            sx={{ fontSize: { xs: "14px" } }}
          >
            {DiscountType}
          </Typography>

          {/* Discount Code */}
          {DisCountCode && (
            <Stack direction="row" spacing={1} alignItems="center">
              <LocalOfferIcon
                sx={{
                  fontSize: { xs: 16, sm: 18, md: 18 },
                  color: "text.darker",
                }}
              />
              <Box
                sx={{
                  display: "flex",
                  // flexWrap: "wrap",
                  // flexDirection: { xs: "column", sm: "row", md: "row" },
                  gap: { xs: 0.5, sm: 1, md: 1 },
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ fontSize: { xs: "12px" }, fontWeight: "800" }}
                  color="text.darker"
                >
                  Code:
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    ...(isMobile && {
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: "100%",
                    }),
                    fontSize: { xs: "12px" },
                  }}
                  color="text.priamry"
                >
                  <b>{DisCountCode}</b>
                </Typography>
              </Box>
            </Stack>
          )}

          {/* Validity Date */}
          <Stack direction="row" spacing={1} alignItems="center">
            <CalendarMonthIcon
              sx={{
                fontSize: { xs: 16, sm: 18, md: 18 },
                color: "text.darker",
              }}
            />
            <Typography
              variant="body2"
              color="text.darker"
              sx={{ fontSize: { xs: "12px" }, fontWeight: "800" }}
            >
              {dayjs(ActiveDate).format("DD MMM YYYY")}
            </Typography>
          </Stack>

          {/* View Terms & Conditions */}
          {/* <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{
              mt: 0.5,
              cursor: "pointer",
              "&:hover": { textDecoration: "underline" },
            }}
            onClick={(e) => e.stopPropagation()} // prevent card click navigation
          >
            <InfoIcon
              sx={{
                fontSize: { xs: 16, sm: 18, md: 18 },
                color: "action.active",
              }}
            />
            <Typography
              variant="body2"
              color="text.darker"
              noWrap={isMobile} // ellipsis only on mobile
              sx={{
                ...(isMobile && {
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: "100%",
                }),
                fontSize: { xs: "12px" },
              }}
            >
              View Terms & Conditions
            </Typography>
          </Stack> */}
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{
              mt: 0.5,
              cursor: "pointer",
              // "&:hover": { textDecoration: "underline" },
            }}
            onClick={(e) => e.stopPropagation()} // prevent card click navigation
          >
            <TermsAndConditions
              variant="body2"
              color="text.darker"
              noWrap={isMobile}
              termsHtml={String(TermsConditions || "")}
              description={String(Description || "")}
            />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default DiscountCard;
