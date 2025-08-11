import React from "react";
import { Box, Container, Grid, Typography, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/FacebookSharp";
import FavoriteSharpIcon from "@mui/icons-material/FavoriteSharp";
import InstagramIcon from "@mui/icons-material/Instagram";
// import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import YouTubeIcon from "@mui/icons-material/YouTube";
import XIcon from "@mui/icons-material/X";
import appstore from "../images/Footer/image_14_420x.webp";
import gpayimg from "../images/Footer/image_15_200x.webp";
import footlogo from "../images/Logo/Logo.png";
import payments from "../images/Footer/00PAYMENT.avif";
import { Link } from "react-router-dom";
import PaymentIcons from "../component/Footer/PaymentIcons";  
import { images } from "../component/image";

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
    // { label: "List Your Events", path: "/list-your-events" },
    { label: "List Your Show", path: "/list-your-show" },
  ];

  return (
    <Box
      sx={{ backgroundColor: "#f9f9f9", pt: 6, borderTop: "1px solid #eee" }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between">
          {/* Resources */}
          <Grid size={{ xs: 6, sm: 3, md: 3 }}>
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
          <Grid size={{ xs: 6, sm: 4, md: 3 }}>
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
          <Grid size={{ xs: 12, sm: 5, md: 4 }}>
            <Typography
              variant="subtitle1"
              fontWeight="bold"
              gutterBottom
              sx={{
                fontFamily: "'Lexend Deca', sans-serif",
                fontSize: "16px",
                color: "#202020",
                textAlign: { xs: "center", sm: "left", md: "left" },
              }}
            >
              DOWNLOAD
            </Typography>
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "center", sm: "left", md: "flex-start" },
                gap: 1,
                mb: 2,
              }}
            >
              <a
                href="https://play.google.com/store/apps/details?id=com.actopass&amp;pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Box
                  component="img"
                  src={images.playstoreimg}
                  alt="Google Play Store"
                  sx={{ height: 40 }}
                />
              </a>
              <a
                href="https://apps.apple.com/in/app/fast-tickets/id6504971466"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Box
                  component="img"
                  src={images.appstoreimg}
                  alt="Apple App Store"
                  sx={{ height: 40 }}
                />
              </a>
            </Box>
            <Typography
              fontWeight="bold"
              sx={{
                fontFamily: "'Lexend Deca', sans-serif",
                fontSize: "16px",
                color: "#202020",
                textAlign: { xs: "center", sm: "left", md: "left" },
              }}
            >
              We Accept
            </Typography>
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "center", sm: "left", md: "flex-start" },
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              <PaymentIcons />
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Divider */}
      <Container maxWidth={false} disableGutters>
        <Box
          sx={{ my: 4, borderTop: "1px solid #ddd", mx: { xs: 0, md: 6 } }}
        />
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
        <img src={footlogo} alt="FastTicket Logo" height={30} />
        <Typography
          variant="body2"
          sx={{
            my: 1,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: { xs: "14px", md: "16px" },
            color: "#505050",
          }}
        >
          © {new Date().getFullYear()} FastTicket. All Rights Reserved. Made
          With{" "}
          <Box
            component="span"
            sx={{ display: "inline", verticalAlign: "middle" }}
          >
            <FavoriteSharpIcon
              sx={{ color: "#ff0000", fontSize: 16, verticalAlign: "middle" }}
            />
          </Box>{" "}
          by{" "}
          <a
            href="https://actoscript.com/"
            target="_blank"
            style={{ color: "black", textDecoration: "none" }}
          >
            Actoscript | A Right Click
          </a>
        </Typography>

        <Box sx={{ mt: 0, mb: 4 }}>
          <IconButton
            href="https://www.facebook.com/fastticket.live"
            aria-label="Facebook"
          >
            <FacebookIcon sx={{ color: "#4ca0faff", fontSize: 28 }} />
          </IconButton>
          <IconButton
            href="http://twitter.com/share?text=FastTicket%20Live&url=https://www.fastticket.live"
            aria-label="Twitter"
          >
            <XIcon sx={{ color: "#4ca0faff", fontSize: 28 }} />
          </IconButton>
          <IconButton
            href="https://www.instagram.com/fastticket.live/"
            aria-label="Instagram"
          >
            <InstagramIcon sx={{ color: "#4ca0faff", fontSize: 28 }} />
          </IconButton>
          <IconButton
            href="https://www.linkedin.com/sharing/share-offsite/?url=https://www.fastticket.live"
            aria-label="LinkedIn"
          >
            <LinkedInIcon sx={{ color: "#4ca0faff", fontSize: 28 }} />
          </IconButton>
          <IconButton
            href="https://www.youtube.com/@FastTicket-Live"
            aria-label="LinkedIn"
          >
            <YouTubeIcon sx={{ color: "#4ca0faff", fontSize: 32 }} />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
