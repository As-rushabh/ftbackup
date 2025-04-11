import React, { useState, useRef } from "react";
import { images } from "../component/image";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Container,
  Stack,
  IconButton,
  TextField,
} from "@mui/material";

const cities = [
  "Kanpur",
  "Prayagraj",
  "Mumbai",
  "Jaipur",
  "Delhi",
  "Goa",
  "Rajkot",
  "Lucknow",
  "Manali",
  "Pune",
  "Udaipur",
  "Ahmedabad",
  "Online",
  "Surat",
  "Vadodara",
];

const events = [
  {
    title: "All Gujarat Fashion Show 2025 – Season 4",
    image:
      "https://actopass.co.in/cdn/shop/files/1306x774_1270x.png?v=1739431676",
    city: "Ahmedabad",
  },
  {
    title: "Arush Stories Of Peace",
    image:
      "https://actopass.co.in/cdn/shop/files/web_1306-774_1270x.jpg?v=1743051630",
    city: "Rajkot",
  },
  {
    title: "Labour Day Online Drawing Competition",
    image: `${images.slide3}`,
    city: "Online",
  },
  {
    title: "All Gujarat Fashion Show 2025 – Season 4",
    image:
      "https://actopass.co.in/cdn/shop/files/1306x774_1270x.png?v=1739431676",
    city: "Goa",
  },
  {
    title: "Arush Stories Of Peace",
    image:
      "https://actopass.co.in/cdn/shop/files/web_1306-774_1270x.jpg?v=1743051630",
    city: "Delhi",
  },
  {
    title: "Labour Day Online Drawing Competition",
    image: `${images.slide3}`,
    city: "Udaipur",
  },
];

export default function Explore() {
  const [selectedCity, setSelectedCity] = useState("");
  const [searchCity, setSearchCity] = useState(""); // <--- new state for search
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 150;
    if (container) {
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(searchCity.toLowerCase())
  );

  const filteredEvents = selectedCity
    ? events.filter((event) => event.city === selectedCity)
    : events;

  return (
    <Container>
      <Box>
        {/* City Filter */}
        <Box>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            EVENTS IN YOUR CITY
          </Typography>

          <Stack direction="row" alignItems="center" spacing={1} mt={2} mb={3}>
            <IconButton
              onClick={() => scroll("left")}
              sx={{
                backgroundColor: "#f0f0f0",
                "&:hover": {
                  backgroundColor: "#d9d9d9",
                },
                borderRadius: "50%",
                boxShadow: 1,
              }}
            >
              <ChevronLeft />
            </IconButton>

            <Box
              ref={scrollRef}
              onWheel={(e) => {
                // Only activate horizontal scroll if deltaY (vertical wheel) is used
                if (scrollRef.current && e.deltaY !== 0) {
                  e.preventDefault(); // Prevent vertical scroll
                  scrollRef.current.scrollLeft += e.deltaY; // Scroll horizontally
                }
              }}
              sx={{
                display: "flex",
                gap: 1,
                overflowX: "auto",
                whiteSpace: "nowrap",
                scrollbarWidth: "none",
                "&::-webkit-scrollbar": {
                  display: "none",
                },
                flex: 1,
                py: 1,
              }}
            >
              {cities.map((city) => (
                <Button
                  key={city}
                  variant={selectedCity === city ? "contained" : "outlined"}
                  onClick={() => setSelectedCity(city)}
                  sx={{
                    borderRadius: "30px",
                    fontSize: "0.8rem",
                    px: 2.5,
                    minWidth: "max-content",
                  }}
                >
                  {city}
                </Button>
              ))}
            </Box>

            <IconButton
              onClick={() => scroll("right")}
              sx={{
                backgroundColor: "#f0f0f0",
                "&:hover": {
                  backgroundColor: "#d9d9d9",
                },
                borderRadius: "50%",
                boxShadow: 1,
              }}
            >
              <ChevronRight />
            </IconButton>
          </Stack>
        </Box>

        {/* Event Cards */}
        <Grid size={{ xs: 12 }} container spacing={3} mb={5}>
          {filteredEvents.map((event, index) => (
            <Grid item size={{ xs: 6, md: 4 }} key={index}>
              <Card sx={{ borderRadius: 3 }} sx={{ cursor: "pointer" }}>
                <CardMedia
                  component="img"
                  height="180"
                  image={event.image}
                  alt={event.title}
                  sx={{
                    objectFit: "cover",
                    transition: "transform 0.3s ease-in-out",
                    "&:hover": {
                      transform: "scale(1.05)",
                    },
                  }}
                />
                <CardContent>
                  <Typography fontWeight="medium">{event.title}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
