import React from "react";
import { NavLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import Container from "@mui/material/Container";
export default function Navbar() {
  // Common style for links
  const navItemStyle = {
    display: "flex",
    alignItems: "center",
    gap: 0.5,
    position: "relative",
    family: "DM Sans, sans-serif",
    fontSize: "16px",
    fontWeight: 900,
    color: "#000000",
    textDecoration: "none",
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
      <Link to="/home" style={{ textDecoration: "none" }}>
        <Box sx={navItemStyle}>
          <HomeOutlinedIcon fontSize="small" />
          <Typography variant="body2" sx={{ fontSize: "16px" }}>
            Home
          </Typography>
        </Box>
      </Link>

      <Link to="/explore" style={{ textDecoration: "none" }}>
        <Box sx={navItemStyle}>
          <TravelExploreOutlinedIcon fontSize="small" />
          <Typography variant="body2" sx={{ fontSize: "16px" }}>
            Explore
          </Typography>
        </Box>
      </Link>

      <Link to="/about" style={{ textDecoration: "none" }}>
        <Box sx={navItemStyle}>
          <InfoOutlinedIcon fontSize="small" />
          <Typography variant="body2" sx={{ fontSize: "16px" }}>
            About Us
          </Typography>
        </Box>
      </Link>

      <Link to="/blog" style={{ textDecoration: "none" }}>
        <Box sx={navItemStyle}>
          <ArticleOutlinedIcon fontSize="small" />
          <Typography variant="body2" sx={{ fontSize: "16px" }}>
            Blog
          </Typography>
        </Box>
      </Link>

      <Link to="/list_Your_Events" style={{ textDecoration: "none" }}>
        <Box sx={navItemStyle}>
          <EventNoteOutlinedIcon fontSize="small" />
          <Typography variant="body2" sx={{ fontSize: "16px" }}>
            List Your Events
          </Typography>
        </Box>
      </Link>
    </Box>
  );
}
