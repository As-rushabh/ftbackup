// import { Container } from "@mui/material";
// import React from "react";
// import MainOfferBanner from "../component/DiscountOffers/MainOfferBanner";
// import DiscountOfferEvents from "../component/DiscountOffers/DiscountOfferEvents";
// import ScrollingText from "../component/DiscountOffers/ScrollingText";
// import AppDownloadBanner from "../component/AppDownloadBanner/AppDownloadBanner";
import React, { useState, useMemo, useEffect } from "react"; // <== ✅ Added useEffect here
import {
  Box,
  Grid,
  Tabs,
  Tab,
  TextField,
  Typography,
  InputAdornment,
  Container,
  Skeleton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useGetUpcomingDiscountsQuery } from "../Redux/Apislice/Discount";
import DiscountCard from "../component/DiscountOffers/DiscountCard";
import OfferFilterTabs from "../component/DiscountOffers/OfferFilterTabs";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import PaymentIcon from "@mui/icons-material/Payment";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import MoneyOffIcon from "@mui/icons-material/MoneyOff";
import OffersBanner from "../component/DiscountOffers/OffersBanner";

export const filterTabs = [
  {
    label: "All",
    key: "all",
    icon: <CreditCardIcon fontSize="large" />,
  },
  {
    label: "Credit Card",
    key: "credit",
    icon: <CreditCardIcon fontSize="large" />,
  },
  { label: "Debit Card", key: "debit", icon: <PaymentIcon fontSize="large" /> },
  {
    label: "BookMyShow",
    key: "bookmyshow",
    icon: <ConfirmationNumberIcon fontSize="large" />,
  },
  {
    label: "Wallet",
    key: "wallet",
    icon: <AccountBalanceWalletIcon fontSize="large" />,
  },
  {
    label: "Rewards",
    key: "rewards",
    icon: <EmojiEventsIcon fontSize="large" />,
  },
  { label: "UPI", key: "upi", icon: <AccountBalanceIcon fontSize="large" /> },
  {
    label: "Pay Later",
    key: "paylater",
    icon: <MoneyOffIcon fontSize="large" />,
  },
];

export default function DiscountEvents() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("");
  const [expandedIndex, setExpandedIndex] = useState(null);
  const { data, isLoading } = useGetUpcomingDiscountsQuery({
    pageIndex: 1,
    pageSize: 100,
    organizerLoginId: "",
    eventMasterId: "",
  });

  const offers = data?.DIscountDetails || [];

  const filteredOffers = useMemo(() => {
    return offers.filter((offer) => {
      const searchMatch =
        offer.Description.toLowerCase().includes(search.toLowerCase()) ||
        offer.DisCountCode.toLowerCase().includes(search.toLowerCase());

      const filterMatch = activeFilter
        ? offer.DiscountType.toLowerCase().includes(activeFilter)
        : true;

      return searchMatch && filterMatch;
    });
  }, [offers, search, activeFilter]);

  // =================================== Offer Animation text field start ===================================

  // const placeholderTexts = [
  //   // "Search offers by description...",
  //   // "Search offers by code...",
  //   "Find your best deal here...",
  // ];

  // // ✅ Typing Animation Start
  // const [placeholder, setPlaceholder] = useState("");
  // const [textIndex, setTextIndex] = useState(0);
  // const [charIndex, setCharIndex] = useState(0);
  // const [isDeleting, setIsDeleting] = useState(false);

  // useEffect(() => {
  //   const currentText = placeholderTexts[textIndex];
  //   const updatedText = isDeleting
  //     ? currentText.substring(0, charIndex - 1)
  //     : currentText.substring(0, charIndex + 1);

  //   setPlaceholder(updatedText);

  //   // Set typing speed (same for all phrases)
  //   let typingSpeed = 120; // Type one character every 120ms (~25–30 chars in ~3.6s)
  //   let delayAfterFullText = 1000; // Wait after full typing
  //   let delayAfterDelete = 1000; // Wait before starting next

  //   const isTypingComplete = !isDeleting && updatedText === currentText;
  //   const isDeletingComplete = isDeleting && updatedText === "";

  //   const timer = setTimeout(
  //     () => {
  //       if (isTypingComplete) {
  //         setIsDeleting(true);
  //       } else if (isDeletingComplete) {
  //         setIsDeleting(false);
  //         setTextIndex((prev) => (prev + 1) % placeholderTexts.length);
  //       } else {
  //         setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
  //       }
  //     },
  //     isTypingComplete
  //       ? delayAfterFullText
  //       : isDeletingComplete
  //       ? delayAfterDelete
  //       : typingSpeed
  //   );

  //   return () => clearTimeout(timer);
  // }, [charIndex, isDeleting, textIndex]);

  // ======================================= Offer Animation text field end ===================================

  return (
    <>
      {/* <MainOfferBanner />
      <Container maxWidth="lg" sx={{ marginBottom: 5, p: 0 }}>
       
      </Container>
      <Container maxWidth="lg" sx={{ marginBottom: 5, p: 0 }}>
        <AppDownloadBanner />
        <ScrollingText />
      </Container> */}
      <OffersBanner />
      <Container maxWidth="lg" sx={{ mt: 0, mb: 3 }}>
        <Box>
          {/* Search Input */}
          <Box display="flex" justifyContent="flex-start" mb={3}>
            {/* <TextField
              placeholder={placeholder} // ✅ using animated placeholder
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              }}
              sx={{
                width: "100%",
                maxWidth: 500,
                backgroundColor: "#fff",
                borderRadius: 2,
                boxShadow: 1,
              }}
            /> */}
            <TextField
              placeholder="Search offers by description or code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              }}
              sx={{
                width: "100%",
                maxWidth: 500,
                backgroundColor: "#fff",
                borderRadius: 2,
                boxShadow: 1,
              }}
            />
          </Box>

          {/* Filter Tabs */}
          {/* <OfferFilterTabs
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
          /> */}
          {/* Offer Cards */}
          <Grid container spacing={3}>
            {isLoading ? (
              [...Array(6)].map((_, i) => (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                  <Skeleton
                    variant="rectangular"
                    height={300}
                    sx={{ borderRadius: 2 }}
                  />
                </Grid>
              ))
            ) : filteredOffers.length > 0 ? (
              filteredOffers.map((offer, index) => (
                <Grid
                  size={{ xs: 12, sm: 4, md: 3 }}
                  // sx={{ display: "flex" }}
                  key={offer.DiscountMasterid}
                >
                  <DiscountCard
                    offer={offer}
                    expanded={expandedIndex === index}
                    onToggle={() =>
                      setExpandedIndex(expandedIndex === index ? null : index)
                    }
                  />
                </Grid>
              ))
            ) : (
              <Grid size={{ xs: 12 }}>
                <Typography textAlign="center" color="text.secondary">
                  No offers found.
                </Typography>
              </Grid>
            )}
          </Grid>
        </Box>
      </Container>
    </>
  );
}
