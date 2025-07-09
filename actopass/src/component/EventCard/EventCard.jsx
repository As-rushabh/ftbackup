import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Tooltip,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { MdCurrencyRupee } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { images } from "../image";
export default function EventCard({ data }) {
  const navigate = useNavigate();
  const handleClick = () => {
    if (data.eventMasterId) {
      navigate(`/event/${data.eventMasterId}`);
    }
  };
  // const handleClick = () => {
  //   navigate(`/event-details/${data?.eventMasterId}`, {
  //     state: { eventMasterId: data?.eventMasterId },
  //   });
  // };

  // Format price (you can customize this to your needs)
  const price = Number(data?.price);

  const formattedPrice = isNaN(price)
    ? "0.00"
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
      }).format(price);

  const priceWithoutSymbol = formattedPrice.slice(1);
  return (
    <Card
      onClick={handleClick}
      sx={{
        // paddingLeft: "0px !important",
        // paddingRight: "0px !important",
        width: "100%",
        // borderRadius: 2,
        border: "1px solid #dddddd",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow:
          "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: "scale(1.02)",
          boxShadow: 4,
        },
        // overflow: "hidden",
        // boxShadow: 1,
        marginBottom: 2,
        backgroundColor: "#fff",
        cursor: "pointer",
        // transition: "transform 0.3s ease, box-shadow 0.3s ease",
        // "&:hover": {
        //   transform: "scale(1.02)",
        //   boxShadow: 4,
        // },
      }}
    >
      {/* Poster Image */}
      <Box sx={{ position: "relative", height: "max-content" }}>
        <CardMedia
          component="img"
          image={data.image || images.nofound}
          alt={data.title || "Image"}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = images.nofound;
          }}
          sx={{
            width: "100%",
            height: "auto",
            aspectRatio: "733 / 953",
            objectFit: "fill",
          }}
        />
      </Box>

      <CardContent
        sx={{
          px: 2,
          py: 2,
          paddingBottom: "16px !important",
          display: "grid",
          gap: "4px",
        }}
      >
        <Tooltip title={data.title}>
          <Typography
            variant="h1"
            fontWeight="bold"
            noWrap
            sx={{
              fontWeight: 600,
              fontSize: "0.95rem",
              color: "#121212",
              cursor: "default",
            }}
          >
            {data.title}
          </Typography>
        </Tooltip>
        <Box sx={{ display: "flex", alignItems: "center", lineHeight: "0px" }}>
          <MdCurrencyRupee
            style={{ fontSize: "1rem", marginRight: 0, color: "#777" }}
          />
          <Typography
            variant="caption"
            sx={{ color: "#777", fontSize: "1rem" }}
          >
            {isNaN(price)
              ? "0.00"
              : price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
