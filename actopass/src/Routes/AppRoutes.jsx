import React, { Suspense, lazy, useEffect } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import Layout from "../Layout/Layout";
import Loadable from "../component/Loader/Loadable";
import LoginModal from "../component/Auth/LoginModal";
import ProtectedRoute from "./ProtectedRoute";
import Tickitlayout from "../Layout/Tickitlayout";
import PhonePeRedirectHandler from "../component/Booking/PhonePepedirectHandler";
// import RozorPaymentSuccess from "../component/Booking/RozorPaymentSuccess";
import ErrorPage from "../pages/ErrorPage";
import RozerpayFinal from "../component/Booking/RozerpayFinal";
import { ThemeProvider } from "../utils/ThemeContext";

const Home = Loadable(lazy(() => import("../pages/Home")));
const Explore = Loadable(lazy(() => import("../pages/Explore")));
const About = Loadable(lazy(() => import("../pages/About")));
const Blog = Loadable(lazy(() => import("../pages/Blog")));
// const ListYourEvents = Loadable(
//   lazy(() => import("../pages/List_Your_Events"))
// );
const ContactUs = Loadable(lazy(() => import("../pages/ContactUs")));
const FaQs = Loadable(lazy(() => import("../pages/FaQs")));
const LogoCenter = Loadable(lazy(() => import("../pages/LogoCenter")));
const TermsAndCondition = Loadable(
  lazy(() => import("../pages/TermsandCondition"))
);
const PrivacyPolicy = Loadable(lazy(() => import("../pages/PrivacyPolicy")));
const ReturnPolicy = Loadable(lazy(() => import("../pages/ReturnPolicy")));
const OrganisersTerms = Loadable(
  lazy(() => import("../pages/OrganisersTerms"))
);
const BlogDetails = Loadable(lazy(() => import("../pages/BlogDetails")));
const EventDetails = Loadable(lazy(() => import("../pages/EventDetails")));
const Navratridetails = Loadable(
  lazy(() => import("../pages/Navratri/Navratridetails"))
);
const SponsorDetails = Loadable(
  lazy(() => import("../component/Tickit/SponsorDetails"))
);
const BookingFlow = Loadable(
  lazy(() => import("../component/Booking/BookingFlow"))
);
const ArtistDetailsPage = Loadable(
  lazy(() => import("../component/Artist/ArtistDetailsPage"))
);
const OrganizerDetailsPage = Loadable(
  lazy(() => import("../component/Artist/OrganizerDetailsPage"))
);
const ServicesLayout = Loadable(lazy(() => import("../Layout/ServicesLayout")));
const RFID = Loadable(lazy(() => import("../pages/Services/RFID")));
const PrintingService = Loadable(
  lazy(() => import("../pages/Services/PrintingService"))
);
const Venue = Loadable(lazy(() => import("../pages/Services/Venue")));
const Food = Loadable(lazy(() => import("../pages/Services/Food")));
const Parking = Loadable(lazy(() => import("../pages/Services/Parking")));
const Sponsor = Loadable(lazy(() => import("../pages/Services/Sponsor")));
const ArtistInquiry = Loadable(
  lazy(() => import("../pages/Services/ArtistInquiry"))
);
const ArtistInfo = Loadable(lazy(() => import("../pages/Services/ArtistInfo")));
const VendorRegestration = Loadable(
  lazy(() => import("../pages/Services/VendorRegestration"))
);
const TestimonialPerformance = Loadable(
  lazy(() => import("../pages/Services/TestimonialPerformance"))
);

const BookingSummary = Loadable(
  lazy(() => import("../component/Booking/BookingSummary"))
);
const Profile = Loadable(lazy(() => import("../component/Auth/Profile")));
const YourOrders = Loadable(lazy(() => import("../component/Auth/YourOrders")));
const TicketDetail = Loadable(
  lazy(() => import("../component/Tickit/TicketDetail"))
);
const SearchPage = Loadable(
  lazy(() => import("../component/Search/SearchPage"))
);
const DiscountEvents = Loadable(lazy(() => import("../pages/DiscountEvents")));

const ListYourShowLogin = Loadable(
  lazy(() => import("../pages/ListYourShowLogin"))
);
const ListYourShowForm = Loadable(
  lazy(() => import("../pages/ListYourShowForm"))
);

export default function AppRoutes() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ThemeProvider>
          <Layout />
        </ThemeProvider>
      ),
      children: [
        { index: true, element: <Home /> },
        { path: "explore", element: <Explore /> },
        { path: "pages/about-us", element: <About /> },
        { path: "blog", element: <Blog /> },
        // { path: "list-your-events", element: <ListYourEvents /> },
        { path: "pages/contact-us", element: <ContactUs /> },
        { path: "pages/faq", element: <FaQs /> },
        { path: "pages/faq-app", element: <FaQs /> },
        { path: "pages/logo-center", element: <LogoCenter /> },
        { path: "pages/terms-of-service", element: <TermsAndCondition /> },
        { path: "pages/terms-of-service-app", element: <TermsAndCondition /> },
        { path: "pages/privacy-policy", element: <PrivacyPolicy /> },
        { path: "pages/return-policy", element: <ReturnPolicy /> },
        { path: "pages/organisers-terms", element: <OrganisersTerms /> },
        { path: "blog/:slug", element: <BlogDetails /> },
        { path: "event/:eventMasterId", element: <EventDetails /> },
        //or
        { path: "navratri/:eventMasterId", element: <Navratridetails /> },
        { path: "event/:eventMasterId/booking-flow", element: <BookingFlow /> },
        { path: "/artist/:id/:slug", element: <ArtistDetailsPage /> },
        { path: "/organizer/:id/:slug", element: <OrganizerDetailsPage /> },
        { path: "/search", element: <SearchPage /> },
        { path: "discounts-offers", element: <DiscountEvents /> },
        {
          path: "event/bookingsummary/:eventMasterId",
          element: <BookingSummary />,
        },
        {
          path: "pages/list-your-show",
          element: <ListYourShowLogin />,
        },
        {
          path: "pages/list-your-show/registerform",
          element: <ListYourShowForm />,
        },
        {
          path: "/payment-success",
          element: <RozerpayFinal />,
        },
        {
          path: "discounts-offers",
          element: <DiscountEvents />,
        },
        {
          path: "services",
          element: <ServicesLayout />,
          children: [
            { index: true, element: <Navigate to="design" /> },
            { path: "rfid", element: <RFID /> },
            { path: "venue", element: <Venue /> },
            { path: "printing-service", element: <PrintingService /> },
            { path: "food", element: <Food /> },
            { path: "parking", element: <Parking /> },
            { path: "sponsor", element: <Sponsor /> },
            // { path: "artist-inquiry", element: <ArtistInquiry /> },
            // { path: "artist-info", element: <ArtistInfo /> },
            { path: "vendor-regestration", element: <VendorRegestration /> },
            {
              path: "testimonial-performance",
              element: <TestimonialPerformance />,
            },
          ],
        },
        {
          path: "profile",
          element: (
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          ),
        },
        {
          path: "your-orders",
          element: (
            <ProtectedRoute>
              <Tickitlayout />
            </ProtectedRoute>
          ),
          children: [
            {
              index: true,
              element: <YourOrders />,
            },
            {
              path: "ticket-details/:BookTicketid/:ticketSlug?",
              element: <TicketDetail />,
            },
          ],
        },
        {
          path: "/sponsor/:sponsorId/:slug",
          element: <SponsorDetails />,
        },
        { path: "login", element: <LoginModal /> },
      ],
    },
    {
      path: "/phonepe-redirect",
      element: <PhonePeRedirectHandler />,
    },

    {
      path: "*",
      element: <Navigate to="/" />,
    },
    {
      path: "/404",
      element: <ErrorPage />,
    },
  ]);

  return <RouterProvider router={router} />;
}
