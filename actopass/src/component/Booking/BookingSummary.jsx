import { useLocation, useNavigate, useParams } from "react-router-dom";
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
  Skeleton,
  Grid,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Backdrop from "@mui/material/Backdrop";

import PercentIcon from "@mui/icons-material/Percent";
import { useSnackbar } from "notistack";
import CircularProgress from "@mui/material/CircularProgress";
import { useState, useEffect, useMemo, useCallback } from "react";
import { MdEco } from "react-icons/md";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { useDispatch, useSelector } from "react-redux";
import { setBookingData } from "../../Redux/Slice/bookingSlice";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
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
} from "../../Redux/Apislice/CheckAvailability";
import { useCreatePaymentMutation } from "../../Redux/Apislice/paymentSlice";
import CouponDrawer from "./CouponDrawer";
import { useApplyDiscountMutation } from "../../Redux/Apislice/Discount";
// import { initiatePhonePePayment } from "./PhonePePayment";
import { useSubmitEventAnswersMutation } from "../../Redux/Apislice/QuestionForm";
import { images } from "../image";
import { useTrackVisitorMutation } from "../../Redux/Apislice/visitorsTracking";
import { theme } from "../../utils/Fonts";
import { getIpAddress } from "../../utils/UseIp";
import { useHandleRazorpayPayment } from "./useHandleRazorpayPayment";
import { useBookingSuccessTrackingMutation } from "../../Redux/Apislice/paymentApi";
import ProceedButton from "./ProceedButton";

const BookingSummary = () => {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [donationAdded, setDonationAdded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [shouldProceed, setShouldProceed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [availableCoupons, setAvailableCoupons] = useState([]);
  const [readyToFetchCoupons, setReadyToFetchCoupons] = useState(false);
  const [loadingCoupons, setLoadingCoupons] = useState(false);
  const [ip, setIp] = useState("");
  const dispatch = useDispatch();
  const [trackVisitor] = useTrackVisitorMutation();
  const { handleRazorpayPayment } = useHandleRazorpayPayment();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const {
    DeviceUniqueId,
    DeviceType,
    IpAddress,
    Mobile_LoginId,
    VisitorsTrackingId,
  } = useSelector((state) => state.tracking);
  const user = useSelector((state) => state.auth.user);
  const showLoginModal = useSelector((state) => state.auth.showLoginModal);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const [isVerifying, setIsVerifying] = useState(false);
  const [trackBooking] = useBookingSuccessTrackingMutation();
  const location = useLocation();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { eventMasterId } = useParams();

  // const reduxBookingData = useSelector((state) => state.booking.bookingData);

  // const bookingData = location.state || reduxBookingData;
  const reduxBookingData = useSelector((state) => state.booking.bookingData);

  // ek state banaviye je redux ya location.state ma fallback thay
  const [bookingData, setBookingData] = useState(() => {
    return reduxBookingData || location?.state?.bookingData || null;
  });
  useEffect(() => {
    if (reduxBookingData) {
      setBookingData(reduxBookingData);
    }
  }, [reduxBookingData]);

  useEffect(() => {
    if (!bookingData) {
      navigate(`/event/${eventMasterId}/booking-flow`, { replace: true });
    }
  }, [bookingData, navigate, eventMasterId]);

  useEffect(() => {
    const updateTracking = async () => {
      const ip = await getIpAddress();
      setIp(ip);
    };
    updateTracking();
  }, []);
  if (!bookingData) return null;

  // const [submitEventAnswers] = useSubmitEventAnswersMutation();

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
    TicketAmount,
    GSTPercentage,
    GstPrice,
    WithoutGstPrice,
    EventMaster_Seatins,
    EventImage,
    // PaymentGatWayType,
    // PhonepeDetails,
    // RozarPayDetails,
    ...rest
  } = bookingData;

  useEffect(() => {
    if (
      EventMasterid &&
      BookingDate &&
      passType === "Single Day Pass" &&
      (storedPhone || phone)
    ) {
      setReadyToFetchCoupons(true);
    }
  }, [EventMasterid, BookingDate, passType, storedPhone, phone]);

  useEffect(() => {
    if (
      !bookingData?.EventMasterid ||
      bookingData.passType !== "Single Day Pass"
    ) {
      return;
    }

    const fetchCoupons = async () => {
      setLoadingCoupons(true);

      try {
        const mappedSubDetails =
          bookingData.SubDeatils?.map((ticket) => ({
            BookingQty: ticket.quantity,
            TicketTypeid: ticket.TicketTypeid,
            EventPriceSchedularId: ticket.EventPriceSchedularId || 0,
            TicketAmount:
              ticket.ticketPrice * ticket.quantity ||
              ticket.amount * ticket.quantity ||
              0,
            GSTPercentage: ticket.gstPercent || 0,
            GstPrice: ticket.gstPrice || 0,
            WithoutGstPrice: ticket.withoutGst || 0,
            EventMaster_Seatins: ticket.EventMaster_Seatins || "",
          })) ?? [];

        const payload = {
          eventId: bookingData.EventMasterid,
          BookingDate: bookingData.BookingDate,
          mobileNo: storedPhone,
          totalTickets: bookingData.TotalTicketQty,
          SubDeatils: mappedSubDetails,
          Payment: "",
          transactionId: "",
          transactionOrderId: "",
          transactionDate: new Date().toISOString(),
          totalAmount: bookingData.total || 0,
          TotalBookingAmount: bookingData.total || 0,
          finalAmount: bookingData.total || 0,
          emailId: email || bookingData.EmailId || "",
          couponMasterId: bookingData.DiscountMasterid || 0,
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
        console.error("Failed to fetch coupons:", err?.message || err);
      } finally {
        setLoadingCoupons(false);
      }
    };

    fetchCoupons();
  }, [bookingData, storedPhone]);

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
        CouponcodeMasterid: bookingData.DiscountMasterid || 0,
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
      CouponcodeMasterid: selectedCoupon.DiscountMasterid || 0,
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

  useEffect(() => {
    if (!bookingData || !bookingData?.EventMasterid || !VisitorsTrackingId)
      return;

    const trackingPayload = {
      VisitorsTrackingId,
      EventMasterId: bookingData?.EventMasterid,
      DeviceUniqueId,
      DeviceType,
      IpAddress,
      Mobile_LoginId,
      OrganizerLoginId: bookingData?.OrganizerLoginId,
      IsNewCustomer: user?.IsNewCustomer,
      IsClickOnEvent: true,
      IsClickOnVenues: true,
      IsClickOnDateTime: true,
      IsClickOnTicketType: true,
      IsClickOnCheckout: true,
      IsFinalBooking: false,
      ChangeAPI: 3,

      Details:
        bookingData?.ticketDetails?.map((ticket) => ({
          EventMaster_TicketTypeId: ticket?.TicketTypeid,
          TicketType:
            bookingData?.passType === "Combo Pass"
              ? "combo"
              : bookingData?.passType === "Session Pass"
              ? "season"
              : "single",
          BookingTicketQty: ticket?.quantity,
          PerTicketAmt: ticket?.ticketPrice,
        })) || [],
    };

    trackVisitor(trackingPayload).unwrap();
  }, [
    bookingData,
    DeviceUniqueId,
    DeviceType,
    IpAddress,
    Mobile_LoginId,
    VisitorsTrackingId,
  ]);

  const handleProceedToPay = useCallback(async () => {
    if (clicked) return;
    setClicked(true);
    if (!isAuthenticated || !user?.MobileNo) {
      dispatch(openLoginModal());
      setClicked(false);
      return;
    }
    const storedPhone = user?.MobileNo || localStorage.getItem("MobileNo");
    const isCombo = bookingData.passType === "Combo Pass";

    const isPhoneValid = (value) => /^\d{10}$/.test(value);
    const isEmailValid = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const discountPayload = generateDiscountPayload();

    if (!isEmailValid) {
      enqueueSnackbar("Please enter a valid email.", { variant: "error" });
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

    if (!storedPhone && isPhoneValid(phone)) {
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
      } = bookingData;

      const ticketDetails = SubDeatils.map((ticket) => {
        const bookingDatesArr = BookingDate.split(",");
        const days = bookingDatesArr.length;
        return {
          EventMasterid,
          ticketTypeid: ticket.TicketTypeid,
          EventMaster_Seatins: ticket.EventMaster_Seatins,
          comboTypeid: ticket.EventMaster_ComoboTypeid,
          sessionTypeid: ticket.EventMaster_SessionTypeid,
          EventPriceSchedularId: ticket.EventPriceSchedularId || 0,
          quantity: ticket.quantity,
          TicketAmount: ticket.ticketPrice * ticket.quantity,
          BookingAmount: ticket.ticketPrice * ticket.quantity,
          PerTicketAmount: ticket.ticketPrice / days,
        };
      });
      let availabilityRes;
      if (passType === "Session Pass") {
        availabilityRes = await checkSeasonPass({
          eventId: EventMasterid,
          organizerId: OrganizerLoginId,
          totalTickets: TotalTicketQty,
          SubDeatils: ticketDetails,

          mobileNumber: storedPhone || phone,
          name: user?.FullName || "",
          email: email || bookingData.EmailId || "",
          total: total,
          paymentAmount: finalTotal,
          DeviceType: "shopify",
          discountPayload,
        }).unwrap();
      } else if (passType === "Combo Pass") {
        availabilityRes = await checkComboPass({
          eventId: EventMasterid,
          organizerId: OrganizerLoginId,
          date: BookingDate,
          totalTickets: TotalTicketQty,
          SubDeatils: ticketDetails,
          mobileNumber: storedPhone || phone,
          name: user?.FullName || "",
          email: email || bookingData.EmailId || "",
          total: total,
          paymentAmount: finalTotal,
          DeviceType: "shopify",
          discountPayload,
        }).unwrap();
      } else {
        availabilityRes = await checkAvailability({
          eventId: EventMasterid,
          organizerId: OrganizerLoginId,
          date: BookingDate,
          totalTickets: TotalTicketQty,
          SubDeatils: ticketDetails,
          mobileNumber: storedPhone || phone,
          name: user?.FullName || "",
          email: email || bookingData.EmailId || "",
          total: total,
          paymentAmount: finalTotal,
          DeviceType: "shopify",
          discountPayload,
        }).unwrap();
      }
      if (
        availabilityRes?.ResponseCode !== 0 ||
        !availabilityRes?.IsAvailable
      ) {
        enqueueSnackbar(
          availabilityRes?.ResponseMessage ||
            "Apologies,insufficient balance in  tickets type. Contact for administrator.",
          {
            variant: "error",
          }
        );
        return;
      }
      const {
        BookTicket_Tempid,
        Transcation_OrderId,
        PaymentGatWayType,
        BookTicket_Tempids,
      } = availabilityRes;
      const paymentData = {
        mobileNumber: storedPhone || phone,
        name: user?.FullName || "",
        eventName: bookingData?.eventName || "Event",
        paymentAmount: finalTotal,
        bookingData,
        email: email || bookingData.EmailId || "",
        discountPayload,
        VisitorsTrackingId,
        DeviceUniqueId,
        DeviceType,
        IpAddress,
        Mobile_LoginId,
        // PhonepeDetails,
        BookTicket_Tempid,
        Transcation_OrderId,
      };

      try {
        if (PaymentGatWayType === "Phonepes") {
          const res = await createPayment(paymentData).unwrap();
          if (res?.redirectUrl) {
            window.location.replace(res.redirectUrl);
          } else {
            enqueueSnackbar("Payment failed. Try again.", { variant: "error" });
          }
        } else if (PaymentGatWayType === "Razorpay") {
          try {
            // await handleRazorpayPayment({
            //   amount: finalTotal * 100,
            //   mobile: storedPhone || phone,
            //   name: user?.FullName || "",
            //   email: email || bookingData.EmailId || "",
            //   enqueueSnackbar,
            //   bookingData,
            //   discountPayload,
            //   VisitorsTrackingId,
            //   DeviceUniqueId,
            //   DeviceType,
            //   IpAddress,
            //   Mobile_LoginId,
            //   setIsVerifying,
            //   BookTicket_Tempid,
            //   BookTicket_Tempids,
            //   Transcation_OrderId,
            //   token: localStorage.getItem("token"),
            //   passType:
            //     bookingData?.passType === "Combo Pass"
            //       ? "combo"
            //       : bookingData?.passType === "Session Pass"
            //       ? "Season"
            //       : "single",
            // });
            if (finalTotal === 0) {
              // Direct success page redirect (skip Razorpay)
              try {
                const trackingPayload = {
                  BookTicket_Tempid:
                    BookTicket_Tempid.toString() ||
                    BookTicket_Tempids.toString(),
                  TransactionId: Transcation_OrderId,
                  TranscationDate: new Date().toISOString(),
                  BookTicket_Type:
                    bookingData?.passType === "Combo Pass"
                      ? "combo"
                      : bookingData?.passType === "Session Pass"
                      ? "Season"
                      : "single",
                };
                const Finaltrack = await trackBooking(trackingPayload).unwrap();

                if (Finaltrack?.StatusCode === "1") {
                  window.location.href = `/payment-success?status=success&BookTicket_Tempid=${
                    BookTicket_Tempid || BookTicket_Tempids
                  }&passType=${trackingPayload.BookTicket_Type}`;
                } else {
                  window.location.href = `/payment-success?status=failure&BookTicket_Tempid=${
                    BookTicket_Tempid || BookTicket_Tempids
                  }&passType=${trackingPayload.BookTicket_Type}`;
                }
              } catch (err) {
                console.error(" Tracking error:", err);
                enqueueSnackbar("Booking tracking failed", {
                  variant: "error",
                });
                window.location.href = `/payment-success?status=failure&BookTicket_Tempid=${
                  BookTicket_Tempid || BookTicket_Tempids
                }&passType=${trackingPayload.BookTicket_Type}`;
              }
            } else {
              await handleRazorpayPayment({
                amount: finalTotal,
                mobile: storedPhone || phone,
                name: user?.FullName || "",
                email: email || bookingData.EmailId || "",
                enqueueSnackbar,
                setIsVerifying,
                BookTicket_Tempid,
                BookTicket_Tempids,
                Transcation_OrderId,
                passType:
                  bookingData?.passType === "Combo Pass"
                    ? "combo"
                    : bookingData?.passType === "Session Pass"
                    ? "Season"
                    : "single",
              });
            }
          } catch (error) {
            enqueueSnackbar(error.message || "Payment failed", {
              variant: "error",
            });
          }
        } else {
          enqueueSnackbar("Invalid or unsupported payment gateway.", {
            variant: "error",
          });
        }
      } catch (err) {
        console.error(" Payment error:", err);
        enqueueSnackbar(err?.data?.message || "Unexpected error occurred.", {
          variant: "error",
        });
      }
    } catch (err) {
      console.error("ProceedToPay Error:", err);
      enqueueSnackbar(err?.data?.message || "Payment failed", {
        variant: "error",
      });
    } finally {
      setClicked(false);
    }
  }, [
    phone,
    user,
    bookingData,
    email,
    dispatch,
    finalTotal,
    clicked,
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

  const handleSelectCoupon = (coupon) => {
    setSelectedCoupon(coupon);
    setDrawerOpen(false);
  };
  const handleRemoveCoupon = () => {
    setSelectedCoupon(null);
    enqueueSnackbar("Coupon removed.", { variant: "info" });
  };

  // const handleApplyCouponCode = (code) => {
  //   setSelectedCoupon((prev) => ({
  //     id: Date.now(),
  //     name: code.toUpperCase(),
  //   }));
  // };
  const handleApplyCouponCode = (code) => {
    const couponCodeStr =
      typeof code === "string"
        ? code
        : code?.CouponCode || code?.DisCountCode || "";

    const trimmedCode = couponCodeStr.trim();

    const match = availableCoupons.find(
      (coupon) =>
        (coupon.DisCountCode || coupon.CouponCode || "").toLowerCase() ===
        trimmedCode.toLowerCase()
    );

    if (match) {
      setSelectedCoupon(match);
      enqueueSnackbar("Coupon applied successfully", { variant: "success" });
      setDrawerOpen(false);
    } else {
      enqueueSnackbar("Invalid coupon code", { variant: "error" });
    }
  };

  // const submitFormAnswers = async () => {
  //   const payload = bookingData.additionalFormData.map((userData, index) => {
  //     const answerList = [];

  //     Object.entries(userData).forEach(([key, value]) => {
  //       const questionId = parseInt(key);
  //       if (!isNaN(questionId)) {
  //         let answer = "";

  //         if (Array.isArray(value)) {
  //           answer = value.join(",");
  //         } else if (typeof value === "object" && value?.ImageName) {
  //           answer = value.ImageName;
  //         } else {
  //           answer = value;
  //         }

  //         answerList.push({
  //           EventMaster_Questionid: questionId,
  //           Answer: answer,
  //         });
  //       }
  //     });

  //     return {
  //       BookTicketid: index + 1,
  //       User: `user_${index + 1}`,
  //       AnswerDetailsList: answerList,
  //     };
  //   });

  //   try {
  //     const response = await submitEventAnswers(payload).unwrap();
  //   } catch (err) {
  //     console.error(" Failed to submit form answers", err);
  //   }
  // };

  useEffect(() => {
    const favicon = document.querySelector("link[rel='icon']");
    if (favicon) {
      favicon.href = "./src/images/Logo/favicon.png";
    }
  }, []);

  return (
    <>
      {isVerifying && (
        <Backdrop
          open
          sx={{
            color: "#fff",
            zIndex: (theme) => theme.zIndex.drawer + 1,
            backdropFilter: "blur(5px)",
            backgroundColor: "rgba(46, 44, 44, 0.5)",
          }}
        >
          <CircularProgress color="inherit" />
        </Backdrop>
      )}

      <Box sx={{ width: "100%", bgcolor: "#f9f9fb", py: { xs: 2, md: 2 } }}>
        <Container maxWidth="lg" sx={{ py: { xs: 0, md: 0 } }}>
          <Grid container spacing={3} justifyContent="center">
            {/* Left section */}
            <Grid size={{ xs: 12, sm: 6, md: 7 }}>
              <Paper
                variant="outlined"
                sx={{
                  p: { xs: 2, sm: 3 },
                  bgcolor: "#ffffff",
                  borderColor: "#e0e0e0",
                  boxShadow: "0px 4px 10px rgba(0,0,0,0.04)",
                  borderRadius: 3,
                }}
              >
                <Box mb={3}>
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    gutterBottom
                    sx={{ textAlign: { xs: "center", md: "left" } }}
                  >
                    {bookingData?.eventName}
                  </Typography>
                  {/* Responsive Portrait Container */}
                  <Box
                    sx={{
                      width: { xs: "280px", sm: "100%", md: "60%" },
                      // aspectRatio: "3 / 4",
                      maxWidth: "100%",
                      marginBottom: "20px",
                      borderRadius: 3,
                      overflow: "hidden",
                      m: { xs: "0 auto 16px auto", md: "0 0 16px 0" },
                    }}
                  >
                    <Box
                      component="img"
                      src={bookingData?.EventImage || images.nofound}
                      alt={bookingData?.eventName || "Event image"}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderBottom: "1px solid #eee",
                        display: "block",
                      }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = images.nofound;
                      }}
                    />
                  </Box>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    gutterBottom
                    sx={{ textAlign: { xs: "center", md: "left", mt: 2 } }}
                  >
                    {bookingData?.venue}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.primary"
                    gutterBottom
                    sx={{ textAlign: { xs: "center", sm: "", md: "left" } }}
                  >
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
                    borderColor="primary.light"
                    borderRadius={2}
                    bgcolor="rimary.light"
                  >
                    <Typography variant="h6" gutterBottom fontWeight="bold">
                      Contact Details
                    </Typography>

                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 12, md: 6 }}>
                        <TextField
                          label="Phone Number"
                          fullWidth
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          margin="dense"
                          type="tel"
                          inputProps={{ maxLength: 15 }}
                          error={phone.length > 0 && !/^\d{10}$/.test(phone)}
                          // helperText={
                          //   phone.length > 0 && !/^\d{10}$/.test(phone)
                          //     ? "Please enter a valid 10-digit phone number."
                          //     : " "
                          // }
                          disabled={Boolean(user?.MobileNo)}
                          variant="outlined"
                          size="small"
                        />
                      </Grid>

                      <Grid size={{ xs: 12, sm: 12, md: 6 }}>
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
            <Grid size={{ xs: 12, sm: 6, md: 5 }}>
              <Box sx={{ position: "sticky", top: 90 }}>
                <Paper
                  elevation={3}
                  sx={(theme) => ({
                    boxShadow: `inset 0 0 0 1px ${theme.palette.divider}`,
                    maxWidth: isMobile ? "100%" : 430,
                    mx: "auto",
                    py: 3,
                    px: 2.5,
                    borderRadius: 3,
                    bgcolor: theme.palette.background.paper,
                    position: "relative",
                    overflow: "hidden",
                    "&::before, &::after": {
                      content: '""',
                      position: "absolute",
                      top: "35%",
                      transform: "translateY(-50%)",
                      width: 30,
                      height: 30,
                      bgcolor: "#f9f9fb",
                      borderRadius: "24px",
                      boxShadow: `inset 0px 2px 0px ${theme.palette.divider}`,
                      zIndex: 1,
                    },
                    "&::before": {
                      left: -15,
                      boxShadow: "rgb(172, 169, 169) -1px 0px 5px inset",
                    },
                    "&::after": {
                      right: -15,
                      boxShadow: "rgb(172, 169, 169) 1px 0px 5px inset",
                    },
                  })}
                >
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom
                    sx={{
                      borderBottom: "1px solid #ddd",
                      pb: 1,
                      mb: 2,
                      fontWeight: 600,
                    }}
                  >
                    ORDER SUMMARY
                  </Typography>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={2}
                  >
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      color={theme.palette.primary.main}
                    >
                      &nbsp;{totalTickets}
                    </Typography>
                    <Typography variant="caption" color="text.primary">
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
                    label="E Ticket"
                    size="small"
                    sx={{
                      bgcolor: "primary.light",
                      color: "custom.venueActiveText",
                      mt: 1,
                      mb: 2,
                      fontWeight: 600,
                      borderRadius: 1.5,
                      px: 1.5,
                    }}
                  />
                  {loadingCoupons ? (
                    <>
                      {[1].map((_, i) => (
                        <Box
                          key={i}
                          sx={{
                            border: "1px dashed",
                            borderColor: "grey.300",
                            borderRadius: 3,
                            p: 2,
                            mb: 2,
                            textAlign: "center",
                          }}
                        >
                          <Skeleton variant="text" width="60%" height={20} />
                        </Box>
                      ))}
                    </>
                  ) : (
                    <>
                      {/* Coupon section only for single ticket */}
                      {bookingData?.passType === "Single Day Pass" && (
                        <>
                          <Box
                            sx={{
                              border: "1px dashed",
                              borderColor: selectedCoupon
                                ? "primary.main"
                                : "grey.300",
                              borderRadius: 3,
                              px: 2,
                              py: 2,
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
                                  : "grey.100",
                              },
                            }}
                            onClick={() =>
                              !selectedCoupon && setDrawerOpen(true)
                            }
                          >
                            {selectedCoupon ? (
                              <Box>
                                <Box
                                  sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "left",
                                    textAlign: "center",
                                    gap: 0.5,
                                  }}
                                >
                                  <LocalOfferIcon
                                    sx={{
                                      color: "primary.main",
                                      fontSize: "15px",
                                    }}
                                  />
                                  <Typography
                                    fontWeight={700}
                                    color="primary.main"
                                    sx={{ fontSize: 15 }}
                                  >
                                    {selectedCoupon.DisCountCode}
                                  </Typography>
                                </Box>

                                <Typography
                                  variant="body2"
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0.5,
                                    fontWeight: 500,
                                    color: "text.primary",
                                  }}
                                >
                                  {selectedCoupon.DiscountValueType ===
                                  "Percentage" ? (
                                    `${selectedCoupon.DiscountValue_PerCentage}% Off`
                                  ) : (
                                    <>
                                      <CurrencyRupeeIcon fontSize="inherit" />
                                      {selectedCoupon.DiscountValue_Amount} Off
                                    </>
                                  )}
                                </Typography>

                                <Typography
                                  variant="caption"
                                  color="success.main"
                                >
                                  Coupon applied successfully!
                                </Typography>
                              </Box>
                            ) : (
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                }}
                              >
                                <LocalOfferIcon
                                  sx={{ color: "primary.main" }}
                                />
                                <Typography fontWeight={600}>
                                  Apply Coupon
                                </Typography>
                              </Box>
                            )}

                            {selectedCoupon && (
                              <Typography
                                variant="body2"
                                fontWeight={600}
                                color="error.main"
                                sx={{
                                  cursor: "pointer",
                                  transition: "0.2s",
                                  "&:hover": {
                                    textDecoration: "underline",
                                  },
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRemoveCoupon();
                                }}
                              >
                                Remove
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
                            eventMasterId={EventMasterid}
                            totalPrice={total}
                            TotalTicketQty={TotalTicketQty}
                            mobileNo={phone}
                            enqueueSnackbar={enqueueSnackbar}
                          />
                        </>
                      )}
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
                          <Box
                            key={index}
                            mb={index !== arr.length - 1 ? 1.5 : 0}
                          >
                            <Box
                              display="flex"
                              justifyContent="space-between"
                              gap={2}
                            >
                              <Typography
                                variant="body2"
                                fontWeight="600"
                                sx={{ fontSize: 12 }}
                              >
                                {ticket.ticketName.toUpperCase()} (
                                <CurrencyRupeeIcon
                                  sx={{ fontSize: 12, verticalAlign: "middle" }}
                                />
                                {ticket.ticketPrice.toLocaleString("en-IN")}
                                &nbsp;×&nbsp;
                                {ticket.quantity} )
                              </Typography>
                              <Typography>
                                <Rupee
                                  amount={ticket.total.toLocaleString("en-IN")}
                                />
                              </Typography>
                            </Box>

                            {index !== arr.length - 1 && (
                              <Divider sx={{ my: 1 }} />
                            )}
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
                    <Box
                      py={0.5}
                      borderRadius={2}
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      // sx={{ border: "1px solid #d0a4ff" }}
                    >
                      <Typography variant="body2" fontWeight={600}>
                        Total
                      </Typography>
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
                    bgcolor="#f6e6ff"
                    p={2}
                    mt={2}
                    borderRadius={2}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{
                      border: "1px solid #d0a4ff",
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      color="custom.venueActiveText"
                    >
                      Amount Payable
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      fontWeight="900"
                      color="primary.main"
                    >
                      <Rupee fontSize={15} amount={finalTotal.toFixed(2)} />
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
                  {/* <Button
                    variant="contained"
                    fullWidth
                    onClick={onProceedClick}
                    disabled={clicked}
                    sx={{
                      mt: 2,
                      height: 48,
                      fontWeight: 600,
                      bgcolor: "primary.main",
                      "&:hover": {
                        bgcolor: "primary.dark",
                      },
                      boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.08)",
                    }}
                  >
                    {clicked ? (
                      <CircularProgress size={24} />
                    ) : (
                      "Proceed to Pay"
                    )}
                  </Button> */}
                  {isMobile ? (
                    ""
                  ) : (
                    <ProceedButton
                      onProceedClick={onProceedClick}
                      clicked={clicked}
                    />
                  )}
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
      </Box>
      {isMobile ? (
        <ProceedButton onProceedClick={onProceedClick} clicked={clicked} />
      ) : (
        ""
      )}
    </>
  );
};

export default BookingSummary;
