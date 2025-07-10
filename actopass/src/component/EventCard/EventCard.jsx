import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  Tooltip,
} from "@mui/material";
import { MdCurrencyRupee } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { images } from "../image"; // your local image fallback

export default function EventCard({ data }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (data?.EventMasterid) {
      navigate(`/event/${data.EventMasterid}`);
    }
  };

  const price = Number(data?.price);
  const formattedPrice = isNaN(price)
    ? "0.00"
    : price.toLocaleString("en-IN", { minimumFractionDigits: 0 });

  const startDate = data?.EventStartDate ? new Date(data.EventStartDate) : null;

  const formattedStartDate =
    startDate && !isNaN(startDate)
      ? startDate.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "11 Jul - 31 Jul, 10AM";

  return (
    <Card
      onClick={handleClick}
      sx={{
        width: "100%",
        borderRadius: "20px",
        overflow: "hidden",
        position: "relative",
        background: "#fff",
        cursor: "pointer",
        transform: "translateY(0px)",
        opacity: 0,
        animation: "fadeSlideIn 0.6s ease forwards",
        animationDelay: `${Math.random() * 0.3}s`,
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 14px 30px rgba(0,0,0,0.15)",
        },
        "& .card-img": {
          transition: "transform 0.5s ease",
        },
        "&:hover .card-img": {
          transform: "scale(1.02)",
        },
        "&:hover .overlay": {
          opacity: 1,
        },
        "@keyframes fadeSlideIn": {
          from: { opacity: 0, transform: "translateY(20px)" },
          to: { opacity: 1, transform: "translateY(0px)" },
        },
      }}
    >
      {/* Sold Out Ribbon */}
      {!data?.isActive && (
        <Box
          sx={{
            position: "absolute",
            top: 12,
            right: -40,
            background: "#f44336",
            color: "#fff",
            px: 1,
            py: "2px",
            fontSize: "0.75rem",
            fontWeight: 700,
            transform: "rotate(45deg)",
            width: 120,
            textAlign: "center",
            zIndex: 10,
          }}
        >
          Sold Out
        </Box>
      )}

      {/* Image */}
      <Box
        component="img"
        src={data?.image || images.nofound}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = images.nofound;
        }}
        alt={data?.title || "Event Image"}
        sx={{
          height: "100%",
          width: "100%",
          objectFit: "cover",
        }}
      />

      {/* Card Content */}
      <CardContent sx={{ pt: 1.5, px: 1.5, pb: 1.2 }}>
        {/* Start Date */}
        <Typography
          variant="caption"
          sx={{
            color: "#8b8123",
            fontSize: "13px",
            fontWeight: "500",
            mb: 0.5,
            display: "block",
          }}
        >
          Starts: {formattedStartDate}
        </Typography>

        {/* Title */}
        <Tooltip title={data?.title || "Event Title"} placement="top">
          <Typography
            variant="subtitle2"
            fontWeight={600}
            noWrap
            sx={{ fontSize: "0.95rem", mb: 0.5 }}
          >
            {data.title}
          </Typography>
        </Tooltip>
        {/* Venue */}
        {/* {data?.VenueName && (
          <Typography
            variant="caption"
            sx={{ color: "#6B7280", fontSize: "0.75rem", mt: 0.3 }}
          >
            {data.VenueName} ||  "Oh!Max Dream World Theme Park, Greater Noida"
          </Typography>
        )} */}
        <Typography
          variant="caption"
          sx={{
            color: "#6B7280",
            fontSize: "0.75rem",
            display: "block",
            mb: 0.5,
          }}
        >
          Oh!Max Dream World Theme Park
        </Typography>
        {/* Price */}
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "0.9rem",
            color: "#2E7D32",
            display: "flex",
            alignItems: "center",
            mt: 0.5,
          }}
        >
          <MdCurrencyRupee style={{ fontSize: "1rem", marginRight: 2 }} />
          {formattedPrice}
        </Typography>

        {/* Organizer */}
        {/* {data?.OrganizerName && (
          <Typography 
            variant="caption"
            sx={{ color: "#6B7280", fontSize: "0.75rem", mt: 0.5 }}
          >
            By {data.OrganizerName}
          </Typography>
        )} */}

        {/* Tags: Category + Days Left */}
        {/* <Box sx={{ mt: 0.5 }}>
          <Chip
            label={data.EventCategory || "Category"}
            size="small"
            sx={{
              mt: 0.5,
              fontSize: "11px",
              fontWeight: 500,
              px: 0.75,
              height: 24,
              backgroundColor: "#E3F2FD",
              color: "#1976D2",
            }}
          />
        </Box> */}
      </CardContent>
    </Card>
  );
}
