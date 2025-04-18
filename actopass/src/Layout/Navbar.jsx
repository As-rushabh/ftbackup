import React from "react";
import { NavLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";

export default function Navbar() {
  const baseStyle = {
    display: "flex",
    alignItems: "center",
    gap: 0.5,
    position: "relative",
    fontFamily: "DM Sans, sans-serif",
    fontSize: "16px",
    fontWeight: 900,
    textDecoration: "none",
    color: "#000000",
    transition: "color 0.3s",
    "&::after": {
      content: '""',
      position: "absolute",
      bottom: -2,
      left: "20px",
      width: 0,
      height: 2,
      backgroundColor: "#9c27b0",
      transition: "width 0.5s ease-in-out",
    },
    "&:hover": {
      color: "#9c27b0",
    },
    "&:hover::after": {
      width: "80%",
    },
  };

  const activeStyle = {
    color: "#9c27b0",
    "&::after": {
      width: "80%",
    },
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: { xs: "center", md: "flex-start" },
        gap: 4,
        py: 1.5,
        px: 2,
        flexWrap: "wrap",
      }}
    >
      {[
        {
          to: "/home",
          label: "Home",
          icon: <HomeOutlinedIcon fontSize="small" />,
        },
        {
          to: "/explore",
          label: "Explore",
          icon: <TravelExploreOutlinedIcon fontSize="small" />,
        },
        {
          to: "/about",
          label: "About Us",
          icon: <InfoOutlinedIcon fontSize="small" />,
        },
        {
          to: "/blog",
          label: "Blog",
          icon: <ArticleOutlinedIcon fontSize="small" />,
        },
        {
          to: "/list-your-events",
          label: "List Your Events",
          icon: <EventNoteOutlinedIcon fontSize="small" />,
        },
      ].map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          style={{ textDecoration: "none" }}
          children={({ isActive }) => (
            <Box sx={{ ...baseStyle, ...(isActive ? activeStyle : {}) }}>
              {item.icon}
              <Typography variant="body2" sx={{ fontSize: "16px" }}>
                {item.label}
              </Typography>
            </Box>
          )}
        />
      ))}
    </Box>
  );
}
