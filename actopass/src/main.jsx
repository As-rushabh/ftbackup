import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createTheme, ThemeProvider } from "@mui/material/styles";
const theme = createTheme({
  typography: {
    fontFamily: '"DM Sans", sans-serif',

    h1: { fontFamily: '"Lexend Deca", sans-serif' },
    h2: { fontFamily: '"Lexend Deca", sans-serif' },
    h3: { fontFamily: '"Lexend Deca", sans-serif' },
    h4: { fontFamily: '"Lexend Deca", sans-serif' },
    h5: { fontFamily: '"Lexend Deca", sans-serif' },
    h6: { fontFamily: '"Lexend Deca", sans-serif' },

    subtitle1: { fontFamily: '"DM Sans", sans-serif' },
    subtitle2: { fontFamily: '"DM Sans", sans-serif' },
    body1: { fontFamily: '"DM Sans", sans-serif' },
    body2: { fontFamily: '"DM Sans", sans-serif' },
    button: { fontFamily: '"DM Sans", sans-serif' },
    caption: { fontFamily: '"DM Sans", sans-serif' },
    overline: { fontFamily: '"DM Sans", sans-serif' },
    span: { fontFamily: '"DM Sans", sans-serif' },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </StrictMode>
);
