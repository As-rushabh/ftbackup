// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { Box, Typography, Menu, MenuItem, IconButton } from "@mui/material";
// import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
// import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";
// import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
// import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
// import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import { useLocation } from "react-router-dom";

// import MiscellaneousServicesIcon from "@mui/icons-material/MiscellaneousServices";

// import RssFeedOutlinedIcon from "@mui/icons-material/RssFeedOutlined";
// import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
// import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
// import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
// import LocalParkingOutlinedIcon from "@mui/icons-material/LocalParkingOutlined";
// import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
// import PersonSearchOutlinedIcon from "@mui/icons-material/PersonSearchOutlined";
// import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
// import StarHalfOutlinedIcon from "@mui/icons-material/StarHalfOutlined";

// export default function Navbar() {
//   const navigate = useNavigate();
//   const [anchorEl, setAnchorEl] = useState(null);
//   const open = Boolean(anchorEl);
//   const location = useLocation();
//   const isServicePath = location.pathname.startsWith("/services");
//   const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
//   const handleMenuClose = () => setAnchorEl(null);
//   const handleMenuClick = (path) => {
//     navigate(path);
//     handleMenuClose();
//   };

//   const baseStyle = {
//     display: "flex",
//     alignItems: "center",
//     gap: 0.5,
//     position: "relative",
//     fontFamily: "DM Sans, sans-serif",
//     fontSize: "16px",
//     fontWeight: 900,
//     textDecoration: "none",
//     color: "#000000",
//     transition: "color 0.3s",
//     cursor: "pointer",
//     "&::after": {
//       content: '""',
//       position: "absolute",
//       bottom: -2,
//       left: "20px",
//       width: 0,
//       height: 2,
//       backgroundColor: "#9c27b0",
//       transition: "width 0.5s ease-in-out",
//     },
//     "&:hover": {
//       color: "#9c27b0",
//     },
//     "&:hover::after": {
//       width: "80%",
//     },
//   };

//   const activeStyle = {
//     color: "#9c27b0",
//     "&::after": {
//       width: "80%",
//     },
//   };

//   const navItems = [
//     { to: "/", label: "Home", icon: <HomeOutlinedIcon fontSize="small" /> },
//     {
//       to: "/explore",
//       label: "Explore",
//       icon: <TravelExploreOutlinedIcon fontSize="small" />,
//     },
//     {
//       to: "/about",
//       label: "About Us",
//       icon: <InfoOutlinedIcon fontSize="small" />,
//     },
//     {
//       to: "/blog",
//       label: "Blog",
//       icon: <ArticleOutlinedIcon fontSize="small" />,
//     },
//     {
//       to: "/list-your-events",
//       label: "List Your Events",
//       icon: <EventNoteOutlinedIcon fontSize="small" />,
//     },
//   ];

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         alignItems: "center",
//         justifyContent: { xs: "center", md: "flex-start" },
//         gap: 4,
//         py: 1.5,
//         px: 2,
//         flexWrap: "wrap",
//       }}
//     >
//       {navItems.map((item) => (
//         <NavLink
//           key={item.to}
//           to={item.to}
//           style={{ textDecoration: "none" }}
//           children={({ isActive }) => (
//             <Box sx={{ ...baseStyle, ...(isActive ? activeStyle : {}) }}>
//               {item.icon}
//               <Typography variant="body2" sx={{ fontSize: "16px" }}>
//                 {item.label}
//               </Typography>
//             </Box>
//           )}
//         />
//       ))}

//       {/* Services Tab with Dropdown */}
//       <Box
//         sx={{
//           ...baseStyle,
//           ...(open || isServicePath ? activeStyle : {}),
//         }}
//         onClick={handleMenuOpen}
//       >
//         <MiscellaneousServicesIcon fontSize="small" />
//         <Typography variant="body2" sx={{ fontSize: "16px" }}>
//           Services
//         </Typography>
//         <ExpandMoreIcon fontSize="small" />
//       </Box>

//       <Menu
//         anchorEl={anchorEl}
//         open={open}
//         onClose={handleMenuClose}
//         MenuListProps={{ onMouseLeave: handleMenuClose }}
//         PaperProps={{
//           sx: {
//             "& .MuiMenuItem-root": {
//               display: "flex",
//               alignItems: "center",
//               gap: 1,
//               fontWeight: 500,
//               fontFamily: "DM Sans, sans-serif",
//               fontSize: "14px",
//               color: "#000",
//               transition: "color 0.3s",
//               "& svg": {
//                 color: "#000",
//                 transition: "color 0.3s",
//               },
//               "&:hover": {
//                 color: "#9c27b0",
//               },
//               "&:hover svg": {
//                 color: "#9c27b0",
//               },
//             },
//           },
//         }}
//       >
//         <MenuItem onClick={() => handleMenuClick("/services/rfid")}>
//           <RssFeedOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
//           RFID
//         </MenuItem>
//         <MenuItem onClick={() => handleMenuClick("/services/printing-service")}>
//           <PrintOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
//           Printing Service
//         </MenuItem>
//         <MenuItem onClick={() => handleMenuClick("/services/venue")}>
//           <LocationCityOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
//           Venue
//         </MenuItem>
//         <MenuItem onClick={() => handleMenuClick("/services/food")}>
//           <RestaurantOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
//           Food
//         </MenuItem>
//         <MenuItem onClick={() => handleMenuClick("/services/parking")}>
//           <LocalParkingOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
//           Parking
//         </MenuItem>
//         <MenuItem onClick={() => handleMenuClick("/services/sponsor")}>
//           <EmojiEventsOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
//           Sponsor
//         </MenuItem>
//         <MenuItem onClick={() => handleMenuClick("/services/artist-inquiry")}>
//           <PersonSearchOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
//           Artist Inquiry
//         </MenuItem>
//         <MenuItem onClick={() => handleMenuClick("/services/artist-info")}>
//           <InfoOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
//           Artist Info
//         </MenuItem>
//         <MenuItem
//           onClick={() => handleMenuClick("/services/vendor-regestration")}
//         >
//           <StorefrontOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
//           Vendor Regestration
//         </MenuItem>
//         <MenuItem
//           onClick={() => handleMenuClick("/services/testimonial-performance")}
//         >
//           <StarHalfOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
//           Testimonial Performance
//         </MenuItem>
//       </Menu>
//     </Box>
//   );
// }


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
import MenuIcon from "@mui/icons-material/Menu";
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

export default function Navbar() {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isMobile = useMediaQuery("(max-width:767px)");

  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleMenuClick = (path) => {
    navigate(path);
    handleMenuClose();
    setDrawerOpen(false); // close drawer if open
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
            justifyContent: "space-between",
            px: 2,
            py: 1.5,
            borderBottom: "1px solid #ddd",
          }}
        >
          {/* Logo or brand name can go here if you want */}
          <Typography variant="h6" sx={{ fontFamily: "DM Sans, sans-serif" }}>
            Logo
          </Typography>

          <IconButton
            onClick={() => setDrawerOpen(true)}
            color="inherit"
            aria-label="open menu"
          >
            <MenuIcon />
          </IconButton>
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

              {/* Services with collapse */}
              <ListItemButton
                onClick={() => setServicesOpen((prev) => !prev)}
                sx={{ pl: 2 }}
              >
                <ListItemIcon>
                  <MiscellaneousServicesIcon />
                </ListItemIcon>
                <ListItemText primary="Services" />
                {servicesOpen ? (
                  <ExpandMoreIcon sx={{ transform: "rotate(180deg)" }} />
                ) : (
                  <ExpandMoreIcon />
                )}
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
          </Box>
        </Drawer>
      </>
    );
  }

  // DESKTOP / TABLET VERSION - Your current Navbar unchanged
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
  );
}
