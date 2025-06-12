import React from "react";
import { Breadcrumbs, Container, Link, Typography } from "@mui/material";
import { useLocation, Link as RouterLink } from "react-router-dom";

// Exact paths to hide breadcrumbs
const hiddenExactPaths = [
  "/",
  "/home",
  // "/about",
  // "/blog",
  "/faQs",
  "/terms",
  "/explore",
  "/list-your-events",
  "/your-orders",
];

// Paths that should hide breadcrumbs if they START with this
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
  const pathnames = location.pathname.split("/").filter((x) => x);
  const currentPath = location.pathname.toLowerCase();

  // Check if current path exactly matches any in hiddenExactPaths
  const isHiddenExact = hiddenExactPaths.includes(currentPath);

  // Check if current path starts with any hidden prefixes
  const isHiddenPrefix = hiddenPathPrefixes.some((prefix) =>
    currentPath.startsWith(prefix)
  );

  if (isHiddenExact || isHiddenPrefix) return null;

  return (
    <Container>
      <Breadcrumbs aria-label="breadcrumb" sx={{ my: 2, px: 2 }}>
        <Link component={RouterLink} underline="hover" color="inherit" to="/">
          Home
        </Link>

        {pathnames.map((value, index) => {
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathnames.length - 1;
          const lowerValue = value.toLowerCase();
          const nameFromMap =
            breadcrumbNameMap[lowerValue] || formatSegment(value);

          return isLast ? (
            <Typography color="text.primary" key={to}>
              {nameFromMap}
            </Typography>
          ) : (
            <Link
              component={RouterLink}
              underline="hover"
              color="inherit"
              to={to}
              key={to}
            >
              {nameFromMap}
            </Link>
          );
        })}
      </Breadcrumbs>
    </Container>
  );
};

export default AppBreadcrumbs;
