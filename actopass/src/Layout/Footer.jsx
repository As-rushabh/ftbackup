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
import footlogo from "../images/Logo/Logo.webp";
import payments from "../images/Footer/00PAYMENT.avif";
import { Link } from "react-router-dom";
import PaymentIcons from "../component/Footer/PaymentIcons";
import { images } from "../component/image";
import { useThemeColors } from "../utils/ThemeContext";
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
  const { footerBg, headerText, isNavratri, linkHover } = useThemeColors();
  return (
    <Box sx={{ backgroundColor: footerBg, pt: 6, borderTop: "1px solid #eee" }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between">
          {/* Resources */}
          <Grid size={{ xs: 6, sm: 3, md: 3 }}>
            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{
                fontSize: "16px",
                color: isNavratri ? headerText : "#202020",
              }}
            >
              RESOURCES
            </Typography>
            {resourceLinks.map(({ label, path }) => (
              <Link to={path} key={label} style={{ textDecoration: "none" }}>
                <Typography
                  variant="body1"
                  sx={{
                    my: 1.5,
                    display: "block",
                    color: isNavratri ? headerText : "#505050",
                    "&:hover": { color: "#000" },
                  }}
                >
                  {label}
                </Typography>
              </Link>
            ))}
          </Grid>

          {/* Legal */}
          <Grid size={{ xs: 6, sm: 3, md: 3 }}>
            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{
                fontSize: "16px",
                color: isNavratri ? headerText : "#202020",
              }}
            >
              LEGAL
            </Typography>
            {legalLinks.map(({ label, path }) => (
              <Link to={path} key={label} style={{ textDecoration: "none" }}>
                <Typography
                  variant="body1"
                  sx={{
                    my: 1.5,
                    display: "block",
                    color: isNavratri ? headerText : "#505050",
                    "&:hover": { color: "#000" },
                  }}
                >
                  {label}
                </Typography>
              </Link>
            ))}
          </Grid>

          {/* Download & Payments */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{
                fontSize: "16px",
                color: isNavratri ? headerText : "#202020",
                textAlign: { xs: "center", sm: "left", md: "left" },
              }}
            >
              DOWNLOAD
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: {
                  xs: "center",
                  sm: "flex-start",
                  md: "flex-start",
                },
                gap: 1,
                mb: 2,
              }}
            >
              <a
                href="https://play.google.com/store/apps/details?id=com.actopass&pcampaignid=web_share"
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
              variant="h6"
              sx={{
                fontSize: "16px",
                color: isNavratri ? headerText : "#202020",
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
          sx={{ my: 4, borderTop: "1px solid #ddd", mx: { xs: 0, md: 0 } }}
        />
      </Container>

      {/* Bottom Row */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          pb: { xs: 8, sm: 0 },
        }}
      >
        <img
          src={isNavratri ? images.logowhite : images.logo}
          alt="FastTicket Logo"
          loading="lazy"
          height={30}
        />
        <Typography
          variant="body2"
          component="div"
          sx={{
            my: 1,
            fontSize: { xs: "14px", md: "16px" },
            color: isNavratri ? headerText : "#000",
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
          <Box
            onClick={() =>
              window.open(
                "https://actoscript.com/",
                "_blank",
                "noopener,noreferrer"
              )
            }
            sx={{
              color: isNavratri ? headerText : "#000",
              textDecoration: "none",
              cursor: "pointer",
              display: "inline-block",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            Actoscript | A Right Click
          </Box>
        </Typography>

        <Box sx={{ mt: 0, mb: 3 }}>
          <IconButton
            href="https://www.facebook.com/fastticket.live"
            aria-label="Facebook"
            target="_blank"
          >
            <FacebookIcon
              sx={{ color: "#1877F2", fontSize: { xs: 26, md: 32 } }}
            />
          </IconButton>

          <IconButton
            href="https://www.instagram.com/fastticket.live/"
            aria-label="Instagram"
            target="_blank"
          >
            <InstagramIcon
              sx={{
                fontSize: { xs: 22, md: 26 },
                background:
                  "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
                borderRadius: "6px",
                color: "white",
                padding: "2px",
              }}
            />
          </IconButton>

          <IconButton
            href="https://www.linkedin.com/sharing/share-offsite/?url=https://www.fastticket.live"
            aria-label="LinkedIn"
            target="_blank"
          >
            <LinkedInIcon
              sx={{ color: "#0A66C2", fontSize: { xs: 28, md: 32 } }} // LinkedIn Blue
            />
          </IconButton>

          <IconButton
            href="http://twitter.com/share?text=FastTicket%20Live&url=https://www.fastticket.live"
            aria-label="Twitter"
            target="_blank"
          >
            <XIcon sx={{ color: "#000000", fontSize: { xs: 22, md: 28 } }} />
          </IconButton>

          <IconButton
            href="https://www.youtube.com/@FastTicket-Live"
            aria-label="YouTube"
            target="_blank"
          >
            <YouTubeIcon
              sx={{ color: "#FF0000", fontSize: { xs: 28, md: 32 } }}
            />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
