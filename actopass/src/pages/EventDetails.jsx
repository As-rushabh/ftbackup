import React from "react";
import {
  Box,
  Typography,
  Grid,
  Button,
  Chip,
  Divider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Card,
  CardContent,
  TextField,
  IconButton,
  Container,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { images } from "../component/image";

const EventDetails = () => {
  const [ticketType, setTicketType] = React.useState("");
  const [quantity, setQuantity] = React.useState(1);

  const handleQuantityChange = (type) => {
    setQuantity((prev) =>
      type === "inc" ? prev + 1 : prev > 1 ? prev - 1 : 1
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 0 }}>
      <Box sx={{ fontFamily: "'Poppins', sans-serif" }}>
        {/* Top Banner */}
        <Box
          component="img"
          src="https://actopass.co.in/cdn/shop/files/1306x774_1024x1024.png?v=1739431676"
          alt="Event Banner"
          sx={{
            width: "100%",
            height: "auto",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />

        {/* Event Content */}
        <Grid container spacing={4} sx={{ py: 4 }}>
          {/* Left Section */}
          <Grid item xs={12} md={6}>
            <Typography variant="h5" fontWeight={600}>
              All Gujarat Fashion Show 2025 – Season 4
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ mb: 2 }}
              color="text.secondary"
            >
              Organized by: AJ Dance Studio
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              <strong>Event Date:</strong> 11 May – 25 May 2025
            </Typography>

            <Typography variant="subtitle2" fontWeight={600}>
              Categories:
            </Typography>
            <ul>
              <li>Super Kids (3–7 years)</li>
              <li>Super Kid’s King (8–12 years)</li>
              <li>Super Kid’s K-pop (13–17 years)</li>
              <li>Mr. (18–60 years)</li>
              <li>Miss (16+ years)</li>
              <li>Mrs. (All Married Women)</li>
            </ul>

            <Typography variant="subtitle2" fontWeight={600} sx={{ mt: 3 }}>
              Key Points to Note:
            </Typography>
            <ul style={{ fontSize: "14px" }}>
              <li>No exchange or refund once booked.</li>
              <li>Internet handling fees may apply.</li>
              <li>Arrive at least 30 minutes before the event.</li>
              <li>Masks and social distancing mandatory.</li>
              <li>Do not attend if unwell.</li>
              <li>Unauthorized resale may lead to cancellation.</li>
            </ul>

            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1" fontWeight={600}>
              Venue Location
            </Typography>
            <Typography color="text.secondary">
              Vadodara confirmed, Surat & Ahmedabad to be announced.
            </Typography>

            <Box sx={{ mt: 2 }}>
              <iframe
                title="Venue Map"
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: "10px" }}
                loading="lazy"
                allowFullScreen
                src="https://maps.google.com/maps?q=Reliance%20Mall,%20Vadodara&t=&z=13&ie=UTF8&iwloc=&output=embed"
              ></iframe>
            </Box>
          </Grid>

          {/* Right Section */}
          <Grid item xs={12} md={6}>
            <Card size="100%" sx={{ p: 3, borderRadius: 3, boxShadow: 2 }}>
              <Typography variant="h6" fontWeight={600}>
                Rs. 499.00
              </Typography>
              <Typography variant="caption" color="text.secondary">
                (Including handling fees)
              </Typography>

              <Box sx={{ mt: 2 }}>
                <FormControl fullWidth size="100%" sx={{ mb: 2 }}>
                  <InputLabel>Date</InputLabel>
                  <Select defaultValue="11 May 2025 – Ahmedabad" label="Date">
                    <MenuItem value="11 May 2025 – Ahmedabad">
                      11 May – Ahmedabad
                    </MenuItem>
                    <MenuItem value="13 May 2025 – Vadodara">
                      13 May – Vadodara
                    </MenuItem>
                    <MenuItem value="25 May 2025 – Surat">
                      25 May – Surat
                    </MenuItem>
                  </Select>
                </FormControl>

                <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                  <InputLabel>Time</InputLabel>
                  <Select defaultValue="02:00 PM" label="Time">
                    <MenuItem value="02:00 PM">02:00 PM</MenuItem>
                  </Select>
                </FormControl>

                <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                  <InputLabel>Ticket Type</InputLabel>
                  <Select
                    value={ticketType}
                    label="Ticket Type"
                    onChange={(e) => setTicketType(e.target.value)}
                  >
                    <MenuItem value="Super Kids (3–7 years)">
                      Super Kids (3–7 years)
                    </MenuItem>
                    <MenuItem value="Super Kid’s King (8–12 years)">
                      Super Kid’s King
                    </MenuItem>
                    <MenuItem value="K-Pop (13–17 years)">
                      K-Pop (13–17 years)
                    </MenuItem>
                    <MenuItem value="Mr.">Mr. (18–60 years)</MenuItem>
                    <MenuItem value="Miss">Miss (16+ years)</MenuItem>
                    <MenuItem value="Mrs.">Mrs. (All Married Women)</MenuItem>
                  </Select>
                </FormControl>

                <Typography sx={{ mb: 1 }}>Quantity</Typography>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <IconButton onClick={() => handleQuantityChange("dec")}>
                    <RemoveIcon />
                  </IconButton>
                  <TextField
                    value={quantity}
                    size="small"
                    inputProps={{
                      readOnly: true,
                      style: { textAlign: "center" },
                    }}
                    sx={{ width: "50px", mx: 1 }}
                  />
                  <IconButton onClick={() => handleQuantityChange("inc")}>
                    <AddIcon />
                  </IconButton>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  sx={{ backgroundColor: "#8466f1", borderRadius: 2 }}
                >
                  Add To Cart
                </Button>
              </Box>
            </Card>

            {/* Benefits */}
            <Card sx={{ mt: 3, p: 2, borderRadius: 3 }}>
              <Typography variant="subtitle1" fontWeight={600}>
                Actopass Your Reliable Ticket Partner
              </Typography>
              <Typography variant="body2">✅ Secure Checkout</Typography>
              <Typography variant="body2">⚡ Instant Confirmation</Typography>
              <Typography variant="body2">🎫 Official Ticket Seller</Typography>
              <Typography variant="body2">📞 24/7 Customer Service</Typography>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default EventDetails;
