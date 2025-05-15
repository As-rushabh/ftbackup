import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Box, Typography, Menu, MenuItem, IconButton } from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
<<<<<<< HEAD
import MiscellaneousServicesIcon from "@mui/icons-material/MiscellaneousServices"; 

import RssFeedOutlinedIcon from "@mui/icons-material/RssFeedOutlined"; 
import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined"; 
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined"; 
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined"; 
import LocalParkingOutlinedIcon from "@mui/icons-material/LocalParkingOutlined"; 
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined"; 
import PersonSearchOutlinedIcon from "@mui/icons-material/PersonSearchOutlined";  
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import StarHalfOutlinedIcon from "@mui/icons-material/StarHalfOutlined"; 
 
=======
import MiscellaneousServicesIcon from "@mui/icons-material/MiscellaneousServices";
>>>>>>> bce01379ba3b3e4fa7b829a1ca085fa7018878c2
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
      <Box sx={{
    ...baseStyle,
    ...(open ? activeStyle : {}),
  }} onClick={handleMenuOpen}>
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
  PaperProps={{
    sx: {
      "& .MuiMenuItem-root": {
        display: "flex",
        alignItems: "center",
        gap: 1,
        fontWeight: 500,
        fontFamily: "DM Sans, sans-serif",
        fontSize: "14px",
        color: "#000",
        transition: "color 0.3s",
        "& svg": {
          color: "#000",
          transition: "color 0.3s",
        },
        "&:hover": {
          color: "#9c27b0",
        },
        "&:hover svg": {
          color: "#9c27b0",
        },
      },
    },
  }}
      >
        <MenuItem onClick={() => handleMenuClick("/services/rfid")}>
<<<<<<< HEAD
          <RssFeedOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
=======
          <MiscellaneousServicesIcon fontSize="small" />
>>>>>>> bce01379ba3b3e4fa7b829a1ca085fa7018878c2
          RFID
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/printing-service")}>
          <PrintOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
          Printing Service
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/venue")}>
          <LocationCityOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
          Venue
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/food")}>
          <RestaurantOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
          Food
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/parking")}>
          <LocalParkingOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
          Parking
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/sponsor")}>
          <EmojiEventsOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
          Sponsor
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/artist-inquiry")}>
          <PersonSearchOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
          Artist Inquiry
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/artist-info")}>
          <InfoOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
          Artist Info
        </MenuItem>
<<<<<<< HEAD
        <MenuItem onClick={() => handleMenuClick("/services/vendor-regestration")}>
          <StorefrontOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
          Vendor Registration
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("/services/testimonial-performance")}>
          <StarHalfOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
=======
        <MenuItem
          onClick={() => handleMenuClick("/services/vendor-regestration")}
        >
          Vendor Regestration
        </MenuItem>
        <MenuItem
          onClick={() => handleMenuClick("/services/testimonial-performance")}
        >
>>>>>>> bce01379ba3b3e4fa7b829a1ca085fa7018878c2
          Testimonial Performance
        </MenuItem>
      </Menu>
    </Box>
  );
}
