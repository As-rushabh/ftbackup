import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export const NoteAccordion = ({ Note }) => {
  return (
    <Box sx={{ width: "100%" }}>
      <Accordion
        defaultExpanded
        elevation={0}
        square
        sx={{
          border: "none",
          boxShadow: "0",
          borderRadius: 2,
          "&::before": {
            display: "none",
          },
          px: 0,
          margin: "0px !important"
        }}
        // mt={2}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          sx={{
            border: "none",
            boxShadow: "0",
            borderRadius: 2,
            "&::before": {
              display: "none",
            },
            px: 0,
            py: 0,
          }}
        >
          <Typography m={0} fontWeight={600} variant="h6">Note</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {Note ? (
            <Box
              sx={{
                whiteSpace: "pre-wrap",
                fontFamily: "DM Sans, sans-serif",
                fontSize: "1rem",
                letterSpacing: "normal",
                lineHeight: 1.5,
                backgroundRepeat: "no-repeat",
                boxSizing: "inherit",
              }}
              dangerouslySetInnerHTML={{ __html: Note }}
              
            />
          ) : (
            <Typography variant="body2" color="text.secondary">
              No additional information available.
            </Typography>
          )}
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};
