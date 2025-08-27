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

  // Map clean breadcrumb labels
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
    "ticket-details": "Ticket Details",
    "booking-flow": "Booking Flow",
    "booking-summary": "Booking Summary",
    bookingsummary: "Booking Summary",
    search: "Search",
    "discounts-offers": "Offers",
    login: "Login",
    event: "Event",
  };

  const formatSegment = (segment) =>
    segment.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

  // Completely hide breadcrumbs for these exact paths
  const hiddenExactPaths = [
    "/",
    "/about",
    "/blog",
    "/explore",
    "/list-your-events",
    "/your-orders",
    "/discounts-offers",
    "/list-your-show",
    "/search",
    "/payment-success",
  ];

  // Hide for these pattern paths
  const hiddenPatternPaths = [
    "/event/:eventMasterId/booking-flow",
    "/event/:eventMasterId",
    "/navratri/:eventMasterId",
  ];

  const hiddenPathPrefixes = [];

  const isHiddenExact = hiddenExactPaths.includes(currentPath);
  const isHiddenPattern = hiddenPatternPaths.some((pattern) =>
    matchPath({ path: pattern, end: true }, currentPath)
  );
  const isHiddenPrefix = hiddenPathPrefixes.some((prefix) =>
    currentPath.startsWith(prefix)
  );

  if (isHiddenExact || isHiddenPattern || isHiddenPrefix) return null;

  const isBookingSummary = matchPath(
    { path: "/event/bookingsummary/:eventMasterId", end: true },
    currentPath
  );

  return (
    <Box sx={{ backgroundColor: isBookingSummary ? "#f9f9fb" : "transparent" }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            py: 2,
            px: 1,
            overflowX: isMobile ? "auto" : "visible",
          }}
        >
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
            {/* Home always clickable */}
            <Link
              component={RouterLink}
              to="/"
              underline="hover"
              sx={{
                fontWeight: 500,
                color: theme.palette.text.secondary,
                "&:hover": { color: theme.palette.primary.dark },
              }}
            >
              Home
            </Link>

            {pathnames.map((value, index) => {
              // 🎯 Special handling for artist & organizer detail pages: /artist/:id/:slug or /organizer/:id/:slug
              if (
                pathnames[0] === "artist" ||
                pathnames[0] === "organizer" ||
                pathnames[0] === "sponsor"
              ) {
                if (index === pathnames.length - 1) {
                  return (
                    <Typography
                      key={value}
                      sx={{
                        fontWeight: 400,
                        color: theme.palette.primary.dark,
                      }}
                    >
                      {formatSegment(value)}
                    </Typography>
                  );
                }
                return null;
              }

              // 🔹 Special handling for booking summary pages
              if (
                pathnames[0] === "event" &&
                pathnames[1] === "bookingsummary"
              ) {
                const eventMasterId = pathnames[2];

                // ✅ Make "Event" clickable → /event/:eventMasterId
                if (index === 0) {
                  return (
                    <Link
                      key="event"
                      component={RouterLink}
                      to={`/event/${eventMasterId}`}
                      underline="hover"
                      sx={{
                        fontWeight: 400,
                        color: theme.palette.text.secondary,
                        "&:hover": { color: theme.palette.primary.dark },
                      }}
                    >
                      Event Detail
                    </Link>
                  );
                }

                // ✅ "Booking Summary" → non-clickable
                if (index === 1) {
                  return (
                    <Typography
                      key="bookingsummary"
                      sx={{
                        fontWeight: 400,
                        color: theme.palette.primary.dark,
                      }}
                    >
                      Booking Summary
                    </Typography>
                  );
                }

                // ✅ Hide eventMasterId in breadcrumbs
                return null;
              }

              // 🔹 Skip ID segments for these patterns
              if (
                (pathnames[0] === "sponsor" && index === 1) ||
                (pathnames[0] === "your-orders" &&
                  pathnames[1] === "ticket-details" &&
                  (index === 1 || index === 2))
              ) {
                return null;
              }

              const to = `/${pathnames.slice(0, index + 1).join("/")}`;
              const isLast = index === pathnames.length - 1;
              const label =
                breadcrumbNameMap[value.toLowerCase()] || formatSegment(value);

              // 🔹 Non-clickable pages
              const isSpecialPage =
                pathnames[0] === "services" ||
                pathnames[0] === "sponsor" ||
                (pathnames[0] === "your-orders" &&
                  pathnames[1] === "ticket-details" &&
                  index === 1);

              if (isLast || isSpecialPage) {
                return (
                  <Typography
                    key={to}
                    sx={{
                      fontWeight: 400,
                      color: isLast
                        ? theme.palette.primary.dark
                        : theme.palette.text.secondary,
                    }}
                  >
                    {label}
                  </Typography>
                );
              }

              return (
                <Link
                  key={to}
                  component={RouterLink}
                  to={to}
                  underline="hover"
                  sx={{
                    fontWeight: 400,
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
    </Box>
  );
};

export default AppBreadcrumbs;
