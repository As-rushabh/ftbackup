import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  typography: {
    fontFamily: '"DM Sans", sans-serif',

    h1: { fontFamily: '"Lexend Deca", sans-serif' },
    h2: { fontFamily: '"Lexend Deca", sans-serif' },
    h3: { fontFamily: '"Lexend Deca", sans-serif' },
    h4: { fontFamily: '"Lexend Deca", sans-serif' },
    h5: { fontFamily: '"Lexend Deca", sans-serif' },
    h6: { fontFamily: '"Lexend Deca", sans-serif' },

    fastheading: { fontFamily: '"Lexend Deca", sans-serif', fontWeight: 500, fontSize: "16px" },
    // 

    subtitle1: { fontFamily: '"DM Sans", sans-serif' },
    subtitle2: { fontFamily: '"DM Sans", sans-serif' },
    body1: { fontFamily: '"DM Sans", sans-serif' },
    body2: { fontFamily: '"DM Sans", sans-serif' },
    button: { fontFamily: '"DM Sans", sans-serif' },
    caption: { fontFamily: '"DM Sans", sans-serif' },
    overline: { fontFamily: '"DM Sans", sans-serif' },
    span: { fontFamily: '"DM Sans", sans-serif' },
  },
  // palette: {
  //   primary: {
  //     main: "#0056d2",
  //     light: "#e6f0ff",
  //   },
  //   warning: {
  //     main: "#ff6f00",
  //   },
  // },
  palette: {
    primary: {
      main: "#942FFA",
      dark: "#6e2bc9",
      contrastText: "#ffffff",
      light: "#f3e5ff",
      MainLight: "#999999",
    },
    secondary: {
      main: "#f9ecff",
      dark: "#d6b2e6",
    },
    success: {
      main: "#3bb83b",
    },
    warning: {
      main: "#fdb3b3",
    },
    text: {
      primary: "#000000",
      secondary: "#999999",
      darker: "#424242",
    },
    custom: {
      venueHoverBg: "#f3e9ff",
      venueSelectedBg: "#f6e6ff",
      venueHoverBorder: "#d0a4ff",
      venueActiveText: "#6e2bc9",
    },
  },
});
