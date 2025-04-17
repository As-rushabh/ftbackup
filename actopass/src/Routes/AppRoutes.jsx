import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "../Layout/Layout";
import Home from "../pages/Home";
import Explore from "../pages/Explore";
import About from "../pages/About";
import List_Your_Events from "../pages/List_Your_Events";
import Blog from "../pages/Blog";
import { Navigate } from "react-router-dom";
import ContactUs from "../pages/ContactUs";
import FaQs from "../pages/FaQs";
import LogoCenter from "../pages/LogoCenter";
import TermsandCondition from "../pages/TermsandCondition";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import ReturnPolicy from "../pages/ReturnPolicy";
import OrganisersTerms from "../pages/OrganisersTerms";
export default function AppRoutes() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Navigate to="home" />,
        },
        {
          path: "home",
          element: <Home />,
        },
        {
          path: "explore",
          element: <Explore />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "blog",
          element: <Blog />,
        },
        {
          path: "list-your-events",
          element: <List_Your_Events />,
        },
        {
          path: "contact_us",
          element: <ContactUs />,
        },
        {
          path: "faQs",
          element: <FaQs />,
        },
        {
          path: "logo-center",
          element: <LogoCenter />,
        },
        {
          path: "terms",
          element: <TermsandCondition />,
        },
        {
          path: "privacy-policy",
          element: <PrivacyPolicy />
        },
        {
          path: "return-policy",
          element: <ReturnPolicy />
        },
        {
          path: "organisers-terms",
          element: <OrganisersTerms />
        }
      ],
    },
    {
      path: "*",
      element: <Navigate to="/home" />,
    },
  ]);
  return <RouterProvider router={router} />;
}
