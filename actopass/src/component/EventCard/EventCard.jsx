import React from "react";
import { Card, CardMedia, CardContent, Typography, Box } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { MdCurrencyRupee } from "react-icons/md";
export default function EventCard({ data }) {
  return (
    <Card
      sx={{
        width: "100%",
        borderRadius: 2,
        overflow: "hidden",
        boxShadow: 1,
        marginBottom: 2,
        backgroundColor: "#fff",
        cursor: "pointer",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: "scale(1.02)",
          boxShadow: 4,
        },
      }}
    >
      {/* Poster Image */}
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          image={data.image}
          alt={data.title}
          sx={{
            objectFit: "fill",
            width: "100%",
          }}
        />
        {/* Rating Strip */}
        {/* <Box
          sx={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            backgroundColor: "#000",
            color: "#fff",
            px: 1.5,
            py: 0.5,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <StarIcon sx={{ fontSize: 16, color: "#f44336" }} />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {data.rating}/10
          </Typography>
          <Typography variant="caption" sx={{ color: "#aaa", fontWeight: 400 }}>
            {data.votes} Votes
          </Typography>
        </Box> */}
      </Box>

      {/* Title + Genre */}
      <CardContent sx={{ px: 1.5, pt: 1, pb: 0 }}>
        <Typography
          variant="subtitle1"
          noWrap
          sx={{
            fontWeight: 600,
            fontSize: "0.95rem",
            color: "#121212",
          }}
        >
          {data.title}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <MdCurrencyRupee
            style={{ color: "#777", fontSize: "1rem", marginRight: 2 }}
          />
          <Typography
            variant="caption"
            sx={{ color: "#777", fontSize: "0.8rem" }}
          >
            {data.price}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
