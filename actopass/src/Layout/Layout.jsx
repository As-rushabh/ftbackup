import * as React from "react";
import { useState } from "react";
import {
  Box,
  FormControl,
  Select,
  MenuItem,
  Typography,
  Container,
  Paper,
  TextField,
  Autocomplete,
  IconButton,
  Menu,
  Avatar,
  Tooltip,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { styled } from "@mui/material/styles";
import Grid from "@mui/material/GridLegacy";
import Logoimg from "../images/Logo/Logo.png";

import Stack from "@mui/material/Stack";

import AccountCircle from "@mui/icons-material/AccountCircle";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { countries, top100Films } from "../utils/Function";
import Footer from "./Footer";
import Navbar from "./Navbar";
import ScrollToTop from "../Routes/ScrollToTop";
import CitySelector from "../component/CityBox/CityBox";
import {
  closeLoginModal,
  logout,
  openLoginModal,
} from "../Redux/Slice/Authslice";
import LoginModal from "../component/Auth/LoginModal";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const showLoginModal = useSelector((state) => state.auth.showLoginModal);

  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleLogoClick = () => navigate("/home");
  const hideLayout = location.pathname.includes("/booking-flow");
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  })();

  const handleLogin = () => {
    dispatch(openLoginModal());
  };
  const handleLoginModalClose = () => {
    dispatch(closeLoginModal());
  };
  const menuItemStyles = {
    color: "#333",
    fontWeight: 500,
    fontSize: "14px",
    "&:hover": {
      backgroundColor: "#f0f0f0",
      color: "#1976d2",
      "& svg": {
        color: "#1976d2",
      },
    },
  };

  const iconStyles = {
    mr: 1,
    fontSize: "18px",
    color: "#555",
  };

  return (
    <>
      <ScrollToTop />

      {/* HEADER */}
      {!hideLayout && (
        <Container maxWidth="lg">
          <Grid container spacing={2} py={{ xs: 2, md: 3 }} alignItems="center">
            {/* Logo */}
            <Grid item xs={6} sm={4} md={2}>
              <img
                onClick={handleLogoClick}
                src={Logoimg}
                alt="Logo"
                style={{ maxWidth: "100%", height: "auto", cursor: "pointer" }}
              />
            </Grid>
            {/* Search */}
            <Grid item xs={12} sm={8} md={7}>
              <Autocomplete
                freeSolo
                disableClearable
                options={top100Films.map((option) => option.title)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Search For Events, parties, and live shows....."
                    type="search"
                    sx={{
                      boxShadow: 1,
                      borderRadius: 2,
                      backgroundColor: "#fff",
                    }}
                  />
                )}
              />
            </Grid>

            <Grid
              item
              xs={12}
              md={3}
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: { xs: 2, md: 2 },
                mt: { xs: 2, md: 0 },
                flexWrap: "wrap",
              }}
            >
              {/* City Selector */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  minWidth: 0,
                  maxWidth: { xs: 120, sm: 160, md: 200, xl: 180 },
                  overflow: "hidden",
                }}
              >
                <LocationOnIcon
                  sx={{ color: "#8466f1", mr: 1, fontSize: "20px" }}
                />
                <CitySelector />
              </Box>

              {/* User Avatar + Name */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                  gap: 1,
                }}
                onClick={handleMenu}
              >
                <IconButton
                  size="large"
                  color="inherit"
                  aria-label="account"
                  aria-controls="menu-appbar"
                  aria-haspopup="true"
                  sx={{ p: 0 }}
                >
                  {user?.Profile_Image ? (
                    <Avatar
                      alt={user.FullName}
                      src={user.Profile_Image}
                      sx={{ width: 32, height: 32 }}
                    />
                  ) : (
                    <Avatar sx={{ width: 32, height: 32 }}>
                      {user?.FullName ? (
                        user.FullName.charAt(0).toUpperCase()
                      ) : (
                        <AccountCircle />
                      )}
                    </Avatar>
                  )}
                </IconButton>

                {user?.FullName && (
                  <Tooltip title={user.FullName} arrow>
                    <Typography
                      variant="body2"
                      noWrap
                      sx={{
                        maxWidth: 70,
                        display: { xs: "none", sm: "block" },
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {user.FullName}
                    </Typography>
                  </Tooltip>
                )}
              </Box>

              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                keepMounted
                open={open}
                onClose={handleClose}
                PaperProps={{
                  sx: {
                    mt: 0,
                    top: "70px !important",
                  },
                }}
              >
                {isAuthenticated
                  ? [
                      <MenuItem
                        key="account"
                        onClick={() => {
                          handleClose();
                          navigate("/Profile");
                        }}
                        sx={menuItemStyles}
                      >
                        <AccountCircleIcon sx={iconStyles} />
                        My Account
                      </MenuItem>,

                      <MenuItem
                        key="orders"
                        onClick={() => {
                          handleClose();
                          navigate("/your-orders");
                        }}
                        sx={menuItemStyles}
                      >
                        <ReceiptLongIcon sx={iconStyles} />
                        Your Order
                      </MenuItem>,

                      <MenuItem
                        key="logout"
                        onClick={() => {
                          handleClose();
                          localStorage.removeItem("user");
                          dispatch(logout());
                          dispatch(openLoginModal());
                        }}
                        sx={menuItemStyles}
                      >
                        <LogoutIcon sx={iconStyles} />
                        Logout
                      </MenuItem>,
                    ]
                  : [
                      <MenuItem
                        key="login"
                        onClick={() => {
                          handleClose();
                          handleLogin();
                        }}
                        sx={menuItemStyles}
                      >
                        <LoginIcon sx={iconStyles} />
                        Login
                      </MenuItem>,
                    ]}
              </Menu>
            </Grid>
          </Grid>
        </Container>
      )}
      {/* NAVBAR */}
      {!hideLayout && (
        <Box sx={{ width: "100%", backgroundColor: "#f2f2f2" }}>
          <Container maxWidth="lg">
            <Grid container>
              <Grid item xs={12}>
                <Navbar />
              </Grid>
            </Grid>
          </Container>
        </Box>
      )}
      {/* PAGE OUTLET */}
      <Box sx={{ backgroundColor: "#fff" }}>
        <Grid container>
          <Grid item xs={12}>
            <Outlet />
          </Grid>
        </Grid>
      </Box>

      {/* FOOTER */}
      {!hideLayout && (
        <Box sx={{ backgroundColor: "#f9f9f9" }}>
          <Container maxWidth="xl" disableGutters>
            <Grid>
              <Grid item xs={12}>
                <Footer />
              </Grid>
            </Grid>
          </Container>
        </Box>
      )}
      {/* Login Modal */}
      <LoginModal isOpen={showLoginModal} handleClose={handleLoginModalClose} />
    </>
  );
}
