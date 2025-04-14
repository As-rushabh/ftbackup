import React from "react";
import { Box, Container, Grid, Typography, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/FacebookSharp";
import FavoriteSharpIcon from "@mui/icons-material/FavoriteSharp";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import appstore from "../images/Footer/image_14_420x.webp";
import gpayimg from "../images/Footer/image_15_200x.webp";
import footlogo from "../images/Footer/Group_1000002805_80c6b0fa-d9bf-4363-9286-8be75b889959.avif";
import payments from "../images/Footer/00PAYMENT.avif";
import { Link } from "react-router-dom";

export default function Footer() {
  const resourceLinks = [
    { label: "Logo Center", path: "/logo-center" },
    { label: "About Us", path: "/about" },
    { label: "Contact Us", path: "/contact_us" },
    { label: "FAQs", path: "/faQs" },
    { label: "Blog", path: "/blog" },
  ];

  const legalLinks = [
    { label: "Terms & Conditions", path: "/terms" },
    { label: "Return Policy", path: "/return-policy" },
    { label: "Privacy Policy", path: "/privacy-policy" },
    { label: "Organisers Terms", path: "/organisers-terms" },
    { label: "List Your Events", path: "/list-your-events" },
  ];
  return (
    <Box
      sx={{ backgroundColor: "#f9f9f9", pt: 6, borderTop: "1px solid #eee" }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between">
          {/* Resources */}
          <Grid md={3}>
            <Typography
              variant="subtitle1"
              fontWeight="bold"
              gutterBottom
              sx={{
                fontFamily: "'Lexend Deca', sans-serif",
                fontSize: "16px",
                color: "#202020",
              }}
            >
              RESOURCES
            </Typography>
            {/* {["Logo Center", "About Us", "Contact Us", "FAQs", "Blog"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  underline="none"
                  display="block"
                  sx={{
                    my: 1.5,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "16px",
                    color: "#505050",
                    "&:hover": { color: "#000" },
                  }}
                >
                  {item}
                </Link>
              )
            )} */}
            {resourceLinks.map(({ label, path }) => (
              <Link to={path} key={label} style={{ textDecoration: "none" }}>
                <Typography
                  sx={{
                    my: 1.5,
                    display: "block",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "16px",
                    color: "#505050",
                    "&:hover": { color: "#000" },
                  }}
                >
                  {label}
                </Typography>
              </Link>
            ))}
          </Grid>

          {/* Legal */}
          <Grid md={3}>
            <Typography
              variant="subtitle1"
              fontWeight="bold"
              gutterBottom
              sx={{
                fontFamily: "'Lexend Deca', sans-serif",
                fontSize: "16px",
                color: "#202020",
              }}
            >
              LEGAL
            </Typography>
            {legalLinks.map(({ label, path }) => (
              <Link to={path} key={label} style={{ textDecoration: "none" }}>
                <Typography
                  sx={{
                    my: 1.5,
                    display: "block",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "16px",
                    color: "#505050",
                    "&:hover": { color: "#000" },
                  }}
                >
                  {label}
                </Typography>
              </Link>
            ))}
          </Grid>

          {/* Download & Payments */}
          <Grid md={4}>
            <Typography
              variant="subtitle1"
              fontWeight="bold"
              gutterBottom
              sx={{
                fontFamily: "'Lexend Deca', sans-serif",
                fontSize: "16px",
                color: "#202020",
              }}
            >
              DOWNLOAD
            </Typography>
            <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
              <img src={appstore} alt="Download on App Store" height={40} />
              <img src={gpayimg} alt="Get it on Google Play" height={40} />
            </Box>
            <Typography
              fontWeight="bold"
              sx={{
                fontFamily: "'Lexend Deca', sans-serif",
                fontSize: "16px",
                color: "#202020",
              }}
            >
              We Accept
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              <img src={payments} alt="Payment Methods" height={40} />
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Divider */}
      <Container maxWidth={false} disableGutters>
        <Box sx={{ my: 4, borderTop: "1px solid #ddd", mx: 6 }} />
      </Container>

      {/* Bottom Row */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <img src={footlogo} alt="Actopass Logo" height={50} />
        <Typography
          variant="body2"
          sx={{
            my: 1,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "16px",
            color: "#505050",
          }}
        >
          © {new Date().getFullYear()} Actopass. All Rights Reserved. Made With{" "}
          <Box
            component="span"
            sx={{ display: "inline", verticalAlign: "middle" }}
          >
            <FavoriteSharpIcon
              sx={{
                color: "#ff0000",
                fontSize: 16,
                verticalAlign: "middle",
              }}
            />
          </Box>{" "}
          by Actoscript | A Right Click
        </Typography>

        <Box sx={{ mt: 2, mb: 4 }}>
          <IconButton href="#" aria-label="Facebook">
            <FacebookIcon sx={{ color: "#0f8ff2", fontSize: 28 }} />
          </IconButton>
          <IconButton href="#" aria-label="Twitter">
            <TwitterIcon sx={{ color: "#1da1f2", fontSize: 28 }} />
          </IconButton>
          <IconButton href="#" aria-label="Instagram">
            <InstagramIcon sx={{ color: "#b06bbe", fontSize: 28 }} />
          </IconButton>
          <IconButton href="#" aria-label="LinkedIn">
            <LinkedInIcon sx={{ color: "#1275b1", fontSize: 28 }} />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
