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
  Avatar,
  Divider,
  useTheme,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import MiscellaneousServicesIcon from "@mui/icons-material/MiscellaneousServices";
import RssFeedOutlinedIcon from "@mui/icons-material/RssFeedOutlined";
import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import LocalParkingOutlinedIcon from "@mui/icons-material/LocalParkingOutlined";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import PersonSearchOutlinedIcon from "@mui/icons-material/PersonSearchOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import { images } from "../component/image";
import { useSelector, useDispatch } from "react-redux";
import AccountCircle from "@mui/icons-material/AccountCircle";

export default function Navbar1() {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const user = useSelector((state) => state.auth.user);
  const open = Boolean(anchorEl);

  const handleLogoClick = () => navigate("/home");
  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleMenuClick = (path) => {
    navigate(path);
    handleMenuClose();
    setDrawerOpen(false);
  };

  // Styles
  const linkStyle = {
    display: "flex",
    alignItems: "center",
    gap: 1,
    color: theme.palette.text.primary,
    textDecoration: "none",
    padding: "8px 12px",
    borderRadius: "4px",
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: theme.palette.action.hover,
      color: theme.palette.primary.main,
    },
  };

  const activeLinkStyle = {
    ...linkStyle,
    color: theme.palette.primary.main,
    fontWeight: 600,
    "&::before": {
      content: '""',
      position: "absolute",
      bottom: 0,
      left: "50%",
      transform: "translateX(-50%)",
      width: "60%",
      height: "2px",
      backgroundColor: theme.palette.primary.main,
    },
  };

  const navItems = [
    { to: "/", label: "Home", icon: <HomeOutlinedIcon /> },
    { to: "/explore", label: "Explore", icon: <ExploreOutlinedIcon /> },
    { to: "/about", label: "About Us", icon: <InfoOutlinedIcon /> },
    { to: "/blog", label: "Blog", icon: <ArticleOutlinedIcon /> },
    {
      to: "/list-your-show",
      label: "List Your Show",
      icon: <EventNoteOutlinedIcon />,
    },
    {
      to: "/discounts-offers",
      label: "Offers",
      icon: <LocalOfferOutlinedIcon />,
    },
  ];

  const servicesItems = [
    { label: "RFID", icon: <RssFeedOutlinedIcon />, path: "/services/rfid" },
    {
      label: "Printing",
      icon: <PrintOutlinedIcon />,
      path: "/services/printing",
    },
    {
      label: "Venue",
      icon: <LocationCityOutlinedIcon />,
      path: "/services/venue",
    },
    { label: "Food", icon: <RestaurantOutlinedIcon />, path: "/services/food" },
    {
      label: "Parking",
      icon: <LocalParkingOutlinedIcon />,
      path: "/services/parking",
    },
    {
      label: "Sponsor",
      icon: <EmojiEventsOutlinedIcon />,
      path: "/services/sponsor",
    },
    {
      label: "Artist Inquiry",
      icon: <PersonSearchOutlinedIcon />,
      path: "/services/artist-inquiry",
    },
    {
      label: "Vendor Registration",
      icon: <StorefrontOutlinedIcon />,
      path: "/services/vendor-registration",
    },
  ];

  const profileItems = isAuthenticated
    ? [
        {
          label: "My Profile",
          icon: <AccountCircleOutlinedIcon />,
          path: "/profile",
        },
        {
          label: "My Orders",
          icon: <ReceiptLongOutlinedIcon />,
          path: "/orders",
        },
        { label: "Logout", icon: <LogoutIcon />, action: "logout" },
      ]
    : [{ label: "Login", icon: <LoginIcon />, action: "login" }];

  if (isMobile) {
    return (
      <>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1.5,
            bgcolor: "background.paper",
            boxShadow: 1,
          }}
        >
          <Box
            component="img"
            onClick={handleLogoClick}
            src={images.logo}
            alt="Logo"
            sx={{
              height: 40,
              cursor: "pointer",
            }}
          />

          <Box display="flex" alignItems="center" gap={1}>
            <IconButton color="primary">
              <SearchIcon />
            </IconButton>
            <IconButton onClick={() => setDrawerOpen(true)} color="primary">
              <MenuIcon />
            </IconButton>
          </Box>
        </Box>

        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          PaperProps={{
            sx: {
              width: "80vw",
              maxWidth: 320,
            },
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2,
                bgcolor: "primary.main",
                color: "primary.contrastText",
              }}
            >
              {isAuthenticated ? (
                <Box display="flex" alignItems="center" gap={1.5}>
                  <Avatar
                    src={user?.Profile_Image}
                    sx={{ bgcolor: "background.paper" }}
                  >
                    {user?.FullName?.charAt(0)}
                  </Avatar>
                  <Typography variant="subtitle1" fontWeight={500}>
                    {user?.FullName}
                  </Typography>
                </Box>
              ) : (
                <Typography variant="h6">Menu</Typography>
              )}
              <IconButton onClick={() => setDrawerOpen(false)} color="inherit">
                <CloseIcon />
              </IconButton>
            </Box>

            <List sx={{ py: 0 }}>
              {navItems.map((item) => (
                <ListItemButton
                  key={item.to}
                  onClick={() => handleMenuClick(item.to)}
                  sx={{
                    "&.Mui-selected": {
                      bgcolor: "primary.light",
                      color: "primary.main",
                    },
                  }}
                  selected={location.pathname === item.to}
                >
                  <ListItemIcon sx={{ color: "inherit", minWidth: 36 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              ))}

              <ListItemButton onClick={() => setServicesOpen(!servicesOpen)}>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <MiscellaneousServicesIcon />
                </ListItemIcon>
                <ListItemText primary="Services" />
                {servicesOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </ListItemButton>

              <Collapse in={servicesOpen} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {servicesItems.map((item) => (
                    <ListItemButton
                      key={item.label}
                      sx={{ pl: 4 }}
                      onClick={() => handleMenuClick(item.path)}
                    >
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        {item.icon}
                      </ListItemIcon>
                      <ListItemText primary={item.label} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            </List>

            <Divider />

            <List>
              {profileItems.map((item) => (
                <ListItemButton
                  key={item.label}
                  onClick={() => {
                    if (item.action === "logout") {
                      // Handle logout
                    } else if (item.path) {
                      handleMenuClick(item.path);
                    }
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              ))}
            </List>
          </Box>
        </Drawer>
      </>
    );
  }

  // Desktop View
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 4,
        py: 2,
        bgcolor: "background.paper",
        boxShadow: 1,
      }}
    >
      <Box display="flex" alignItems="center" gap={4}>
        <Box
          component="img"
          onClick={handleLogoClick}
          src={images.logo}
          alt="Logo"
          sx={{
            height: 40,
            cursor: "pointer",
            mr: 2,
          }}
        />

        {navItems.slice(0, -2).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeLinkStyle : {}),
            })}
          >
            {item.icon}
            <Typography variant="body1">{item.label}</Typography>
          </NavLink>
        ))}

        <Box
          sx={linkStyle}
          onClick={handleMenuOpen}
          aria-controls="services-menu"
          aria-haspopup="true"
        >
          <MiscellaneousServicesIcon />
          <Typography variant="body1">Services</Typography>
          <ExpandMoreIcon fontSize="small" />
        </Box>

        <Menu
          id="services-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleMenuClose}
          MenuListProps={{
            onMouseLeave: handleMenuClose,
            sx: { py: 0 },
          }}
          PaperProps={{
            sx: {
              minWidth: 200,
              boxShadow: 3,
              mt: 1,
            },
          }}
        >
          {servicesItems.map((item) => (
            <MenuItem
              key={item.label}
              onClick={() => handleMenuClick(item.path)}
              sx={{ py: 1 }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>
              <ListItemText>{item.label}</ListItemText>
            </MenuItem>
          ))}
        </Menu>
      </Box>

      <Box display="flex" alignItems="center" gap={3}>
        {navItems.slice(-2).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeLinkStyle : {}),
            })}
          >
            {item.icon}
            <Typography variant="body1">{item.label}</Typography>
          </NavLink>
        ))}

        {isAuthenticated ? (
          <IconButton onClick={handleMenuOpen} sx={{ ml: 1 }}>
            <Avatar src={user?.Profile_Image} sx={{ width: 36, height: 36 }}>
              {user?.FullName?.charAt(0)}
            </Avatar>
          </IconButton>
        ) : (
          <NavLink to="/login" style={linkStyle}>
            <LoginIcon />
            <Typography variant="body1">Login</Typography>
          </NavLink>
        )}
      </Box>
    </Box>
  );
}
