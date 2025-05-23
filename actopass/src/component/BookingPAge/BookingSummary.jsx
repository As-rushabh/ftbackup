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
import { useState, useEffect, useMemo } from "react";
import { MdEco } from "react-icons/md";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { useDispatch, useSelector } from "react-redux";
import {
  closeLoginModal,
  login,
  openLoginModal,
  setUser,
} from "../../Redux/Slice/Authslice";
import LoginModal from "../Auth/LoginModal";
import { useCheckAvailabilityMutation } from "../../Redux/Apislice/checkAvailability";
import { useCreatePaymentMutation } from "../../Redux/Apislice/paymentSlice";

const BookingSummary = () => {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [donationAdded, setDonationAdded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const showLoginModal = useSelector((state) => state.auth.showLoginModal);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state || {};
  console.log("book", bookingData.eventStartDate);

  const [checkAvailability, { isLoading, isSuccess, isError, data, error }] =
    useCheckAvailabilityMutation();
  const [createPayment] = useCreatePaymentMutation();
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      if (!user || user.MobileNo !== parsedUser.MobileNo) {
        dispatch(setUser(parsedUser));
      }
    }

    if (user) {
      if (!phone && user.MobileNo) {
        setPhone(user.MobileNo || "");
      }
      if (!email && user.Email) {
        setEmail(user.Email || "");
      }
    }
    if (!bookingData.eventName) {
      navigate("/");
    }
  }, [dispatch, user, bookingData, navigate, phone, email]);
  const totalTickets = useMemo(
    () =>
      bookingData.ticketDetails?.reduce((sum, t) => sum + t.quantity, 0) || 0,
    [bookingData.ticketDetails]
  );

  const finalTotal = useMemo(() => bookingData.total || 0, [bookingData.total]);

  // const totalTickets = bookingData.ticketDetails?.reduce(
  //   (sum, t) => sum + t.quantity,
  //   0
  // );

  // const donationAmount = donationAdded ? totalTickets * 1 : 0;
  // const finalTotal = (bookingData.total || 0) + donationAmount;
  // const finalTotal = bookingData.total || 0;
  const Rupee = ({ amount, fontSize = 12 }) => (
    <Box component="span" sx={{ display: "inline-flex", alignItems: "center" }}>
      <CurrencyRupeeIcon sx={{ fontSize, verticalAlign: "middle", mr: 0.2 }} />
      {amount}
    </Box>
  );

  const handleProceedToPay = async () => {
    const storedPhone = user?.MobileNo || localStorage.getItem("MobileNo");
    const validPhone = /^\d{10}$/.test(phone);
    if (clicked) return;
    setClicked(true);
    if (storedPhone || validPhone) {
      if (!storedPhone && validPhone) {
        localStorage.setItem("MobileNo", phone);
      }

      try {
        console.log("Booking Data:", bookingData);

        const response = await checkAvailability({
          eventId: bookingData.EventMasterid,
          orgainerId: bookingData.OrganizerLoginId,
          date: bookingData.BookingDate,
          totalTickets: bookingData.TotalTicketQty || totalTickets,
          SubDeatils:
            bookingData.SubDeatils?.map((ticket) => ({
              EventMasterid: bookingData.EventMasterid,
              ticketTypeid: ticket.TicketTypeid,
              EventMaster_Seatins: ticket.EventMaster_Seatins,
              quantity: ticket.BookingQty,
            })) || [],
        }).unwrap();

        if (response.ResponseCode === 0 && response.IsAvailable) {
          const paymentPayload = {
            EventMasterid: bookingData.EventMasterid,
            BookingDate: bookingData.BookingDate,
            MobileNo: storedPhone || phone,
            TotalTicketQty: bookingData.TotalTicketQty,
            SubDeatils: bookingData.SubDeatils.map((ticket) => ({
              EventMasterid: bookingData.EventMasterid,
              BookingQty: ticket.BookingQty,
              TicketTypeid: ticket.TicketTypeid,
              EventPriceSchedularId: ticket.EventPriceSchedularId || 0,
              TicketAmount: ticket.ticketPrice * ticket.BookingQty || 0,
              GSTPercentage: ticket.GSTPercentage || 0,
              GstPrice: ticket.GstPrice || 0,
              WithoutGstPrice: ticket.WithoutGstPrice || 0,
              EventMaster_Seatins: ticket.EventMaster_Seatins,
            })),
            TranscationId: "",
            Transcation_OrderId: "",
            TranscationDate: new Date().toISOString(),
            TotalBookingAmount: bookingData.total || 0,
            CouponcodeMasterid: bookingData.CouponcodeMasterid || 0,
            DiscountAmount: bookingData.DiscountAmount || 0,
            ActoCoinAmount: bookingData.ActoCoinAmount || 0,
            EmailId: email || bookingData.EmailId || "",
            FinalAmount: bookingData.total || 0,
            Total_GstPrice: bookingData.Total_GstPrice || 0,
            TotalWithoutGstPrice: bookingData.TotalWithoutGstPrice || 0,
            DiscountMasterid: bookingData.DiscountMasterid || 0,
            DiscountType: bookingData.DiscountType || "",
            DisCountCode: bookingData.DisCountCode || "",
            Free_Buy_y_Qty: bookingData.Free_Buy_y_Qty || 0,
            PassCreate: true,
          };
          console.log("Payment Payload:", paymentPayload);

          const paymentResponse = await createPayment(paymentPayload).unwrap();

          navigate("/your-orders");
        } else {
          alert(response.ResponseMessage || "Tickets not available.");
        }
      } catch (err) {
        console.error("Error checking availability:", err);
        alert(
          "An error occurred while checking ticket availability. Please try again later."
        );
      } finally {
        setClicked(false);
      }
    } else {
      dispatch(openLoginModal());
    }
  };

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
                src={
                  bookingData?.EventImage?.Event_FilePath ||
                  "/default-event.jpg"
                }
                alt={bookingData?.eventName || "Event image"}
                sx={{
                  width: "100%",
                  maxHeight: 300,
                  height: "auto",
                  objectFit: "cover",
                  borderRadius: 2,
                  boxShadow: 3,
                  mb: 2,
                  mt: 2,
                  display: "block",
                }}
              />

              <Typography variant="body2" color="text.secondary">
                {bookingData?.venue}
              </Typography>
              <Typography variant="body2" gutterBottom>
                {bookingData.date
                  .split(", May")
                  .map((part, index) =>
                    index === 0 ? part.trim() : `May ${part.trim()}`
                  )
                  .join(" | ") || bookingData?.eventStartDate}
                {bookingData.time ? `, ${bookingData.time}` : ""}
              </Typography>
            </Box>

            {isAuthenticated && (
              <Box
                mt={3}
                p={2}
                border={1}
                borderColor="grey.300"
                borderRadius={2}
                bgcolor="#f9f9f9"
              >
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  Contact Details
                </Typography>

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Phone Number"
                      fullWidth
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      margin="dense"
                      type="tel"
                      inputProps={{ maxLength: 15 }}
                      error={phone.length > 0 && !/^\d{10}$/.test(phone)}
                      helperText={
                        phone.length > 0 && !/^\d{10}$/.test(phone)
                          ? "Please enter a valid 10-digit phone number."
                          : " "
                      }
                      disabled={Boolean(user?.MobileNo)}
                      variant="outlined"
                      size="small"
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Email (optional)"
                      fullWidth
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      margin="dense"
                      type="email"
                      variant="outlined"
                      size="small"
                    />
                  </Grid>
                </Grid>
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
                {bookingData.date
                  .split(", May")
                  .map((part, index) =>
                    index === 0 ? part.trim() : `May ${part.trim()}`
                  )
                  .join(" | ") || bookingData?.eventStartDate}
                {bookingData.time ? `, ${bookingData.time}` : ""}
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
                    <Rupee amount={bookingData.ticketPrice} />
                  </Typography>
                </Box>
                {/* <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2">+ Booking Fees</Typography>
                  <Typography variant="body2" fontWeight="bold">
                    <Rupee amount={bookingData.bookingFee.toFixed(2)} />
                  </Typography>
                </Box> */}
              </Stack>

              {/* Donation Section */}
              {/* <Box bgcolor="#f8f8f8" p={2} borderRadius={1.5} mt={2}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Box>
                    <Typography variant="body2" fontWeight="bold">
                      🌱 Plant a Tree, Breathe Free
                    </Typography>
                    <Typography variant="caption">
                      (₹1 per ticket funds tree planting)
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
              </Box> */}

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

              {/* <Typography
                variant="caption"
                display="block"
                textAlign="center"
                color="text.secondary"
                mt={2}
              >
                Your IP Address : 163.53.179.45
              </Typography> */}

              {/* <Button
                fullWidth
                variant="contained"
                color="primary"
                sx={{ mt: 2 }}
                onClick={() => {
                  const storedPhone = localStorage.getItem("MobileNo");
                  const validPhone = /^\d{10}$/.test(phone);

                  if (storedPhone || validPhone) {
                    if (!storedPhone && validPhone) {
                      localStorage.setItem("userPhone", phone);
                    }
                    navigate("/payment", { state: bookingData });
                  } else {
                    dispatch(openLoginModal());
                  }
                }}
              >
                Proceed to Pay
              </Button> */}
              <Button
                fullWidth
                variant="contained"
                color="primary"
                sx={{ mt: 2 }}
                onClick={handleProceedToPay}
                disabled={isLoading || clicked}
              >
                {isLoading || clicked ? "Checking..." : "Proceed to Pay"}
              </Button>
            </Paper>
          </Box>
        </Grid>

        {showLoginModal && <LoginModal phone={phone} setPhone={setPhone} />}
      </Grid>
    </Container>
  );
};

export default BookingSummary;
