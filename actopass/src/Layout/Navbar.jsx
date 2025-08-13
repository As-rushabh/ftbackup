import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Menu,
  MenuItem,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  useMediaQuery,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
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
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import { images } from "../component/image";
export default function Navbar() {
  const handleLogoClick = () => navigate("/home");
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const isOfferPage = location.pathname === "/discounts-offers";
  const isMobile = useMediaQuery("(max-width:899px)");

  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleMenuClick = (path) => {
    navigate(path);
    handleMenuClose();
    setDrawerOpen(false);
  };
  const linkStyle = {
    position: "relative",
    display: "inline-block",
    color: "black",
    fontSize: "16px",
    textDecoration: "none",
    "&:hover": {
      color: "#A020F0",
    },
    "&::after": {
      content: '""',
      position: "absolute",
      width: 0,
      height: "2px",
      left: 0,
      bottom: -2,
      backgroundColor: "#A020F0",
      transition: "width 0.3s ease",
    },
    "&:hover::after": {
      width: "100%",
    },
  };

  const activeLinkStyle = {
    color: "#A020F0",
    "&::after": {
      width: "100%",
    },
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
  const profileItems = [
    {
      label: "My Account",
      icon: <AccountCircleOutlinedIcon fontSize="small" />,
      path: "/my-account",
    },
    {
      label: "Your Order",
      icon: <ReceiptLongOutlinedIcon fontSize="small" />,
      path: "/your-orders",
    },
  ];

  const navItems = [
    { to: "/", label: "Home", icon: <HomeOutlinedIcon fontSize="small" /> },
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
    // {
    //   to: "/list-your-events",
    //   label: "List Your Events",
    //   icon: <EventNoteOutlinedIcon fontSize="small" />,
    // },
  ];

  const servicesItems = [
    {
      label: "RFID",
      icon: <RssFeedOutlinedIcon fontSize="small" />,
      path: "/services/rfid",
    },
    {
      label: "Printing Service",
      icon: <PrintOutlinedIcon fontSize="small" />,
      path: "/services/printing-service",
    },
    {
      label: "Venue",
      icon: <LocationCityOutlinedIcon fontSize="small" />,
      path: "/services/venue",
    },
    {
      label: "Food",
      icon: <RestaurantOutlinedIcon fontSize="small" />,
      path: "/services/food",
    },
    {
      label: "Parking",
      icon: <LocalParkingOutlinedIcon fontSize="small" />,
      path: "/services/parking",
    },
    {
      label: "Sponsor",
      icon: <EmojiEventsOutlinedIcon fontSize="small" />,
      path: "/services/sponsor",
    },
    {
      label: "Artist Inquiry",
      icon: <PersonSearchOutlinedIcon fontSize="small" />,
      path: "/services/artist-inquiry",
    },
    {
      label: "Artist Info",
      icon: <InfoOutlinedIcon fontSize="small" />,
      path: "/services/artist-info",
    },
    {
      label: "Vendor Regestration",
      icon: <StorefrontOutlinedIcon fontSize="small" />,
      path: "/services/vendor-regestration",
    },
    {
      label: "Testimonial Performance",
      icon: <StarHalfOutlinedIcon fontSize="small" />,
      path: "/services/testimonial-performance",
    },
  ];

  if (isMobile) {
    // MOBILE VERSION - Hamburger Menu + Drawer
    return (
      <>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: isOfferPage ? "flex-end" : "space-between",
            px: 0,
            py: 1.5,
            // borderBottom: "1px solid #ddd",
          }}
        >
          {!isOfferPage && (
            <Box
              component="img"
              onClick={handleLogoClick}
              src={images.logo}
              alt="Logo"
              sx={{
                maxWidth: "150px",
                height: "auto",
                cursor: "pointer",
                verticalAlign: "bottom",
                display: { xs: "block", sm: "block", md: "none" },
              }}
            />
          )}
          <Box>
            <IconButton>
              <SearchIcon />
            </IconButton>
            <IconButton
              onClick={() => setDrawerOpen(true)}
              color="inherit"
              aria-label="open menu"
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Box>

        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
        >
          <Box sx={{ width: 250 }} role="presentation">
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                p: 1,
              }}
            >
              <IconButton onClick={() => setDrawerOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Box>

            <List>
              {navItems.map((item) => (
                <ListItemButton
                  key={item.to}
                  onClick={() => handleMenuClick(item.to)}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              ))}

              <ListItemButton
                onClick={() => handleMenuClick("/discounts-offers")}
              >
                <ListItemIcon>
                  <StarHalfOutlinedIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText primary="Discounts & Offers" />
              </ListItemButton>

              {/* Services Section */}
              <ListItemButton
                onClick={() => setServicesOpen((prev) => !prev)}
                sx={{ pl: 2 }}
              >
                <ListItemIcon>
                  <MiscellaneousServicesIcon />
                </ListItemIcon>
                <ListItemText primary="Services" />
                <ExpandMoreIcon
                  sx={{
                    transform: servicesOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.3s",
                  }}
                />
              </ListItemButton>

              <Collapse in={servicesOpen} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {servicesItems.map(({ label, icon, path }) => (
                    <ListItemButton
                      key={label}
                      sx={{ pl: 4 }}
                      onClick={() => handleMenuClick(path)}
                    >
                      <ListItemIcon>{icon}</ListItemIcon>
                      <ListItemText primary={label} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            </List>

            {/* Divider */}
            <Box sx={{ px: 2, pt: 2, pb: 1 }}>
              <Typography
                variant="subtitle2"
                sx={{ color: "#777", fontSize: "13px" }}
              >
                Account
              </Typography>
            </Box>

            {/* Profile Actions */}
            <List>
              {profileItems.map(({ label, icon, path }) => (
                <ListItemButton
                  key={label}
                  onClick={() => handleMenuClick(path)}
                >
                  <ListItemIcon>{icon}</ListItemIcon>
                  <ListItemText primary={label} />
                </ListItemButton>
              ))}

              {/* Logout Button */}
              <ListItemButton
                onClick={() => {
                  // Your logout logic here
                  localStorage.clear();
                  navigate("/");
                  setDrawerOpen(false);
                }}
              >
                <ListItemIcon>
                  <LogoutIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItemButton>
            </List>
          </Box>
        </Drawer>
      </>
    );
  }

  // DESKTOP / TABLET VERSION
  return (
    <Box
      sx={{
        display: { xs: "none", sm: "none", md: "flex" },
        alignItems: "center",
        justifyContent: "space-between",
        py: 1.5,
      }}
    >
      {/* LEFT SIDE: Main Nav Items */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          flexWrap: "wrap",
        }}
      >
        {navItems
          .filter((item) => item.to !== "/discounts-offers")
          .map((item) => (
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

        {/* Services Dropdown */}
        <Box
          sx={{
            ...baseStyle,
            ...(open ? activeStyle : {}),
          }}
          onClick={handleMenuOpen}
        >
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
          {servicesItems.map(({ label, icon, path }) => (
            <MenuItem key={label} onClick={() => handleMenuClick(path)}>
              {icon}
              {label}
            </MenuItem>
          ))}
        </Menu>
      </Box>

      {/* RIGHT SIDE: Listyourshow and Offers */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
        <NavLink
          to="/list-your-show"
          style={{ textDecoration: "none" }}
          children={({ isActive }) => (
            <Box sx={{ ...linkStyle, ...(isActive ? activeLinkStyle : {}) }}>
              <Typography variant="body2" sx={{ fontSize: "16px !important" }}>
                List Your Show
              </Typography>
            </Box>
          )}
        />

        <NavLink
          to="/discounts-offers"
          style={{ textDecoration: "none" }}
          children={({ isActive }) => (
            <Box sx={{ ...linkStyle, ...(isActive ? activeLinkStyle : {}) }}>
              <Typography variant="body2" sx={{ fontSize: "16px !important" }}>
                Offers
              </Typography>
            </Box>
          )}
        />
      </Box>
    </Box>
  );
}
