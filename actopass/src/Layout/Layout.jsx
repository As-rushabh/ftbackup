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
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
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
import { logout, openLoginModal } from "../Redux/Slice/Authslice";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleLogoClick = () => navigate("/home");
  const hideLayout = location.pathname.includes("/booking-flow");

  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const handleLogin = () => {
    dispatch(openLoginModal());
  };
  return (
    <>
      <ScrollToTop />

      {/* HEADER */}
      {!hideLayout && (
        <Container maxWidth="lg">
          <Grid
            container
            spacing={2}
            paddingTop={3}
            paddingBottom={3}
            alignItems="center"
          >
            <Grid item md={2}>
              <img
                onClick={handleLogoClick}
                src={Logoimg}
                alt="Logo"
                style={{ maxWidth: "100%", height: "auto", cursor: "pointer" }}
              />
            </Grid>
            <Grid item md={7}>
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
              md={2}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <LocationOnIcon
                  sx={{
                    color: "#8466f1",
                    mr: 1,
                    fontSize: "20px",
                  }}
                />
                <CitySelector />
              </Box>
            </Grid>

            <Grid
              item
              md={1}
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              <IconButton
                size="large"
                onClick={handleMenu}
                color="inherit"
                aria-label="account"
                aria-controls="menu-appbar"
                aria-haspopup="true"
              >
                <AccountCircle />
              </IconButton>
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
                {isAuthenticated ? (
                  <>
                    <MenuItem
                      onClick={() => {
                        handleClose();
                        navigate("/Profile");
                      }}
                    >
                      My Account
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        handleClose();
                        dispatch(logout());
                      }}
                    >
                      Logout
                    </MenuItem>
                  </>
                ) : (
                  <MenuItem
                    onClick={() => {
                      handleClose();
                      handleLogin();
                    }}
                  >
                    Login
                  </MenuItem>
                )}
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
        <Box sx={{ backgroundColor: "#fff" }}>
          <Container-fluid>
            <Grid container>
              <Grid item xs={12}>
                <Footer />
              </Grid>
            </Grid>
          </Container-fluid>
        </Box>
      )}
    </>
  );
}
