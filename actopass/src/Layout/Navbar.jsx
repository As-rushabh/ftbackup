import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Box, Typography, Menu, MenuItem, IconButton } from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MiscellaneousServicesIcon from "@mui/icons-material/MiscellaneousServices";
export default function Navbar() {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleMenuClick = (path) => {
    navigate(path);
    handleMenuClose();
  };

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
    cursor: "pointer",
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

  const navItems = [
    { to: "/home", label: "Home", icon: <HomeOutlinedIcon fontSize="small" /> },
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
  ];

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
      {navItems.map((item) => (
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

      {/* Services Tab with Dropdown */}
      <Box sx={baseStyle} onClick={handleMenuOpen}>
        <MiscellaneousServicesIcon fontSize="small" />
        <Typography variant="body2" sx={{ fontSize: "16px" }}>
          Services
        </Typography>
        <ExpandMoreIcon fontSize="small" />
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
        MenuListProps={{ onMouseLeave: handleMenuClose }}
      >
        <MenuItem onClick={() => handleMenuClick("/services/rfid")}>
          <MiscellaneousServicesIcon fontSize="small" />
          RFID
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/printing-service")}>
          Printing Service
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/venue")}>
          Venue
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/food")}>
          Food
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/parking")}>
          Parking
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/sponsor")}>
          Sponsor
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/artist-inquiry")}>
          Artist Inquiry
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/artist-info")}>
          Artist Info
        </MenuItem>
        <MenuItem
          onClick={() => handleMenuClick("/services/vendor-regestration")}
        >
          Vendor Regestration
        </MenuItem>
        <MenuItem
          onClick={() => handleMenuClick("/services/testimonial-performance")}
        >
          Testimonial Performance
        </MenuItem>
      </Menu>
    </Box>
  );
}
