import React from "react";
import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import { images } from "../image";
export default function EventCard({ data }) {
  return (
    <Card
      sx={{
        borderRadius: 2,
        boxShadow: 2,
        mb: 3,

        display: "flex",
        flexDirection: "column",
        justifyContent: "center",

        alignItems: "center",
        backgroundColor: "#fff",

        width: "100%",
        cursor: "pointer",
        "&:hover": {
          boxShadow: 4,
          transition: "all 0.3s ease-in-out",
          "& .priceText": {
            color: "#0f8ff2",

            transition: "all 0.3s ease-in-out",
          },
        },
      }}
    >
      <CardMedia
        component="img"
        height="140"
        image={data.image}
        alt={data.title}
        sx={{
          borderRadius: "8px 8px 0 0",
          transition: "transform 0.3s ease-in-out",
          "&:hover": {
            transform: "scale(1.02)",
          },
        }}
      />
      <CardContent>
        <Typography
          variant="subtitle1"
          noWrap
          sx={{
            fontFamily: "'Lexend Deca', sans-serif",
            fontWeight: 700,
            fontSize: "20px",
            color: "#232323",
          }}
        >
          {data.title.length > 20
            ? `${data.title.slice(0, 20)}...`
            : data.title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontFamily: "'DM Sans', sans-serif",
            color: "#232323",
            fontWeight: 600,
            mt: 0.5,
          }}
          className="priceText"
        >
          Rs. {data.price}
        </Typography>
      </CardContent>
    </Card>
  );
}
