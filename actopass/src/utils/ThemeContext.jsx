import React, { createContext, useContext } from "react";
import { useLocation } from "react-router-dom";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const location = useLocation();

  const isNavratri = location.pathname.includes("/navratri");

  const colors = isNavratri
    ? {
        headerBg: "#481277",
        headerText: "#ffffff",
        footerBg: "#481277",
        footerText: "#ffffff",
        linkHover: "#ffffff",
      }
    : {
        headerBg: "#ffffff",
        headerText: "#000000",
        footerBg: "#ffffff",
        footerText: "#000000",
        linkHover: "#000000",
      };

  return (
    <ThemeContext.Provider value={{ ...colors, isNavratri }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeColors = () => useContext(ThemeContext);
