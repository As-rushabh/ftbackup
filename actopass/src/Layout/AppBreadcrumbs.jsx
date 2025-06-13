import React from "react";
import {
  Breadcrumbs,
  Container,
  Link,
  Typography,
  Box,
  useMediaQuery,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { useTheme } from "@mui/material/styles";
import { useLocation, Link as RouterLink } from "react-router-dom";

const hiddenExactPaths = [
  "/",
  "/home",
  "/about",
  "/blog",
  "/faQs",
  "/terms",
  "/explore",
  "/list-your-events",
  "/your-orders",
];

const hiddenPathPrefixes = ["/event"];

const breadcrumbNameMap = {
  home: "Home",
  explore: "Explore",
  about: "About",
  blog: "Blog",
  "list-your-events": "List Your Events",
  contact_us: "Contact Us",
  faQs: "FAQs",
  terms: "Terms & Conditions",
  "privacy-policy": "Privacy Policy",
  "return-policy": "Return Policy",
  "organisers-terms": "Organisers Terms",
  services: "Services",
  rfid: "RFID",
  venue: "Venue",
  "printing-service": "Printing Service",
  food: "Food",
  parking: "Parking",
  sponsor: "Sponsor",
  "artist-inquiry": "Artist Inquiry",
  "artist-info": "Artist Info",
  "vendor-regestration": "Vendor Registration",
  "testimonial-performance": "Testimonial",
  profile: "Profile",
  "your-orders": "Your Orders",
  "booking-flow": "Booking Flow",
  "booking-summary": "Booking Summary",
};

const formatSegment = (segment) =>
  segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const AppBreadcrumbs = () => {
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const pathnames = location.pathname.split("/").filter((x) => x);
  const currentPath = location.pathname.toLowerCase();

  const isHiddenExact = hiddenExactPaths.includes(currentPath);
  const isHiddenPrefix = hiddenPathPrefixes.some((prefix) =>
    currentPath.startsWith(prefix)
  );

  if (isHiddenExact || isHiddenPrefix) return null;

  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          mt: 3,
          mb: 0,  
          px: 1,
          overflowX: isMobile ? "auto" : "visible",
        }}
      >
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          aria-label="breadcrumb"
          sx={{
            fontSize: 14,
            "& .MuiBreadcrumbs-separator": { color: "text.secondary" },
          }}
        >
          <Link
            component={RouterLink}
            underline="hover"
            color="inherit"
            to="/"
            sx={{
              fontWeight: 500,
              "&:hover": { color: "primary.main" },
            }}
          >
            Home
          </Link>

          {pathnames.map((value, index) => {
            const to = `/${pathnames.slice(0, index + 1).join("/")}`;
            const isLast = index === pathnames.length - 1;
            const lowerValue = value.toLowerCase();
            const nameFromMap =
              breadcrumbNameMap[lowerValue] || formatSegment(value);

            return isLast ? (
              <Typography
                color="text.primary"
                key={to}
                sx={{ fontWeight: 600 }}
              >
                {nameFromMap}
              </Typography>
            ) : (
              <Link
                component={RouterLink}
                underline="hover"
                color="inherit"
                to={to}
                key={to}
                sx={{
                  fontWeight: 500,
                  "&:hover": { color: "primary.main" },
                }}
              >
                {nameFromMap}
              </Link>
            );
          })}
        </Breadcrumbs>
      </Box>
    </Container>
  );
};

export default AppBreadcrumbs;
