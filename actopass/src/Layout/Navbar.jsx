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
  Tooltip,
  Button,
  Divider,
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
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import { images } from "../component/image";
import { useSelector, useDispatch } from "react-redux";
import AccountCircle from "@mui/icons-material/AccountCircle";
import SomeDiscountIcon from "@mui/icons-material/Discount";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import LocalActivityIcon from "@mui/icons-material/LocalActivity";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import {
  clearAuth,
  closeLoginModal,
  login,
  logout,
  openLoginModal,
} from "../Redux/Slice/Authslice";
import SearchBar from "../component/Search/SearchBar";
import SearchResults from "../component/Search/SearchResults";
import CitySelector from "../component/CityBox/CityBox";
export default function Navbar() {
  const handleLogoClick = () => navigate("/home");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const handleClose = () => setAnchorEl(null);
  const isOfferPage = location.pathname === "/discounts-offers";
  // const isMobile = useMediaQuery("(max-width:899px)");
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [keyword, setKeyword] = useState("");
  const [showResults, setShowResults] = useState(false);
  const open = Boolean(anchorEl);
  const handleLogin = () => {
    dispatch(openLoginModal());
  };
  const handleAuthAction = (action, path) => {
    if (action === "logout") {
      localStorage.removeItem("user");
      localStorage.removeItem("MobileNo");
      localStorage.removeItem("AuthorizationKey");
      dispatch(logout());
      dispatch(clearAuth());
      navigate("/", { replace: true });
      window.location.reload();
      setDrawerOpen(false);
      handleClose();
    } else if (action === "login") {
      handleLogin();
      setDrawerOpen(false);
      handleClose();
    } else if (path) {
      handleMenuClick(path);
      setDrawerOpen(false);
      handleClose();
    }
  };

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const user = useSelector((state) => state.auth.user);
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
  const profileItems =
    isAuthenticated && user
      ? [
          {
            label: "My Account",
            icon: <AccountCircleOutlinedIcon fontSize="small" />,
            path: "/Profile",
          },
          {
            label: "Your Orders",
            icon: <ReceiptLongOutlinedIcon fontSize="small" />,
            path: "/your-orders",
          },
          {
            label: "Logout",
            icon: <LogoutIcon fontSize="small" />,
            action: "logout",
          },
        ]
      : [
          {
            label: "Login",
            icon: <LoginIcon fontSize="small" />,
            action: "login",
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
    {
      to: "/list-your-show",
      label: "List Your Show",
      icon: <LocalActivityIcon fontSize="small" />,
    },
    {
      to: "/discounts-offers",
      label: "Offers",
      icon: <LocalOfferIcon fontSize="small" />,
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
    return (
      <>
        {/* MOBILE HEADER */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1.5,
            position: "sticky",
            top: 0,
            zIndex: 20,
            bgcolor: "primary.dark",
            color: "#fff",
            borderBottom: "1px solid #e0e0e0",
          }}
        >
          {/* LOGO */}
          <Box
            component="img"
            onClick={handleLogoClick}
            src={images.logowhite}
            alt="Logo"
            sx={{
              height: "auto",
              maxWidth: { xs: 120, sm: 160 },
              objectFit: "contain",
              cursor: "pointer",
              display: "block",
            }}
          />

          {/* CITY SELECTOR + SEARCH + MENU */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexShrink: 0,
            }}
          >
            <CitySelector
              sx={{
                width: { xs: 80, sm: 120 },
                minWidth: 0,
                flexShrink: 1,
              }}
            />

            <IconButton
              onClick={() => setSearchOpen(true)}
              sx={{ color: "primary.contrastText", p: 1 }}
            >
              <SearchIcon />
            </IconButton>

            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{ color: "primary.contrastText", p: 1 }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Box>

        {/* DRAWER */}
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          PaperProps={{
            sx: { bgcolor: "#fff", width: { xs: "80vw", sm: 300 } },
          }}
        >
          <Box role="presentation" sx={{ height: "100%" }}>
            {/* Drawer Header */}
            <Box
              sx={{
                position: "sticky",
                top: 0,
                zIndex: 10,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2,
                bgcolor: "#9c27b0",
                color: "#fff",
              }}
            >
              {isAuthenticated && user ? (
                <Box display="flex" alignItems="center" gap={1.5}>
                  <Avatar
                    alt={user?.FullName}
                    src={
                      user?.Profile_Image_Base64
                        ? `data:image/jpeg;base64,${user.Profile_Image_Base64}`
                        : user?.Profile_Image || ""
                    }
                    sx={{
                      width: 36,
                      height: 36,
                      bgcolor: "#fff",
                      color: "#9c27b0",
                    }}
                  >
                    {!user?.Profile_Image && user?.FullName ? (
                      user.FullName.charAt(0).toUpperCase()
                    ) : (
                      <AccountCircle />
                    )}
                  </Avatar>
                  <Box>
                    <Typography variant="caption" sx={{ opacity: 0.9 }}>
                      Welcome
                    </Typography>
                    <Typography
                      variant="subtitle2"
                      noWrap
                      sx={{ fontWeight: 600 }}
                    >
                      {user.FullName}
                    </Typography>
                  </Box>
                </Box>
              ) : (
                <Button
                  variant="outlined"
                  size="medium"
                  onClick={() => {
                    handleLogin();
                    setDrawerOpen(false);
                  }}
                  sx={{
                    color: "#fff",
                    borderColor: "#fff",

                    "&:hover": {
                      borderColor: "#fff",
                      bgcolor: "transparent",
                    },
                  }}
                >
                  Login
                </Button>
              )}
              <IconButton
                onClick={() => setDrawerOpen(false)}
                sx={{ color: "#fff" }}
              >
                <CloseIcon />
              </IconButton>
            </Box>

            {/* Nav Items */}
            <List sx={{ py: 0 }}>
              {/* Main Nav Items */}
              {navItems.map((item) => (
                <ListItemButton
                  key={item.to}
                  onClick={() => handleMenuClick(item.to)}
                  selected={location.pathname === item.to}
                  sx={{
                    "&:hover": {
                      bgcolor: (theme) =>
                        location.pathname === item.to
                          ? theme.palette.primary.dark
                          : theme.palette.primary.MainLight,
                      color: (theme) => theme.palette.primary.contrastText,
                      "& .MuiListItemIcon-root": {
                        color: (theme) => theme.palette.primary.contrastText,
                      },
                    },
                    "&.Mui-selected": {
                      bgcolor: (theme) => theme.palette.primary.dark,
                      color: (theme) => theme.palette.primary.contrastText,
                      "& .MuiListItemIcon-root": {
                        color: (theme) => theme.palette.primary.contrastText,
                      },
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    {React.cloneElement(item.icon, {
                      sx: { color: "inherit" },
                    })}
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              ))}

              {/* Services Dropdown */}
              <ListItemButton
                onClick={() => setServicesOpen(!servicesOpen)}
                selected={servicesItems.some(
                  (s) => s.path === location.pathname
                )}
                sx={{
                  "&:hover": {
                    bgcolor: (theme) =>
                      servicesItems.some((s) => s.path === location.pathname)
                        ? theme.palette.primary.dark
                        : theme.palette.primary.MainLight,
                    color: (theme) => theme.palette.primary.contrastText,
                    "& .MuiListItemIcon-root": {
                      color: (theme) => theme.palette.primary.contrastText,
                    },
                  },
                  "&.Mui-selected": {
                    bgcolor: (theme) => theme.palette.primary.dark,
                    color: (theme) => theme.palette.primary.contrastText,
                    "& .MuiListItemIcon-root": {
                      color: (theme) => theme.palette.primary.contrastText,
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <MiscellaneousServicesIcon />
                </ListItemIcon>
                <ListItemText primary="Services" />
                {servicesOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </ListItemButton>

              <Collapse in={servicesOpen} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {servicesItems.map(({ label, icon, path }) => (
                    <ListItemButton
                      key={label}
                      selected={location.pathname === path}
                      onClick={() => handleMenuClick(path)}
                      sx={{
                        pl: 4,
                        "&:hover": {
                          bgcolor: (theme) =>
                            location.pathname === path
                              ? theme.palette.primary.dark
                              : theme.palette.primary.MainLight,
                          color: (theme) => theme.palette.primary.contrastText,
                          "& .MuiListItemIcon-root": {
                            color: (theme) =>
                              theme.palette.primary.contrastText,
                          },
                        },
                        "&.Mui-selected": {
                          bgcolor: (theme) => theme.palette.primary.dark,
                          color: (theme) => theme.palette.primary.contrastText,
                          "& .MuiListItemIcon-root": {
                            color: (theme) =>
                              theme.palette.primary.contrastText,
                          },
                        },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        {React.cloneElement(icon, { sx: { color: "inherit" } })}
                      </ListItemIcon>
                      <ListItemText primary={label} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>

              {/* Profile Section */}
              {isAuthenticated && (
                <>
                  <Divider sx={{ my: 1 }} />
                  <List>
                    {profileItems.map((item) => (
                      <ListItemButton
                        key={item.label}
                        onClick={() => handleAuthAction(item.action, item.path)}
                        selected={item.path === location.pathname}
                        sx={{
                          "&:hover": {
                            bgcolor: (theme) =>
                              item.path === location.pathname
                                ? theme.palette.primary.dark
                                : theme.palette.primary.MainLight,
                            color: (theme) =>
                              theme.palette.primary.contrastText,
                            "& .MuiListItemIcon-root": {
                              color: (theme) =>
                                theme.palette.primary.contrastText,
                            },
                          },
                          "&.Mui-selected": {
                            bgcolor: (theme) => theme.palette.primary.dark,
                            color: (theme) =>
                              theme.palette.primary.contrastText,
                            "& .MuiListItemIcon-root": {
                              color: (theme) =>
                                theme.palette.primary.contrastText,
                            },
                          },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          {React.cloneElement(item.icon, {
                            sx: { color: "inherit" },
                          })}
                        </ListItemIcon>
                        <ListItemText primary={item.label} />
                      </ListItemButton>
                    ))}
                  </List>
                </>
              )}
            </List>
          </Box>
        </Drawer>

        {/* SEARCH DRAWER */}
        <Drawer
          anchor="top"
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          PaperProps={{
            sx: {
              height: "100vh",
              bgcolor: "#fafafa",
              display: "flex",
              flexDirection: "column",
            },
          }}
        >
          <Box
            sx={{
              position: "sticky",
              top: 0,
              zIndex: 10,
              bgcolor: "#fff",
              borderBottom: "1px solid #e0e0e0",
              px: 2,
              py: 1.5,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <IconButton
              onClick={() => setSearchOpen(false)}
              sx={{
                color: "text.secondary",
                "&:hover": { bgcolor: "rgba(0,0,0,0.04)" },
              }}
            >
              <CloseIcon />
            </IconButton>
            <Box sx={{ flexGrow: 1 }}>
              <SearchBar
                inputValue={inputValue}
                setInputValue={setInputValue}
                onSearch={(value) => {
                  setKeyword(value);
                  setShowResults(Boolean(value));
                }}
              />
            </Box>
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              overflowY: "auto",
              px: 2,
              py: 3,
              display: "flex",
              justifyContent: "center",
            }}
          >
            {showResults && keyword ? (
              <Box sx={{ width: "100%", maxWidth: 800 }}>
                <SearchResults
                  keyword={keyword}
                  setShowResults={setShowResults}
                  onSearch={(value) => {
                    setKeyword(value);
                    setShowResults(Boolean(value));
                  }}
                  setInputValue={setInputValue}
                />
              </Box>
            ) : (
              <Box
                sx={{ textAlign: "center", color: "text.secondary", mt: 10 }}
              >
                <SearchIcon sx={{ fontSize: 40, mb: 1, opacity: 0.5 }} />
                <Typography variant="body1" fontWeight={500}>
                  Start typing to search
                </Typography>
              </Box>
            )}
          </Box>
        </Drawer>
      </>
    );
  }

  // DESKTOP / TABLET VERSION
  return (
    <Box
      sx={{
        display: { xs: "none", md: "flex" },
        alignItems: "center",
        justifyContent: "space-between",
        py: 1.5,
        px: 4,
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
          .filter((item) => item.to !== "/discounts-offers" && item.to !== "/list-your-show")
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
