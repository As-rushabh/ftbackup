import { Container } from '@mui/material';
import React from 'react';
import MainOfferBanner from '../component/DiscountOffers/MainOfferBanner';
import DiscountOfferEvents from '../component/DiscountOffers/DiscountOfferEvents';
import ScrollingText from '../component/DiscountOffers/ScrollingText';
import AppDownloadBanner from "../component/AppDownloadBanner/AppDownloadBanner";

export default function DiscountEvents() {
  return (
    <>
      {/* <Container> */}
      <MainOfferBanner />
      {/* </Container> */}
      {/* <ScrollingText text="BEST DISCOUNTS IN EVERY EVENTS " sx={{ letterSpacing: "10px" }} /> */}
      <Container maxWidth="lg" sx={{ marginBottom: 5, p: 0 }}>
        <DiscountOfferEvents />
      </Container>
      <Container maxWidth="lg" sx={{ marginBottom: 5, p: 0 }}>
        <AppDownloadBanner />
      </Container>
    </>
  );
}
