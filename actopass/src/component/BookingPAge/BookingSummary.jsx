import { useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Paper,
  Divider,
  Button,
  Container,
  Chip,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import Grid from "@mui/material/GridLegacy";
import { useState, useEffect } from "react";
import { MdEco } from "react-icons/md";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { useDispatch, useSelector } from "react-redux";
import {
  closeLoginModal,
  login,
  openLoginModal,
} from "../../Redux/Slice/Authslice";
import LoginModal from "../Auth/LoginModal";

const BookingSummary = () => {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [donationAdded, setDonationAdded] = useState(false);
  const dispatch = useDispatch();

  const showLoginModal = useSelector((state) => state.auth.showLoginModal);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state || {};

  useEffect(() => {
    if (!bookingData.eventName) {
      navigate("/"); // Redirect if there's no booking data
    }
  }, [bookingData.eventName, navigate]);

  const totalTickets = bookingData.ticketDetails?.reduce(
    (sum, t) => sum + t.quantity,
    0
  );

  const donationAmount = donationAdded ? totalTickets * 1 : 0;
  const finalTotal = (bookingData.total || 0) + donationAmount;

  const Rupee = ({ amount, fontSize = 12 }) => (
    <Box component="span" sx={{ display: "inline-flex", alignItems: "center" }}>
      <CurrencyRupeeIcon sx={{ fontSize, verticalAlign: "middle", mr: 0.2 }} />
      {amount}
    </Box>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4} justifyContent="center">
        {/* Left section */}
        <Grid item xs={12} md={7}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Box mb={3} textAlign="left">
              <Typography variant="h6" fontWeight="bold">
                {bookingData?.eventName}
              </Typography>
              <Box
                component="img"
                src={bookingData?.EventImage?.Event_FilePath}
                alt={bookingData?.eventName}
                sx={{
                  width: "100%",
                  maxHeight: 300,
                  objectFit: "cover",
                  borderRadius: "16px",
                  boxShadow: 3,
                  mb: 2,
                  mt: 2,
                  position: "relative",
                }}
              />
              <Typography variant="body2" color="text.secondary">
                {bookingData?.venue}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {bookingData?.date}, {bookingData?.time}
              </Typography>
            </Box>

            {!isAuthenticated && (
              <Box mt={3}>
                <TextField
                  label="Phone Number"
                  fullWidth
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  margin="dense"
                  type="tel"
                  inputProps={{ maxLength: 15 }}
                />
                <TextField
                  label="Email (optional)"
                  fullWidth
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  margin="dense"
                  type="email"
                />
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Right summary */}
        <Grid item xs={12} md={5}>
          <Box sx={{ position: "sticky", top: 90 }}>
            <Paper
              elevation={3}
              sx={{
                maxWidth: 400,
                mx: "auto",
                py: 3,
                px: 2.5,
                borderRadius: 3,
                bgcolor: "#fff",
                position: "relative",
                overflow: "hidden",
                "&::before, &::after": {
                  content: '""',
                  position: "absolute",
                  top: "45%",
                  transform: "translateY(-50%)",
                  width: 30,
                  height: 30,
                  bgcolor: "#e0e0e0",
                  borderRadius: "50%",
                  boxShadow: "0 0 0 1px #e0e0e0",
                  zIndex: 1,
                },
                "&::before": { left: -15 },
                "&::after": { right: -15 },
              }}
            >
              <Typography
                variant="subtitle2"
                color="text.secondary"
                gutterBottom
                sx={{ borderBottom: "1px solid #ddd", pb: 1, mb: 2 }}
              >
                ORDER SUMMARY
              </Typography>

              <Box display="flex" justifyContent="space-between" mb={2}>
                <Typography variant="h6" fontWeight="bold">
                  {totalTickets}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Tickets
                </Typography>
              </Box>

              <Typography variant="subtitle1" fontWeight="bold">
                {bookingData.eventName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {bookingData.venue}
              </Typography>

              <Chip
                icon={<ConfirmationNumberIcon fontSize="small" />}
                label="M-Ticket"
                size="small"
                sx={{
                  bgcolor: "#f5f5f5",
                  color: "text.secondary",
                  mt: 1,
                  mb: 2,
                }}
              />

              <Typography variant="body2" gutterBottom>
                {bookingData.date}, {bookingData.time}
              </Typography>

              <Divider sx={{ my: 2 }} />

              {/* Ticket list */}
              {bookingData.ticketDetails?.some((t) => t.quantity > 0) && (
                <Box mb={2}>
                  {bookingData.ticketDetails
                    .filter((ticket) => ticket.quantity > 0)
                    .map((ticket, index, arr) => (
                      <Box key={index} mb={index !== arr.length - 1 ? 1.5 : 0}>
                        <Box display="flex" justifyContent="space-between">
                          <Typography variant="body2">
                            {ticket.ticketName.toUpperCase()} (
                            <CurrencyRupeeIcon
                              sx={{ fontSize: 14, verticalAlign: "middle" }}
                            />
                            {ticket.ticketPrice.toLocaleString("en-IN")} ×{" "}
                            {ticket.quantity})
                          </Typography>
                          <Typography fontWeight={600}>
                            <Rupee
                              amount={ticket.total.toLocaleString("en-IN")}
                            />
                          </Typography>
                        </Box>
                        {index !== arr.length - 1 && <Divider sx={{ my: 1 }} />}
                      </Box>
                    ))}
                </Box>
              )}

              <Divider sx={{ my: 2 }} />

              <Stack spacing={1}>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2">Sub Total</Typography>
                  <Typography variant="body2" fontWeight="bold">
                    <Rupee amount={bookingData.ticketPrice.toFixed(2)} />
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2">+ Booking Fees</Typography>
                  <Typography variant="body2" fontWeight="bold">
                    <Rupee amount={bookingData.bookingFee.toFixed(2)} />
                  </Typography>
                </Box>
              </Stack>

              {/* Donation Section */}
              <Box bgcolor="#f8f8f8" p={2} borderRadius={1.5} mt={2}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Box>
                    <Typography variant="body2" fontWeight="bold">
                      🎗️ Donate to BookAChange
                    </Typography>
                    <Typography variant="caption">
                      ( ₹1 per ticket will be added)
                    </Typography>
                  </Box>
                  <Typography variant="body2" fontWeight="bold">
                    <Rupee amount={donationAmount} />
                  </Typography>
                </Box>
                <Button
                  size="small"
                  fullWidth
                  variant={donationAdded ? "contained" : "outlined"}
                  color="error"
                  onClick={() => setDonationAdded(!donationAdded)}
                  sx={{ mt: 1 }}
                  startIcon={donationAdded ? <MdEco /> : <CurrencyRupeeIcon />}
                >
                  {donationAdded ? "Remove Donation" : "Add ₹1"}
                </Button>
              </Box>

              {/* Total Payable */}
              <Box
                bgcolor="#fff3e0"
                p={2}
                mt={3}
                borderRadius={2}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography variant="subtitle2" fontWeight="bold">
                  Amount Payable
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  <Rupee amount={finalTotal.toFixed(2)} />
                </Typography>
              </Box>

              <Typography
                variant="caption"
                display="block"
                textAlign="center"
                color="text.secondary"
                mt={2}
              >
                Your IP Address : 163.53.179.45
              </Typography>

              <Button
                fullWidth
                variant="contained"
                color="primary"
                sx={{ mt: 2 }}
                onClick={() => {
                  if (isAuthenticated || /^\d{10}$/.test(phone)) {
                    navigate("/payment", { state: bookingData });
                  } else {
                    dispatch(openLoginModal());
                  }
                }}
              >
                Proceed to Pay
              </Button>
            </Paper>
          </Box>
        </Grid>
      </Grid>
      {showLoginModal && <LoginModal phone={phone} setPhone={setPhone} />}
    </Container>
  );
};

export default BookingSummary;
