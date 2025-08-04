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
import { useLocation, Link as RouterLink, matchPath } from "react-router-dom";

const AppBreadcrumbs = () => {
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const pathnames = location.pathname.split("/").filter((x) => x);
  const currentPath = location.pathname.toLowerCase();

  // Label map for clean breadcrumb names
  const breadcrumbNameMap = {
    home: "Home",
    explore: "Explore",
    about: "About",
    blog: "Blog",
    "list-your-events": "List Your Events",
    contact_us: "Contact Us",
    faqs: "FAQs",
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
    search: "Search",
    "discounts-offers": "Offers",
    login: "Login",
  };

  // Fallback formatter
  const formatSegment = (segment) =>
    segment.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

  // Paths to completely hide breadcrumb for
  const hiddenExactPaths = [
    "/",
    "/about",
    "/blog",
    "/faqs",
    "/terms",
    "/explore",
    "/list-your-events",
    "/your-orders",
    "/contact_us",
    "/privacy-policy",
    "/return-policy",
    "/organisers-terms",
    "/discounts-offers",
    "/list-your-show",
    "/search",
    "/payment-success",
  ];

  // Paths with dynamic segments
  const hiddenPatternPaths = [
    "/event/:eventMasterId/booking-flow",
    "/event/booking-summary/:eventMasterId",
    "/event/:eventMasterId",
    "/navratri/:eventMasterId",
  ];

  const hiddenPathPrefixes = []; // optional

  // Hide condition checks
  const isHiddenExact = hiddenExactPaths.includes(currentPath);

  const isHiddenPattern = hiddenPatternPaths.some((pattern) =>
    matchPath({ path: pattern, end: true }, currentPath)
  );

  const isHiddenPrefix = hiddenPathPrefixes.some((prefix) =>
    currentPath.startsWith(prefix)
  );

  // Exit if any condition met
  if (isHiddenExact || isHiddenPattern || isHiddenPrefix) return null;

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 3, px: 1, overflowX: isMobile ? "auto" : "visible" }}>
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          aria-label="breadcrumb"
          sx={{
            fontSize: 14,
            "& .MuiBreadcrumbs-separator": {
              color: theme.palette.text.secondary,
            },
          }}
        >
          <Link
            component={RouterLink}
            to="/"
            underline="hover"
            sx={{
              fontWeight: 500,
              color: theme.palette.text.secondary, // lighter purple (#942FFA)
              "&:hover": { color: theme.palette.primary.dark }, // darker on hover
            }}
          >
            Home
          </Link>

          {pathnames.map((value, index) => {
            const to = `/${pathnames.slice(0, index + 1).join("/")}`;
            const isLast = index === pathnames.length - 1;
            const label =
              breadcrumbNameMap[value.toLowerCase()] || formatSegment(value);

            return isLast ? (
              <Typography
                key={to}
                sx={{
                  fontWeight: 700,
                  color: theme.palette.primary.dark,
                }}
              >
                {label}
              </Typography>
            ) : (
              <Link
                key={to}
                component={RouterLink}
                to={to}
                underline="hover"
                sx={{
                  fontWeight: 500,
                  color: theme.palette.text.secondary,
                  "&:hover": { color: theme.palette.primary.dark },
                }}
              >
                {label}
              </Link>
            );
          })}
        </Breadcrumbs>
      </Box>
    </Container>
  );
};

export default AppBreadcrumbs;
