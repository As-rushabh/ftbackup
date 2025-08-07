import React from "react";
import { useGetMetaTagsQuery } from "../../Redux/Apislice/MetatagsSeo";
import { useLocation } from "react-router-dom";
import Seo from "./Seo";

const SeoHandler = () => {
  const { pathname } = useLocation();
  const { data: metaTags = [] } = useGetMetaTagsQuery();

  // Map path to PageName from API
  const getPageName = (path) => {
    switch (path) {
      case "/":
        return "Home";
      case "/explore":
        return "Explore";
      case "/about":
        return "About Us";
      case "/blog":
        return "Blog";
      case "/list-event":
        return "List Event";
      default:
        if (path.includes("/event/")) return "Event Details";
        return null;
    }
  };

  const pageName = getPageName(pathname);
  const meta = metaTags.find((item) => item.PageName === pageName);

  return (
    <Seo
      title={meta?.Title || "Fastticket"}
      description={
        meta?.Description || "Discover and book events on Fastticket"
      }
      keywords={meta?.Keyword || "events, tickets, concerts"}
    />
  );
};

export default SeoHandler;
