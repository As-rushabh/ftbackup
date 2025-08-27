import React from "react";
import {
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Paper,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export const TermsDialog = ({ handleToggle, TermsConditions }) => {
  return (
    <>
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 0,
          pb: 2
        }}
      >
        <Typography variant="h6" sx={{p: "0px !important"}} fontWeight={700}>
          Terms & Conditions
        </Typography>
        <IconButton onClick={handleToggle}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers style={{ maxHeight: "400px", overflowY: "auto" }}>
        <Typography
          variant="body2"
          sx={{
            whiteSpace: "pre-wrap",
            fontSize: "1rem",
            letterSpacing: "normal",
            lineHeight: 1.5,
            backgroundRepeat: "no-repeat",
            boxSizing: "inherit",
          }}
        >
          {/* Using dangerouslySetInnerHTML correctly */}
          <div dangerouslySetInnerHTML={{ __html: TermsConditions }} />
        </Typography>
      </DialogContent>
    </>
  );
};

// Example TermsConditions HTML
const TermsConditions = `<div><p><span style="color: rgb(67, 67, 67); font-family: Roboto, Arial; font-size: 13.3333px; letter-spacing: normal;">No Refunds.</span></p></div>`;
