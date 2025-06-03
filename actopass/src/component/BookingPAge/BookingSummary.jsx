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
import PercentIcon from "@mui/icons-material/Percent";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/GridLegacy";
import { useState, useEffect, useMemo, useCallback } from "react";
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
import {
  useCheckAvailabilityComboPassMutation,
  useCheckAvailabilityMutation,
  useCheckAvailabilitySeasonPassMutation,
} from "../../Redux/Apislice/checkAvailability";
import { useCreatePaymentMutation } from "../../Redux/Apislice/paymentSlice";
import CouponDrawer from "./CouponDrawer";
import { useApplyDiscountMutation } from "../../Redux/Apislice/Discount";
import { initiatePhonePePayment } from "./PhonePePayment";

const BookingSummary = () => {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [donationAdded, setDonationAdded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [shouldProceed, setShouldProceed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [availableCoupons, setAvailableCoupons] = useState([]);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const showLoginModal = useSelector((state) => state.auth.showLoginModal);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state || {};
  const [ip, setIp] = useState("");

  useEffect(() => {
    fetch("https://api.ipify.org?format=json")
      .then((res) => res.json())
      .then((data) => setIp(data.ip))
      .catch(() => setIp("Unable to fetch IP"));
  }, []);

  console.log("booking dat ", bookingData);
  console.log(selectedCoupon);

  const [checkAvailability, { isLoading, isSuccess, isError, data, error }] =
    useCheckAvailabilityMutation();
  const [checkSeasonPass] = useCheckAvailabilitySeasonPassMutation();
  const [checkComboPass] = useCheckAvailabilityComboPassMutation();
  const [createPayment] = useCreatePaymentMutation();
  const [applyDiscount] = useApplyDiscountMutation();

  const storedPhone = user?.MobileNo || localStorage.getItem("MobileNo");
  const {
    EventMasterid,
    OrganizerLoginId,
    SubDeatils,
    TotalTicketQty,
    total,
    BookingDate,
    passType,
    BookingQty,
    TicketTypeid,
    EventPriceSchedularId,
    TicketAmount,
    GSTPercentage,
    GstPrice,
    WithoutGstPrice,
    EventMaster_Seatins,
    ...rest
  } = bookingData;

  useEffect(() => {
    const fetchCoupons = async () => {
      if (!EventMasterid || passType !== "Single Day Pass") {
        return;
      }

      try {
        const mappedSubDetails =
          SubDeatils?.map((ticket) => ({
            BookingQty: ticket.quantity,
            TicketTypeid: ticket.TicketTypeid,
            EventPriceSchedularId: ticket.scheduleId || 0,
            TicketAmount: ticket.ticketPrice || ticket.amount || 0,
            GSTPercentage: ticket.gstPercent || 0,
            GstPrice: ticket.gstPrice || 0,
            WithoutGstPrice: ticket.withoutGst || 0,
            EventMaster_Seatins: ticket.EventMaster_Seatins || "",
          })) ?? [];

        const payload = {
          eventId: EventMasterid,
          BookingDate: BookingDate,
          mobileNo: storedPhone || phone,
          totalTickets: TotalTicketQty,
          SubDeatils: mappedSubDetails,
          Payment: "UPI",
          transactionId: "",
          transactionOrderId: "",
          transactionDate: new Date().toISOString(),
          totalAmount: total,
          TotalBookingAmount: bookingData.total || 0,
          finalAmount: bookingData.total || 0,
          emailId: email || bookingData.EmailId || "",
          couponMasterId: bookingData.CouponcodeMasterid || 0,
          discountAmount: bookingData.DiscountAmount || 0,
          actoCoinAmount: bookingData.ActoCoinAmount || 0,
          totalGstPrice: bookingData.Total_GstPrice || 0,
          totalWithoutGstPrice: bookingData.TotalWithoutGstPrice || 0,
          discountMasterId: bookingData.DiscountMasterid || 0,
          discountType: bookingData.DiscountType || "",
          discountCode: bookingData.DisCountCode || "",
          freeBuyQty: bookingData.Free_Buy_y_Qty || 0,
          passCreate: true,
        };

        const response = await applyDiscount(payload).unwrap();
        setAvailableCoupons(response);
      } catch (err) {
        console.error("Failed to fetch coupons", err);
      }
    };

    fetchCoupons();
  }, [EventMasterid, BookingDate, SubDeatils, phone, email, passType]);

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
      if (user?.Email && !email) {
        setEmail(user.Email);
      }
    }
  }, [dispatch, user, bookingData, phone, email]);

  const totalTickets = useMemo(
    () =>
      bookingData.ticketDetails?.reduce((sum, t) => sum + t.quantity, 0) || 0,
    [bookingData.ticketDetails]
  );

  // Calculate discount amount based on coupon
  const basePrice = bookingData.total || bookingData.ticketPrice || 0;
  const discountAmount = selectedCoupon
    ? selectedCoupon.DiscountValueType === "Percentage"
      ? (basePrice * (selectedCoupon.DiscountValue_PerCentage || 0)) / 100
      : selectedCoupon.DiscountValue_Amount || 0
    : 0;

  const finalTotal = Math.max(0, basePrice - discountAmount);

  const Rupee = ({ amount, fontSize = 12 }) => (
    <Box component="span" sx={{ display: "inline-flex", alignItems: "center" }}>
      <CurrencyRupeeIcon sx={{ fontSize, verticalAlign: "middle", mr: 0.2 }} />
      {amount}
    </Box>
  );
  const generateDiscountPayload = () => {
    if (
      !selectedCoupon ||
      (!selectedCoupon.DiscountAmount &&
        !selectedCoupon.DiscountMasterid &&
        !selectedCoupon.DiscountValueType &&
        !selectedCoupon.DisCountCode)
    ) {
      return {
        CouponcodeMasterid: bookingData.CouponcodeMasterid || 0,
        DiscountAmount: bookingData.DiscountAmount || 0,
        ActoCoinAmount: bookingData.ActoCoinAmount || 0,
        Total_GstPrice: bookingData.Total_GstPrice || 0,
        TotalWithoutGstPrice: bookingData.TotalWithoutGstPrice || 0,
        DiscountMasterid: bookingData.DiscountMasterid || 0,
        DiscountType: bookingData.DiscountType || "",
        DisCountCode: bookingData.DisCountCode || "",
        Free_Buy_y_Qty: bookingData.Free_Buy_y_Qty || 0,
      };
    }

    return {
      CouponcodeMasterid: selectedCoupon.CouponcodeMasterid || 0,
      DiscountAmount: selectedCoupon.DiscountAmount || 0,
      ActoCoinAmount: selectedCoupon.ActoCoinAmount || 0,
      Total_GstPrice: selectedCoupon.Total_GstPrice || 0,
      TotalWithoutGstPrice: selectedCoupon.TotalWithoutGstPrice || 0,
      DiscountMasterid: selectedCoupon.DiscountMasterid || 0,
      DiscountType: selectedCoupon.DiscountType || "",
      DisCountCode: selectedCoupon.DisCountCode || "",
      Free_Buy_y_Qty: selectedCoupon.Free_Buy_y_Qty || 0,
    };
  };
  const handleProceedToPay = useCallback(async () => {
    const storedPhone = user?.MobileNo || localStorage.getItem("MobileNo");
    const isCombo = bookingData.passType === "Combo Pass";

    const isPhoneValid = /^\d{10}$/.test(phone);
    const isEmailValid = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const canProceed = isAuthenticated && isPhoneValid && isEmailValid;
    const discountPayload = generateDiscountPayload();
    if (!isEmailValid) {
      alert("Please enter a valid email.");
      setClicked(false);
      return;
    }

    if (clicked) return;
    setClicked(true);

    if (!storedPhone && !isPhoneValid(phone)) {
      dispatch(openLoginModal());
      setClicked(false);
      return;
    }

    if (!storedPhone && isPhoneValid) {
      localStorage.setItem("MobileNo", phone);
    }

    try {
      const {
        EventMasterid,
        OrganizerLoginId,
        SubDeatils,
        TotalTicketQty,
        total,
        BookingDate,
        passType,
        ...rest
      } = bookingData;

      const ticketDetails =
        SubDeatils?.map((ticket) => ({
          EventMasterid,
          ticketTypeid: ticket.TicketTypeid,
          EventMaster_Seatins: ticket.EventMaster_Seatins,
          comboTypeid: ticket.EventMaster_ComoboTypeid,
          sessionTypeid: ticket.EventMaster_SessionTypeid,
          quantity: ticket.BookingQty,
        })) || [];

      let response;
      switch (bookingData.passType) {
        case "Session Pass":
          response = await checkSeasonPass({
            eventId: EventMasterid,
            organizerId: OrganizerLoginId,
            totalTickets: TotalTicketQty || totalTickets,
            SubDeatils: ticketDetails,
          }).unwrap();
          break;
        case "Combo Pass":
          response = await checkComboPass({
            eventId: EventMasterid,
            organizerId: OrganizerLoginId,
            date: BookingDate,
            totalTickets: TotalTicketQty || totalTickets,
            SubDeatils: ticketDetails,
          }).unwrap();
          break;
        default:
          response = await checkAvailability({
            eventId: EventMasterid,
            orgainerId: OrganizerLoginId,
            date: BookingDate,
            totalTickets: TotalTicketQty || totalTickets,
            SubDeatils: ticketDetails,
          }).unwrap();
          break;
      }

      if (response.ResponseCode === 0 && response.IsAvailable) {
        const phonePeRes = await initiatePhonePePayment({
          mobileNumber: storedPhone || phone,
          name: user?.FullName || "User",
          eventName: bookingData?.EventName || "Event",
          paymentAmount: finalTotal,
        });

        // Ensure payment URL creation was successful
        const {
          data: {
            merchantTransactionId = "",
            merchantOrderId = "",
            transactionDate = new Date().toISOString(),
          } = {},
        } = phonePeRes || {};

        // Step 2: Prepare payload after getting transaction info
        const paymentPayload = {
          EventMasterid,
          [isCombo ? "BookDate" : "BookingDate"]: BookingDate,
          MobileNo: storedPhone || phone,
          TotalTicketQty,
          SubDeatils: SubDeatils.map((ticket) => ({
            EventMasterid,
            BookingQty: ticket.quantity,
            TicketTypeid: ticket.TicketTypeid,
            EventPriceSchedularId: ticket.EventPriceSchedularId || 0,
            TicketAmount: (ticket.ticketPrice ?? 0) * ticket.quantity,
            GSTPercentage: ticket.GSTPercentage || 0,
            GstPrice: ticket.GstPrice || 0,
            WithoutGstPrice: ticket.WithoutGstPrice || 0,
            EventMaster_Seatins: ticket.EventMaster_Seatins,
            EventMaster_ComoboTypeid: ticket.comboTypeid || 0,
            EventMaster_SessionTypeid: ticket.sessionTypeid || 0,
          })),
          TranscationId: merchantTransactionId,
          Transcation_OrderId: merchantOrderId,
          TranscationDate: transactionDate,
          TotalBookingAmount: total || 0,
          FinalAmount: finalTotal || 0,
          EmailId: email || bookingData.EmailId || "",
          PassCreate: true,
          ...discountPayload,
        };
        console.log("Final Payment Payload:", paymentPayload);

        const paymentResponse = await createPayment({
          type: bookingData.passType,
          payload: paymentPayload,
        }).unwrap();

        // await initiatePhonePePayment({
        //   mobileNumber: storedPhone || phone,
        //   name: user?.FullName || "User",
        //   eventName: bookingData?.EventName || "Event",
        //   paymentAmount: finalTotal,
        // });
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
  }, [
    phone,
    user,
    bookingData,
    email,
    totalTickets,
    dispatch,
    navigate,
    selectedCoupon,
  ]);

  useEffect(() => {
    if (isAuthenticated && shouldProceed) {
      handleProceedToPay();
    }
  }, [isAuthenticated, shouldProceed]);
  const onProceedClick = () => {
    if (isAuthenticated) {
      handleProceedToPay();
    } else {
      setShouldProceed(true);
      dispatch(openLoginModal());
    }
  };
  useEffect(() => {
    if (!bookingData?.eventName) {
      navigate("/", { replace: true });
    }
  }, [bookingData, navigate]);
  const handleSelectCoupon = (coupon) => {
    setSelectedCoupon(coupon);
    setDrawerOpen(false);
  };

  const handleRemoveCoupon = () => {
    setSelectedCoupon(null);
  };

  const handleApplyCouponCode = (code) => {
    setSelectedCoupon((prev) => ({
      id: Date.now(),
      name: code.toUpperCase(),
    }));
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
                  width: 300,
                  aspectRatio: "11 / 13",
                  objectFit: "cover",
                  borderRadius: 2,
                  height: "auto",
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
                  ?.split(", May")
                  .map((part, index) =>
                    index === 0 ? part.trim() : `May ${part.trim()}`
                  )
                  .join(" | ") ?? bookingData?.eventStartDate}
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
                      error={
                        !!email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                      }
                      helperText={
                        !!email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                          ? "Please enter a valid email."
                          : ""
                      }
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
              {availableCoupons?.length > 0 && (
                <>
                  <Box
                    sx={{
                      border: "1px dashed",
                      borderColor: "primary.main",
                      borderRadius: 2,
                      p: 1.5,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 2,
                      bgcolor: selectedCoupon
                        ? "primary.light"
                        : "background.paper",
                      transition: "all 0.3s ease-in-out",
                      cursor: selectedCoupon ? "default" : "pointer",
                      "&:hover": {
                        bgcolor: selectedCoupon
                          ? "primary.light"
                          : "action.hover",
                      },
                    }}
                    onClick={() => !selectedCoupon && setDrawerOpen(true)}
                  >
                    {selectedCoupon ? (
                      <Box>
                        <Typography fontWeight={700} variant="body2">
                          {selectedCoupon.DisCountCode}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                          }}
                        >
                          {selectedCoupon.DiscountValueType === "Percentage" ? (
                            `${selectedCoupon.DiscountValue_PerCentage}% Off`
                          ) : (
                            <>
                              <CurrencyRupeeIcon fontSize="inherit" />
                              {selectedCoupon.DiscountValue_Amount} Off
                            </>
                          )}
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                          Offer applied on the bill
                        </Typography>
                      </Box>
                    ) : (
                      <Typography p={1} fontWeight={600}>
                        Apply Coupon
                      </Typography>
                    )}

                    {selectedCoupon && (
                      <Typography
                        variant="body2"
                        fontWeight={700}
                        color="primary"
                        sx={{ cursor: "pointer" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveCoupon();
                        }}
                      >
                        REMOVE
                      </Typography>
                    )}
                  </Box>
                  <CouponDrawer
                    open={drawerOpen}
                    onClose={() => setDrawerOpen(false)}
                    coupons={availableCoupons}
                    selectedCoupon={selectedCoupon}
                    onSelectCoupon={handleSelectCoupon}
                    onApplyCouponCode={handleApplyCouponCode}
                  />
                </>
              )}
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
                {/* <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2">Sub Total</Typography> 
                   <Typography variant="body2" fontWeight="bold">
                    <Rupee amount={bookingData.ticketPrice} />
                  </Typography>                
                </Box> */}

                {/* Total Before Discount */}
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2">Total</Typography>
                  <Typography fontWeight={600}>
                    <Rupee amount={bookingData.ticketPrice.toFixed(2)} />
                  </Typography>
                </Box>

                {/* Discount Row */}
                {discountAmount > 0 && (
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography variant="body2" color="error">
                      Discount
                    </Typography>
                    <Typography fontWeight={600} color="error">
                      - <Rupee amount={discountAmount.toFixed(2)} />
                    </Typography>
                  </Box>
                )}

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
                mt={2}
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
                Your IP Address: {ip || "Loading..."}
              </Typography>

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
              {/* <Button
                variant="contained"
                color="primary"
                fullWidth
                size="large"
                onClick={onProceedClick}
                disabled={clicked || isLoading || !totalTickets}
                sx={{ mt: 2 }}
              >
                {isLoading || clicked
                  ? "Checking Availability..."
                  : "Proceed to Pay"}
              </Button> */}
              <Button
                variant="contained"
                fullWidth
                onClick={onProceedClick}
                disabled={clicked}
                sx={{ mt: 2 }}
              >
                {clicked ? <CircularProgress size={24} /> : "Proceed to Pay"}
              </Button>
            </Paper>
          </Box>
        </Grid>
        {/* Login Modal */}
        {/* <Dialog
          open={showLoginModal}
          onClose={() => dispatch(closeLoginModal())}
        >
          <DialogTitle>Login Required</DialogTitle>
          <DialogContent>
            <LoginModal />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => dispatch(closeLoginModal())}>Cancel</Button>
          </DialogActions>
        </Dialog> */}
        {/* {showLoginModal && <LoginModal phone={phone} setPhone={setPhone} />} */}
        <LoginModal
          open={showLoginModal}
          onClose={() => dispatch(closeLoginModal())}
        />
      </Grid>
    </Container>
  );
};

export default BookingSummary;
