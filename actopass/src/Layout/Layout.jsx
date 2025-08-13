import * as React from "react";
import { useState, useRef, useEffect } from "react";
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
  Grid,
  CircularProgress,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import {
  useNavigate,
  Outlet,
  useLocation,
  useNavigationType,
  UNSAFE_NavigationContext,
} from "react-router-dom";
import { useContext } from "react";

import { useSelector, useDispatch } from "react-redux";

import { styled } from "@mui/material/styles";

import Logoimg from "../images/Logo/Logo.png";
import AppBreadcrumbs from "./AppBreadcrumbs";
import Stack from "@mui/material/Stack";

import AccountCircle from "@mui/icons-material/AccountCircle";
import LocationOnIcon from "@mui/icons-material/LocationOn";

import Footer from "./Footer";
import Navbar from "./Navbar";
import ScrollToTop from "../Routes/ScrollToTop";
import CitySelector from "../component/CityBox/CityBox";
import {
  clearAuth,
  closeLoginModal,
  login,
  logout,
  openLoginModal,
} from "../Redux/Slice/Authslice";
import LoginModal from "../component/Auth/LoginModal";
import SearchBar from "../component/Search/SearchBar";
import SearchResults from "../component/Search/SearchResults";
import SeoHandler from "../component/SEO/SeoHandler";

export default function Layout() {
  const context = useContext(UNSAFE_NavigationContext);
  if (!context?.navigator) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [showResults, setShowResults] = useState(false);
  const wrapperRef = useRef(null);
  const open = Boolean(anchorEl);
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const showLoginModal = useSelector((state) => state.auth.showLoginModal);
  const [inputValue, setInputValue] = useState("");
  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleLogoClick = () => navigate("/home");
  const hideLayout = ["/booking-flow", "/payment-success"].some((path) =>
    location.pathname.includes(path)
  );
  // const hideLayout = ["/booking-flow", "/payment-success"].includes(
  //   location.pathname
  // );

  const [debouncedValue, setDebouncedValue] = useState("");
  // const user = (() => {
  //   try {
  //     return JSON.parse(localStorage.getItem("user"));
  //   } catch {
  //     return null;
  //   }
  // })();
  const user = useSelector((state) => state.auth.user);
  const handleLogin = () => {
    dispatch(openLoginModal());
  };
  const handleLoginModalClose = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("MobileNo");
    localStorage.removeItem("AuthorizationKey");
    dispatch(logout());
    clearForm();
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
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target) &&
        !event.target.closest(".ignore-outside-click")
      ) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedAuth = localStorage.getItem("isAuthenticated");

    if (storedUser && storedAuth === "true") {
      dispatch(login(JSON.parse(storedUser)));
    }
  }, [dispatch]);

  return (
    <>
      <ScrollToTop />
      <SeoHandler />

      {/* HEADER */}
      {!hideLayout && (
        <Box>
          <Container maxWidth="lg">
            <Grid
              container
              spacing={{ xs: 0, sm: 0, md: 2 }}
              py={{ xs: 2, md: 3 }}
              alignItems="center"
              justifyContent="space-between"
            >
              {/* Logo */}
              <Grid size={{ xs: 0, sm: 0, md: 2 }}>
                <Box
                  component="img"
                  onClick={handleLogoClick}
                  src={Logoimg}
                  alt="Logo"
                  sx={{
                    maxWidth: "90%",
                    height: "auto",
                    cursor: "pointer",
                    verticalAlign: "bottom",
                    display: { xs: "none", sm: "block", md: "block" },
                  }}
                />
              </Grid>
              {/* Search */}
              <Grid size={{ xs: 7, sm: 7, md: 6 }}>
                <Box
                  ref={wrapperRef}
                  sx={{
                    position: "relative",
                    maxWidth: { xs: "100%", sm: "100%", md: "800px" },
                    display: "flex",
                    justifyContent: {
                      xs: "flex-start",
                      sm: "flex-start",
                      md: "flex-end",
                    },
                  }}
                >
                  <SearchBar
                    inputValue={inputValue}
                    setInputValue={setInputValue}
                    onSearch={(value) => {
                      setKeyword(value);
                      setShowResults(Boolean(value));
                    }}
                    onFocus={() => {
                      if (keyword) setShowResults(true);
                    }}
                    onCancel={() => {
                      setKeyword("");
                      setShowResults(false);
                    }}
                  />
                  {showResults && keyword && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: "100%",
                        left: { xs: "00px", sm: "0px", md: "30px" },
                        width: "100%",
                        zIndex: 12,
                      }}
                    >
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
                  )}
                </Box>
              </Grid>
              <Grid
                size={{ xs: 5, sm: 5, md: 4 }}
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
                    {user?.Profile_Image || user?.Profile_Image_Base64 ? (
                      <Avatar
                        alt={user?.FullName}
                        src={
                          user?.Profile_Image_Base64
                            ? `data:image/jpeg;base64,${user.Profile_Image_Base64}`
                            : user?.Profile_Image
                        }
                        sx={{ width: 32, height: 32 }}
                        onError={(e) => {
                          e.target.onerror = null;
                        }}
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
                  {isAuthenticated && user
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
                            dispatch(clearAuth());
                            localStorage.removeItem("MobileNo");
                            navigate("/", { replace: true });
                            window.location.reload();
                            // dispatch(openLoginModal());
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
        </Box>
      )}
      {/* NAVBAR */}
      {!hideLayout && (
        <Box sx={{ width: "100%", backgroundColor: "#f2f2f2" }}>
          <Container maxWidth="lg">
            <Grid container>
              <Grid size={{ xs: 12 }}>
                <Navbar />
              </Grid>
            </Grid>
          </Container>
        </Box>
      )}
      {/* Breadcrumb */}
      <AppBreadcrumbs />
      {/* PAGE OUTLET */}
      <Box sx={{ backgroundColor: "#fff" }}>
        <Grid container>
          <Grid size={{ xs: 12 }}>
            <Outlet />
          </Grid>
        </Grid>
      </Box>

      {/* FOOTER */}
      {!hideLayout && (
        <Box sx={{ backgroundColor: "#f9f9f9" }}>
          <Container maxWidth="xl" disableGutters>
            <Grid>
              <Grid size={{ xs: 12 }}>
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
