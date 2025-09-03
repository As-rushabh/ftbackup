import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  Dialog,
  DialogContent,
  DialogActions,
  DialogTitle,
  Divider,
  Card,
  Grid,
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import CloseIcon from "@mui/icons-material/Close";
import StepIcon from "@mui/material/StepIcon";
import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";
import Skeleton from "@mui/material/Skeleton";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect, useMemo, useRef } from "react";
import { MdCurrencyRupee } from "react-icons/md";
import { skipToken } from "@reduxjs/toolkit/query";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";
import {
  useGetComboQtyDetailsQuery,
  useGetComboTypeDetailsQuery,
  useGetEventsDateTimeQuery,
  useGetListofVenuesQuery,
  useGetSessionTypeDetailsQuery,
  useGetTicketTypeQuery,
} from "../../Redux/Apislice/CityWiseSearch";
import { images } from "../image";
import VenueStep from "./VenueStep";
import DateTimeStep from "./DateTimeStep";
import TicketSelector from "./TicketSelector";
import { useGetEventMasterQuery } from "../../Redux/Apislice/QuestionForm";
import EventDynamicForm from "./EventDynamicForm";
import renderSkeletonForm from "./RenderSkeletonForm";
import { useTrackVisitorMutation } from "../../Redux/Apislice/visitorsTracking";
import { useSelector } from "react-redux";
import { theme } from "../../utils/Fonts";
import CustomStepIcon from "./CustomStepIcon";
import _ from "lodash";
import {
  setBookingData,
  setBookingFlowData,
} from "../../Redux/Slice/bookingSlice";
const steps = ["Venue", "Date & Time", "Tickets"];

export default function BookingFlow() {
  const dispatch = useDispatch();
  const [activeStep, setActiveStep] = useState(0);
  const [selectedVenue, setSelectedVenue] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedDates, setSelectedDates] = useState([]);
  const [selectedEventDate, setSelectedEventDate] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState({
    date: null,
    time: null,
  });

  const [selectedTickets, setSelectedTickets] = useState({});
  const [selectedCombo, setSelectedCombo] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);

  const [singleDayTicketData, setSingleDayTicketData] = useState([]);
  const [comboPassTicketData, setComboPassTicketData] = useState([]);
  const [seasonPassTicketData, setSeasonPassTicketData] = useState([]);

  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const validateRef = useRef(null);
  const [formData, setFormData] = useState([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { eventMasterId } = useParams();
  const { eventData: reduxEventData, selectedPass: reduxSelectedPass } =
    useSelector((state) => state.booking);

  const selectedPass = location?.state?.selectedPass;
  const eventData = location?.state?.eventData;
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  useEffect(() => {
    if (eventData && selectedPass) {
      dispatch(setBookingFlowData({ eventData, selectedPass }));
    } else if (!reduxEventData || !reduxSelectedPass) {
      navigate(`/event/${eventMasterId}`);
    } else {
      navigate("/");
    }
  }, [
    eventData,
    selectedPass,
    reduxEventData,
    reduxSelectedPass,
    dispatch,
    navigate,
    eventMasterId,
  ]);

  // Priority: location → redux
  const finalEventData = eventData || reduxEventData;
  const finalSelectedPass = selectedPass || reduxSelectedPass;

  if (!finalEventData || !finalSelectedPass) {
    return null;
  }

  // const eventMasterId = eventData?.EventMasterid;

  const isSinglePass = selectedPass === "Single Day Pass";
  const isComboPass = selectedPass === "Combo Pass";
  const isSeasonPass = selectedPass === "Session Pass";

  //  Get Venues - common to all passes
  const { data: venueData = [], isLoading: isVenuesLoading } =
    useGetListofVenuesQuery({
      eventMasterId: eventData?.EventMasterid,
      OrganizerLoginid: eventData?.OrganizerLoginid,
    });

  //  Get Date & Time - only needed for Single Day & Combo
  const { data: dateTimeData = [], isLoading: isDateTimeLoading } =
    useGetEventsDateTimeQuery(
      selectedVenue && (isSinglePass || isComboPass)
        ? { eventMasterId: selectedVenue || eventData?.EventMasterid }
        : skipToken
    );

  //  Ticket Types - only for Single Day Pass

  const { data: ticketTypeData = [], isLoading: isTicketTypeLoading } =
    useGetTicketTypeQuery(
      isSinglePass && eventData?.EventMasterid
        ? {
            eventMasterId: selectedVenue || eventData?.EventMasterid,
            eventDate: selectedEventDate || null,
          }
        : skipToken
    );

  const [trackVisitor] = useTrackVisitorMutation();
  const {
    DeviceUniqueId,
    DeviceType,
    IpAddress,
    Mobile_LoginId,
    VisitorsTrackingId,
  } = useSelector((state) => state.tracking);
  // ✅ Combo Qty - only for Combo Pass
  // const {
  //   data: ComboQtyData = [],
  //   isLoading: isComboQtyLoading,
  //   error,
  // } = useGetComboQtyDetailsQuery(
  //   isComboPass && eventData?.EventMasterid ? selectedVenue : skipToken
  // );
  const {
    data: ComboQtyData = [],
    isLoading: isComboQtyLoading,
    error,
  } = useGetComboQtyDetailsQuery(
    isComboPass && eventData?.EventMasterid
      ? selectedVenue || eventData?.EventMasterid
      : skipToken
  );
  // ✅ Combo Type Details - only if Combo Pass and selection made
  const { data: comboTypeDetails, isLoading: isComboTypeLoading } =
    useGetComboTypeDetailsQuery(
      isComboPass && selectedVenue && selectedCombo?.TicketQty
        ? {
            eventMasterId: selectedVenue,
            TicketQty: selectedCombo?.TicketQty,
          }
        : skipToken
    );

  // ✅ Session Type - only for Season Pass
  const { data: sessionTypeDetails, isLoading: isSessionTypeLoading } =
    useGetSessionTypeDetailsQuery(
      isSeasonPass && selectedVenue ? selectedVenue : skipToken
    );

  const { data: questions, isLoading: isQuestionListLoading } =
    useGetEventMasterQuery(
      (selectedVenue || eventData?.EventMasterid) ?? skipToken
    );

  // useEffect(() => {
  //   if (!selectedPass) return;
  //   if (selectedPass === "Single Day Pass" && ticketTypeData) {
  //     setSingleDayTicketData(ticketTypeData);
  //   } else if (selectedPass === "Combo Pass" && comboTypeDetails) {
  //     setComboPassTicketData(comboTypeDetails);
  //   } else if (selectedPass === "Session Pass" && sessionTypeDetails) {
  //     setSeasonPassTicketData(sessionTypeDetails);
  //   }
  // }, [selectedPass, ticketTypeData, comboTypeDetails, sessionTypeDetails]);
  useEffect(() => {
    if (!selectedPass) return;

    if (
      selectedPass === "Single Day Pass" &&
      ticketTypeData &&
      !_.isEqual(ticketTypeData, singleDayTicketData)
    ) {
      setSingleDayTicketData(ticketTypeData);
    } else if (
      selectedPass === "Combo Pass" &&
      comboTypeDetails &&
      !_.isEqual(comboTypeDetails, comboPassTicketData)
    ) {
      setComboPassTicketData(comboTypeDetails);
    } else if (
      selectedPass === "Session Pass" &&
      sessionTypeDetails &&
      !_.isEqual(sessionTypeDetails, seasonPassTicketData)
    ) {
      setSeasonPassTicketData(sessionTypeDetails);
    }
  }, [selectedPass, ticketTypeData, comboTypeDetails, sessionTypeDetails]);
  const rawTicketData =
    selectedPass === "Single Day Pass"
      ? singleDayTicketData
      : selectedPass === "Combo Pass"
      ? comboPassTicketData
      : seasonPassTicketData;

  const ticketData = Array.isArray(rawTicketData)
    ? rawTicketData.map((ticket) => ({
        name:
          ticket.TicketName &&
          ticket.TicketType &&
          ticket.TicketName !== ticket.TicketType
            ? ticket.TicketName
            : ticket.TicketType || ticket.ComboName || ticket.TypeName,

        price: ticket.Price,
        oldPrice: ticket.OldPrice,
        showOldPrice: ticket.OldPrice > ticket.Price,
        EventPriceSchedularId: ticket.EventPriceSchedularId,
        available: ticket.AvailableQty,
        fastFilling: ticket.AvailableQty > 0 && ticket.AvailableQty <= 10,
        isSoldOut: ticket.AvailableQty === 0,
        SubDetails: ticket.SubDetails || [],
        TicketTypeid:
          ticket.TicketTypeid ||
          ticket.EventMaster_TicketTypeid ||
          ticket.EventMaster_ComoboTypeid,
        Ticket_ID: ticket.EventMaster_TicketTypeid || ticket.TicketTypeid,
        comboTypeid: ticket.EventMaster_ComoboTypeid,
        SessionTypeid: ticket.EventMaster_SessionTypeid,
      }))
    : [];

  // const comboTicketData = comboPassTicketData.map((combo) => ({
  //   name: combo.ComboName || combo.TicketType,
  //   price: combo.Price,
  //   available: combo.AvailableQty,
  //   isSoldOut: combo.AvailableQty === 0,
  //   TicketTypeid: combo.EventMaster_TicketTypeid,
  //   comboTypeid: combo.EventMaster_ComoboTypeid,
  //   quantity: combo.TicketQty,
  // }));
  // const sessionTicketData = rawTicketData.map((ticket) => ({
  //   name: ticket.TypeName,
  //   price: ticket.Price,
  //   available: ticket.AvailableQty,
  //   fastFilling: ticket.AvailableQty > 0 && ticket.AvailableQty <= 10,
  //   isSoldOut: ticket.AvailableQty === 0,
  //   TicketTypeid: ticket.EventMaster_TicketTypeid,
  //   comboTypeid: 0,
  //   quantity: 1,
  // }));

  // const allTickets = [...sessionTicketData, ...comboTicketData, ...ticketData];

  const totalTickets = useMemo(
    () => Object.values(selectedTickets).reduce((sum, qty) => sum + qty, 0),
    [selectedTickets]
  );

  const totalAmount = useMemo(
    () =>
      Object.entries(selectedTickets).reduce((sum, [ticketKey, qty]) => {
        const ticket = ticketData.find((t) => `${t.Ticket_ID}` === ticketKey);
        return ticket ? sum + ticket.price * qty : sum;
      }, 0),
    [selectedTickets, ticketData]
  );

  // useEffect(() => {
  //   if (
  //     venueData.length > 0 &&
  //     venueData[0].SubDetails?.length > 0 &&
  //     !selectedVenue
  //   ) {
  //     setSelectedVenue(venueData[0].SubDetails[0].EventMasterid);
  //   }
  // }, [venueData, selectedVenue]);
  // useEffect(() => {
  //   if (!isVenuesLoading && venueData?.length > 0 && !selectedVenue) {
  //     const cityWithVenues = venueData.find(
  //       (city) => city.SubDetails?.length > 0
  //     );
  //     if (cityWithVenues) {
  //       const firstVenue = cityWithVenues.SubDetails[0];
  //       setSelectedVenue(firstVenue.EventMasterid);
  //       setSelectedDate("");
  //       setSelectedTime("");
  //     }
  //   }
  // }, [isVenuesLoading, venueData]);
  useEffect(() => {
    if (!isVenuesLoading && venueData?.length > 0 && !selectedVenue) {
      const cityWithVenues = venueData.find(
        (city) => city.SubDetails?.length > 0
      );
      const firstVenue = cityWithVenues?.SubDetails?.[0];
      if (firstVenue && firstVenue.EventMasterid !== selectedVenue) {
        setSelectedVenue(firstVenue.EventMasterid);
        setSelectedDate("");
        setSelectedTime("");
      }
    }
  }, [isVenuesLoading, venueData, selectedVenue]);

  useEffect(() => {
    if (
      selectedPass === "Combo Pass" &&
      selectedCombo?.TicketQty &&
      selectedVenue &&
      dateTimeData.length > 0 &&
      selectedDates.length === 0 &&
      !selectedTime
    ) {
      const filteredDates = dateTimeData.filter(
        (d) => d.EventMasterid === selectedVenue
      );

      const uniqueDates = [
        ...new Map(
          filteredDates.map((item) => [item.EventDate, item])
        ).values(),
      ];

      if (uniqueDates.length >= selectedCombo.TicketQty) {
        const initialDates = uniqueDates
          .slice(0, selectedCombo.TicketQty)
          .map((d) => d.EventDate);
        const firstTime = uniqueDates[0]?.EventTime?.[0]?.DisplayTime || "";

        setSelectedDates(initialDates);
        setSelectedTime(firstTime);
      }
    }
  }, [
    selectedPass,
    selectedCombo,
    selectedVenue,
    dateTimeData,
    selectedDates,
    selectedTime,
  ]);

  const handleNext = () => {
    if (isSeasonPass) {
      setActiveStep(2);
    } else {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    if (activeStep === 2 && isSeasonPass) {
      setActiveStep((prevStep) => prevStep - 2);
    } else {
      setActiveStep((prevStep) => prevStep - 1);
    }
  };

  const isStepValid = () => {
    switch (activeStep) {
      case 0: // Step 1: Venue or Pass Selection
        return !!selectedPass && !!selectedVenue;

      case 1: // Step 2: Date & Time Selection
        if (selectedPass === "Single Day Pass") {
          return selectedDates.length === 1 && !!selectedTime;
        } else if (selectedPass === "Combo Pass") {
          return (
            selectedDates.length === selectedCombo?.TicketQty && !!selectedTime
          );
        } else if (selectedPass === "Session Pass") {
          return selectedDates.length > 0;
        }
        return false;
      case 2: // Step 3: Ticket Selection
        return totalTickets > 0;
      default:
        return false;
    }
  };
  const handleProceedToSummary = (formData = null) => {
    const totalAmount = Object.entries(selectedTickets).reduce(
      (sum, [ticketKey, qty]) => {
        const ticket = ticketData.find((t) => `${t.Ticket_ID}` === ticketKey);
        return ticket ? sum + ticket.price * qty : sum;
      },
      0
    );

    const convertTo24HourFormat = (time12h) => {
      const [time, modifier] = time12h.split(" ");
      let [hours, minutes] = time.split(":").map(Number);
      if (modifier === "PM" && hours !== 12) hours += 12;
      if (modifier === "AM" && hours === 12) hours = 0;
      return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
        2,
        "0"
      )}:00`;
    };

    const formatToISO = (dateStr, timeStr) => {
      try {
        const parsedDate = new Date(dateStr);
        const yyyy = parsedDate.getFullYear();
        const mm = String(parsedDate.getMonth() + 1).padStart(2, "0");
        const dd = String(parsedDate.getDate()).padStart(2, "0");
        const isoDate = `${yyyy}-${mm}-${dd}`;
        const time24 = convertTo24HourFormat(timeStr);
        return `${isoDate}T${time24}`;
      } catch (error) {
        console.error("Invalid date/time:", error);
        return new Date().toISOString().split(".")[0];
      }
    };

    const bookingData = {
      EventMasterid: selectedVenue,
      passType: selectedPass,
      OrganizerLoginId: eventData?.OrganizerLoginid || 0,
      TotalTicketQty: totalTickets,
      // BookingDate: formatToISO(selectedDate || selectedDates[0], selectedTime),
      BookingDate:
        selectedPass === "Combo Pass"
          ? selectedDates
              .map((date) => formatToISO(date, selectedTime))
              .join(",")
          : formatToISO(selectedDate || selectedDates[0], selectedTime),

      SubDeatils: Object.entries(selectedTickets)
        .map(([ticketKey, qty]) => {
          const ticket = ticketData.find((t) => `${t.Ticket_ID}` === ticketKey);
          if (!ticket || qty <= 0) return null;

          return {
            EventMasterid: selectedVenue,
            OrganizerLoginId: eventData?.OrganizerLoginid || 0,
            quantity: qty,
            TicketTypeid: ticket.TicketTypeid,
            EventPriceSchedularId: ticket.EventPriceSchedularId,
            EventMaster_Seatins: "",
            ticketPrice: ticket.price,
            total: ticket.price * qty,
            EventMaster_ComoboTypeid: ticket.comboTypeid,
            EventMaster_SessionTypeid: ticket.SessionTypeid,
            TicketType: ticket.ticketName || ticket.name,
          };
        })
        .filter(Boolean),

      ticketPrice: totalAmount,
      // bookingFee: 41.22,
      // total: totalAmount + 41.22,
      total: totalAmount,
      ticketType: Object.keys(selectedTickets).join(", "),
      ticketQty: totalTickets,
      eventName: selectedVenueData.EventName,
      venue:
        venueData
          ?.flatMap?.((city) => city.SubDetails)
          ?.find((v) => v.EventMasterid === selectedVenue)?.EventAddress ||
        "N/A",

      // date: selectedDates.length > 1 ? selectedDates.join(", ") : selectedDate,
      // time: selectedTime,
      //  aa line replace karo
      date:
        selectedTimeSlot.date ??
        (selectedDates.length > 1 ? selectedDates.join(", ") : selectedDate),

      time: selectedTimeSlot.time ?? selectedTime,

      eventStartDate: eventData?.EventStartDate,
      ticketDetails: Object.entries(selectedTickets)
        .map(([ticketKey, qty]) => {
          const ticket = ticketData.find((t) => `${t.Ticket_ID}` === ticketKey);
          if (!ticket || qty <= 0) return null;

          return {
            TicketTypeid: ticket.TicketTypeid,
            ticketName: ticket.name,
            ticketPrice: ticket.price,
            quantity: qty,
            total: ticket.price * qty,
          };
        })
        .filter(Boolean),

      EventImage: eventData?.EventImage || "No image",
      additionalFormData: formData,
      PaymentGatWayType: eventData?.PaymentGatWayType,
      PhonepeDetails: eventData?.PhonepeDetails,
      RozarPayDetails: eventData?.RozarPayDetails,
    };
    const eventMasterId = selectedVenue;
    // dispatch(setBookingData(bookingData));

    if (eventMasterId) {
      dispatch(setBookingData(bookingData));
      navigate(`/event/bookingsummary/${eventMasterId}`, {
        state: { eventMasterId, bookingData },
      });

      // Reset states after navigation
      setTimeout(() => {
        setSelectedVenue("");
        setSelectedDate("");
        setSelectedTime("");
        setSelectedTickets({});
        setSelectedDates([]);
        setActiveStep(0);
      }, 1000);
    } else {
      console.error("EventMasterId is missing.");
    }
  };

  const handleInitialProceed = () => {
    if (eventData?.EventMasterQuestionShow?.toString() === "true") {
      setShowQuestionForm(true);
    } else {
      handleProceedToSummary();
    }
  };

  const handleCloseClick = () => {
    setOpen(true);
  };
  const handleCancelConfirm = () => {
    setOpen(false);
    navigate(-1);
  };

  const handleCancelDismiss = () => {
    setOpen(false);
  };

  // const toggleDateSelection = (date) => {
  //   const isSelected = selectedDates.includes(date);

  //   if (selectedPass === "Single Day Pass") {
  //     setSelectedDates([date]);
  //     setSelectedDate(date);
  //     return;
  //   }

  //   // Combo Pass logic
  //   const limit = selectedCombo?.TicketQty || 1;

  //   if (isSelected) {
  //     setSelectedDates((prev) => prev.filter((d) => d !== date));
  //   } else if (selectedDates.length < limit) {
  //     setSelectedDates((prev) => [...prev, date]);
  //   }
  // };
  // const toggleDateSelection = (date) => {
  //   const isSelected = selectedDates.includes(date);

  //   // Handle Single Day Pass
  //   if (selectedPass === "Single Day Pass") {
  //     setSelectedDates([date]);
  //     setSelectedDate(date);
  //     return;
  //   }

  //   // Handle Combo Pass
  //   if (selectedPass === "Combo Pass" && selectedCombo) {
  //     const limit = selectedCombo?.TicketQty || 1;

  //     if (isSelected) {
  //       setSelectedDates((prev) => prev.filter((d) => d !== date));
  //     } else if (selectedDates.length < limit) {
  //       setSelectedDates((prev) => [...prev, date]);
  //     }
  //     return;
  //   }

  //   // Handle Season Pass
  //   if (!selectedPass || selectedPass === "Season Pass") {
  //     if (eventData?.EventStartDate) {
  //       setSelectedDates([eventData.EventStartDate]);
  //       setSelectedDate(eventData.EventStartDate);
  //     }
  //   }
  // };
  useEffect(() => {
    if (selectedPass === "Combo Pass" && selectedCombo?.TicketQty) {
      const limit = selectedCombo.TicketQty;
      if (selectedDates.length > limit) {
        setSelectedDates((prev) => prev.slice(prev.length - limit));
      }
    }
  }, [selectedCombo?.TicketQty]);

  const toggleDateSelection = (date) => {
    const isSelected = selectedDates.includes(date);

    const limit = selectedCombo?.TicketQty || 1;

    //  Single Day Pass
    if (selectedPass === "Single Day Pass") {
      setSelectedDates([date]);
      setSelectedDate(date);
      return;
    }

    //  Combo Pass logic
    if (selectedPass === "Combo Pass" && selectedCombo) {
      if (isSelected) {
        setSelectedDates((prev) => prev.filter((d) => d !== date));
      } else {
        setSelectedDates((prev) => {
          const updated = [...prev, date];

          if (updated.length > limit) {
            return updated.slice(updated.length - limit);
          }
          return updated;
        });
      }
      return;
    }

    //  Season Pass fallback
    if (!selectedPass || selectedPass === "Season Pass") {
      if (eventData?.EventStartDate) {
        setSelectedDates([eventData.EventStartDate]);
        setSelectedDate(eventData.EventStartDate);
      }
    }
  };

  useEffect(() => {
    setFormData(
      Array(totalTickets)
        .fill({})
        .map(() => ({}))
    );
  }, [totalTickets]);
  const handleDialogSubmit = () => {
    if (validateRef.current && validateRef.current()) {
      setShowQuestionForm(false);
      handleProceedToSummary(formData);
    } else {
      // validation failed, do not close dialog
    }
  };

  // useEffect(() => {
  //   if (
  //     !(selectedVenue || eventData?.EventMasterid) ||
  //     !eventData?.OrganizerLoginid
  //   )
  //     return;

  //   const commonPayload = {
  //     EventMasterId: selectedVenue || eventData?.EventMasterid || 0,
  //     DeviceUniqueId,
  //     DeviceType,
  //     IpAddress,
  //     Mobile_LoginId,
  //     OrganizerLoginId: eventData?.OrganizerLoginid || 0,
  //     IsFinalBooking: false,
  //     IsClickOnEvent: false,
  //     IsClickOnVenues: false,
  //     IsClickOnDateTime: false,
  //     IsClickOnTicketType: false,
  //     UpdateTrackingIds: "",
  //   };

  //   let stepSpecificPayload = { ...commonPayload };

  //   if (activeStep === 0) {
  //     stepSpecificPayload.IsClickOnVenues = true;
  //   } else if (activeStep === 1) {
  //     stepSpecificPayload.IsClickOnDateTime = true;
  //     stepSpecificPayload.UpdateTrackingIds =
  //       eventData.EventMasterId == selectedVenue
  //         ? ""
  //         : `${eventData?.EventMasterid},${selectedVenue}`;
  //   } else if (activeStep === 2) {
  //     stepSpecificPayload.IsClickOnTicketType = true;
  //     stepSpecificPayload.IsClickOnDateTime = true;
  //     stepSpecificPayload.UpdateTrackingIds =
  //       eventData.EventMasterId == selectedVenue
  //         ? ""
  //         : `${eventData?.EventMasterid},${selectedVenue}`;
  //   }

  //   trackVisitor(stepSpecificPayload);
  // }, [
  //   activeStep,
  //   selectedVenue,
  //   eventData,
  //   DeviceUniqueId,
  //   DeviceType,
  //   IpAddress,
  //   Mobile_LoginId,
  // ]);

  useEffect(() => {
    if (
      ![0, 1, 2].includes(activeStep) ||
      !(selectedVenue || eventData?.EventMasterid) ||
      !eventData?.OrganizerLoginid ||
      !VisitorsTrackingId
    ) {
      return;
    }

    const commonPayload = {
      VisitorsTrackingId,
      EventMasterId: selectedVenue || eventData?.EventMasterid,
      DeviceUniqueId,
      DeviceType,
      IpAddress,
      Mobile_LoginId,
      IsNewCustomer: user?.IsNewCustomer,
      OrganizerLoginId: eventData?.OrganizerLoginid,
      IsClickOnEvent: true,
      IsClickOnVenues: false,
      IsClickOnDateTime: false,
      IsClickOnTicketType: false,
      IsClickOnCheckout: false,
      IsFinalBooking: false,
      ChangeAPI: 3,
      Details: [],
    };

    // Step-based tracking flags
    const stepSpecificPayload = { ...commonPayload };

    if (activeStep === 0) {
      stepSpecificPayload.IsClickOnVenues = true;
    } else if (activeStep === 1) {
      stepSpecificPayload.IsClickOnVenues = true;
      stepSpecificPayload.IsClickOnDateTime = true;
      stepSpecificPayload.UpdateTrackingIds =
        eventData.EventMasterId === selectedVenue
          ? ""
          : `${eventData?.EventMasterid},${selectedVenue}`;
    } else if (activeStep === 2) {
      stepSpecificPayload.IsClickOnVenues = true;
      stepSpecificPayload.IsClickOnDateTime = true;
      stepSpecificPayload.IsClickOnTicketType = true;
      stepSpecificPayload.UpdateTrackingIds =
        eventData.EventMasterId === selectedVenue
          ? ""
          : `${eventData?.EventMasterid},${selectedVenue}`;
    }

    trackVisitor(stepSpecificPayload).unwrap();
  }, [
    activeStep,
    selectedVenue,
    eventData,
    DeviceUniqueId,
    DeviceType,
    IpAddress,
    Mobile_LoginId,
    VisitorsTrackingId,
  ]);

  // const selectedVenueData = venueData
  //   ?.flatMap((city) => city.SubDetails || [])
  //   ?.find((event) => event.EventMasterid === selectedVenue);

  const selectedVenueData = useMemo(() => {
    return venueData
      ?.flatMap((city) => city.SubDetails)
      ?.find((v) => v.EventMasterid === selectedVenue);
  }, [venueData, selectedVenue]);

  const stepVariants = {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
    transition: { duration: 0.35, ease: "easeInOut" },
  };
  return (
    <>
      <Box sx={{ pb: { xs: 1.5, sm: 3 }, mb: { xs: 20, sm: 10, md: 0 } }}>
        {/* Wrapper */}
        <Box
          mb={2}
          sx={{
            backdropFilter: "blur(10px)",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            boxShadow: "0px 8px 40px rgba(0, 0, 0, 0.08)",
            transition: "all 0.3s ease-in-out",
            borderColor: "#0000001f",
            px: { xs: 1, sm: 2 },
            py: { xs: 1, sm: 1.5 },
          }}
        >
          {/* Mobile Layout */}
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              flexDirection: "column",
              gap: 1,
            }}
          >
            {/* Logo in center */}
            <Box display="flex" justifyContent="center">
              <Box
                component="img"
                src={images.logo}
                alt="Logo"
                sx={{
                  my: 1,
                  maxHeight: "40px",
                  maxWidth: "150px",
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                  cursor: "pointer",
                  display: "block",
                }}
                onClick={() => navigate("/")}
              />
            </Box>

            {/* Back + Event Name + Close */}
            <Box
              display="flex"
              alignItems="center"
              justifyContent="space-between"
            >
              {/* Back */}
              <IconButton onClick={() => navigate(-1)} size="small">
                <ArrowBackIosNewIcon fontSize="small" />
              </IconButton>

              {/* Title */}
              {selectedVenueData && (
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  noWrap
                  sx={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    flexGrow: 1,
                    textAlign: "center",
                    mx: 1,
                  }}
                >
                  {selectedVenueData.EventName}
                </Typography>
              )}

              {/* Close */}
              <IconButton onClick={handleCloseClick} size="small">
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>

          {/* Tablet/Desktop Layout */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Logo left */}
            <Box
              display="flex"
              alignItems="center"
              sx={{ cursor: "pointer" }}
              onClick={() => navigate("/")}
            >
              <Box
                component="img"
                src={images.logo}
                alt="Logo"
                sx={{ height: "30px", width: "150px", objectFit: "contain" }}
              />
            </Box>

            {/* Back + Title center */}
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              flexGrow={1}
              sx={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
              }}
            >
              <IconButton
                onClick={() => navigate(-1)}
                size="small"
                sx={{ mr: 1 }}
              >
                <ArrowBackIosNewIcon fontSize="small" />
              </IconButton>
              {selectedVenueData && (
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  noWrap
                  sx={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {selectedVenueData.EventName}
                </Typography>
              )}
            </Box>

            {/* Close right */}
            <IconButton onClick={handleCloseClick} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Cancel Confirmation Dialog */}
          <Dialog
            open={open}
            onClose={handleCancelDismiss}
            maxWidth="xs"
            fullWidth
            PaperProps={{
              sx: {
                boxShadow: "0px 16px 60px rgba(25, 118, 210, 0.3)",
                borderRadius: 3,
                animation: "fadeIn 0.25s ease-in-out",
              },
            }}
          >
            <DialogTitle sx={{ textAlign: "center" }}>
              <Typography fontWeight="bold">Cancel Transaction?</Typography>
            </DialogTitle>
            <DialogContent>
              <Typography textAlign="center" color="text.secondary">
                Your progress will be lost. Do you still want to cancel and go
                back to the event page?
              </Typography>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
              <Button
                variant="outlined"
                color="primary"
                onClick={handleCancelConfirm}
              >
                Yes, Cancel
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={handleCancelDismiss}
              >
                No
              </Button>
            </DialogActions>
          </Dialog>
        </Box>

        {/* -------------------------------------- */}

        {/* <Divider sx={{ borderColor: "#0000001f", mb: 3 }} /> */}

        <Card
          elevation={6}
          sx={{
            maxWidth: 700,
            mt: 5,
            mx: { xs: 2, sm: "  ", md: "auto" },
            borderRadius: 4,
            backgroundColor: "#fff",
            px: { xs: 2, sm: 4 },
            py: { xs: 3, sm: 4 },
            overflow: "visible",
            boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
            position: "relative",
            "&::before": {
              content: "''",
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "8px",
              background: theme.palette.primary.main,
              borderTopLeftRadius: "16px",
              borderTopRightRadius: "16px",
            },
          }}
        >
          {/* Stepper */}
          <Stepper
            activeStep={activeStep}
            alternativeLabel
            sx={{
              mb: { xs: 2, sm: 3, md: 5 },
              width: "100%",
              ".MuiStep-root": {
                flex: 1,
                maxWidth: "100%",
              },
              ".MuiStepLabel-root": {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              },
              ".MuiStepLabel-iconContainer": {
                display: "flex",
                justifyContent: "center",
              },
              ".MuiStepConnector-root": {
                top: 20, // align connector with center of icon (adjust as needed)
              },
              ".MuiStepLabel-label": {
                fontWeight: 600,
                color: "#999",
                mt: 1.5,
                fontSize: 14,
                textAlign: "center",
                transition: "color 0.3s ease",
              },
              "& .Mui-active .MuiStepLabel-label, & .Mui-completed .MuiStepLabel-label":
                {
                  color: theme.palette.primary.main,
                },
            }}
          >
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel StepIconComponent={CustomStepIcon}>
                  {label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial="initial"
              animate="animate"
              exit="exit"
              variants={stepVariants}
              transition={stepVariants.transition}
            >
              {activeStep === 0 && (
                <VenueStep
                  isVenuesLoading={isVenuesLoading}
                  venueData={venueData}
                  selectedVenue={selectedVenue}
                  setSelectedVenue={setSelectedVenue}
                  setSelectedDate={setSelectedDate}
                  setSelectedTime={setSelectedTime}
                />
              )}

              {activeStep === 1 && (
                <DateTimeStep
                  isSeasonPass={isSeasonPass}
                  selectedPass={selectedPass}
                  selectedCombo={selectedCombo}
                  selectedVenue={selectedVenue}
                  selectedDates={selectedDates}
                  selectedTime={selectedTime}
                  ComboQtyData={ComboQtyData}
                  isComboQtyLoading={isComboQtyLoading}
                  isDateTimeLoading={isDateTimeLoading}
                  dateTimeData={dateTimeData}
                  setSelectedCombo={setSelectedCombo}
                  toggleDateSelection={toggleDateSelection}
                  setSelectedTime={setSelectedTime}
                  setSelectedDate={setSelectedDate}
                  setSelectedDates={setSelectedDates}
                  setSelectedEventDate={setSelectedEventDate}
                />
              )}

              {activeStep === 2 && (
                <TicketSelector
                  ticketData={ticketData}
                  selectedTickets={selectedTickets}
                  setSelectedTickets={setSelectedTickets}
                  totalTickets={Object.values(selectedTickets).reduce(
                    (sum, qty) => sum + qty,
                    0
                  )}
                  isLoading={isTicketTypeLoading}
                  selectedDate={selectedDate}
                  selectedDates={selectedDates}
                  selectedTime={selectedTime}
                  isSeasonPass={isSeasonPass}
                  /* 🔽 add these */
                  dateTimeData={dateTimeData}
                  selectedVenue={selectedVenue}
                  setSelectedTimeSlot={setSelectedTimeSlot}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          {/*  */}
          <Box
            sx={{
              position: { xs: "fixed", sm: "static" }, // Fixed only on mobile
              bottom: { xs: 0, sm: "auto" },
              left: { xs: 0, sm: "auto" },
              width: { xs: "100%", sm: "auto" },
              background: { xs: "#fff", sm: "transparent" },
              borderTop: { xs: "1px solid #ddd", sm: "none" },
              p: { xs: 2, sm: 0 },
              zIndex: { xs: 1000, sm: "auto" },
            }}
          >
            <Grid
              container
              alignItems="center"
              justifyContent="space-between"
              mt={{ xs: 0, sm: 3, md: 3 }}
            >
              {/* Previous Button (Left) */}
              <Grid
                size={{ xs: 6 }}
                textAlign={{ xs: "right", sm: "left" }}
                width="max-content"
                display="flex"
                alignItems="center"
                gap={1}
              >
                <Button
                  disabled={activeStep === 0}
                  onClick={handleBack}
                  startIcon={<WestIcon />}
                  sx={{
                    textTransform: "none",
                    border: "1px solid #942ffa",
                    borderRadius: "8px",
                    fontWeight: 600,
                    px: 2.5,
                    py: 1,
                    color:
                      activeStep === 0
                        ? theme.palette.text.disabled
                        : theme.palette.primary.main,
                    "&:hover": {
                      color: theme.palette.primary.dark,
                      "& .MuiSvgIcon-root": {
                        color: theme.palette.primary.dark,
                      },
                    },
                    width: { xs: "100%", sm: "auto" },
                  }}
                >
                  Previous
                </Button>
              </Grid>

              {/* Next or Total (Right) */}
              <Grid
                size={{ xs: 6 }}
                textAlign={{ xs: "right", sm: "left" }}
                width="max-content"
                display="flex"
                alignItems="center"
                gap={1}
              >
                {activeStep < steps.length - 1 ? (
                  <Button
                    variant="contained"
                    disabled={!isStepValid()}
                    onClick={handleNext}
                    endIcon={<EastIcon />}
                    sx={{
                      background: theme.palette.primary.main,
                      color: "#fff",
                      borderRadius: "8px",
                      textTransform: "none",
                      px: 4,
                      py: 1,
                      fontWeight: 600,
                      "&:hover": {
                        background: theme.palette.primary.dark,
                      },
                      width: { xs: "100%", sm: "auto" },
                    }}
                  >
                    Next
                  </Button>
                ) : (
                  totalTickets > 0 && (
                    <Typography fontWeight={600}>
                      Total:{" "}
                      <MdCurrencyRupee style={{ verticalAlign: "middle" }} />
                      {Object.entries(selectedTickets)
                        .reduce((sum, [ticketKey, qty]) => {
                          const ticket = ticketData.find(
                            (t) => `${t.Ticket_ID}` === ticketKey
                          );
                          return ticket ? sum + ticket.price * qty : sum;
                        }, 0)
                        .toLocaleString("en-IN")}
                    </Typography>
                  )
                )}

                {/* Proceed Button (Only in last step with tickets) */}
                {activeStep === steps.length - 1 && totalTickets > 0 && (
                  <Box
                    m={{
                      xs: "16px auto 16px auto",
                      sm: 0,
                      // md: "16px auto 16px auto",
                    }}
                    sx={{
                      textAlign: { xs: "center", md: "center" },
                      display: { xs: "none", sm: "block", md: "block" },
                    }}
                  >
                    <Button
                      variant="contained"
                      onClick={handleInitialProceed}
                      endIcon={<EastIcon />}
                      sx={{
                        background: theme.palette.primary.main,
                        color: "#fff",
                        borderRadius: "8px",
                        textTransform: "none",
                        px: 4,
                        py: 1.5,
                        fontWeight: 600,
                        "&:hover": {
                          background: theme.palette.primary.dark,
                        },
                        width: { xs: "100%", sm: "auto" },
                      }}
                    >
                      Proceed
                    </Button>
                  </Box>
                )}
              </Grid>
            </Grid>

            {/* Proceed Button (Only in last step with tickets) */}
            {activeStep === steps.length - 1 && totalTickets > 0 && (
              <Box
                m={{
                  xs: "16px auto 16px auto",
                  sm: 0,
                  md: "16px auto 16px auto",
                }}
                sx={{
                  textAlign: { xs: "center", md: "center" },
                  display: { xs: "block", sm: "none", md: "none" },
                }}
              >
                <Button
                  variant="contained"
                  onClick={handleInitialProceed}
                  endIcon={<EastIcon />}
                  sx={{
                    background: theme.palette.primary.main,
                    color: "#fff",
                    borderRadius: "8px",
                    textTransform: "none",
                    px: 4,
                    py: 1.5,
                    fontWeight: 600,
                    "&:hover": {
                      background: theme.palette.primary.dark,
                    },
                    width: { xs: "100%", sm: "auto" },
                  }}
                >
                  Proceed
                </Button>
              </Box>
            )}
          </Box>

          {/*  */}
        </Card>
      </Box>
      <Dialog open={showQuestionForm} fullWidth maxWidth="lg">
        <DialogTitle
          sx={{
            boxShadow: "0 4px 10px rgba(25, 118, 210, 0.15)",
            mb: 3,
            position: "relative",
            pr: 4,
          }}
        >
          Additional Info Required
          <IconButton
            aria-label="close"
            onClick={() => setShowQuestionForm(false)}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {isQuestionListLoading ? (
            renderSkeletonForm()
          ) : (
            <EventDynamicForm
              questions={questions || []}
              ticketCount={totalTickets}
              formData={formData}
              setFormData={setFormData}
              onSubmit={(formData) => {
                setShowQuestionForm(false);
                handleProceedToSummary(formData);
              }}
              onValidate={validateRef}
            />
          )}
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", gap: 2, pb: 2 }}>
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => setShowQuestionForm(false)}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            color="primary"
            onClick={handleDialogSubmit}
          >
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
