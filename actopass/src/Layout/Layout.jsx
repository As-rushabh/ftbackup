import * as React from "react";
import { useState } from "react";
import { Box, FormControl, Select, MenuItem, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useNavigate } from "react-router-dom";
import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/GridLegacy";
import Logoimg from "../images/Logo/Logo.png";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Autocomplete from "@mui/material/Autocomplete";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { countries, top100Films } from "../utils/Function";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleLogoClick = () => navigate("/home");

  const cities = ["Surat", "Ahmedabad", "Mumbai", "Delhi", "Bangalore"];
  const [city, setCity] = useState("Surat");

  const handleChange = (event) => {
    setCity(event.target.value);
  };
  return (
    <>
      {/* HEADER */}
      <Container maxWidth="lg">
        <Grid container spacing={2} padding={3} alignItems="center">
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
                  color: "#0f8ff2",
                  mr: 1,
                  fontSize: "20px",
                }}
              />
              <FormControl variant="standard" sx={{ minWidth: 100 }}>
                <Select
                  value={city}
                  onChange={handleChange}
                  disableUnderline
                  IconComponent={ExpandMoreIcon}
                  sx={{
                    fontWeight: 500,
                    fontSize: "16px",
                    color: "#000",
                    fontFamily: "'Poppins', sans-serif", // Optional: font styling
                    "& .MuiSelect-select": {
                      paddingRight: "24px",
                      paddingY: "2px",
                    },
                  }}
                >
                  {cities.map((cityName) => (
                    <MenuItem key={cityName} value={cityName}>
                      {cityName}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Grid>

          <Grid item md={1}>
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
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "bottom", horizontal: "right" }}
              keepMounted
              open={open}
              onClose={handleClose}
            >
              <MenuItem onClick={handleClose}>Login</MenuItem>
              <MenuItem onClick={handleClose}>My account</MenuItem>
            </Menu>
          </Grid>
        </Grid>
      </Container>

      {/* NAVBAR */}
      <Box sx={{ width: "100%", backgroundColor: "#f2f2f2" }}>
        <Container maxWidth="lg">
          <Grid container>
            <Grid item xs={12}>
              <Navbar />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* PAGE OUTLET */}
      <Box sx={{ backgroundColor: "#fff", pt: 3 }}>
        <Grid container>
          <Grid item xs={12}>
            <Outlet />
          </Grid>
        </Grid>
      </Box>

      {/* FOOTER */}
      <Box sx={{ backgroundColor: "#fff" }}>
        <Container-fluid>
          <Grid container>
            <Grid item xs={12}>
              <Footer />
            </Grid>
          </Grid>
        </Container-fluid>
      </Box>
    </>
  );
}
