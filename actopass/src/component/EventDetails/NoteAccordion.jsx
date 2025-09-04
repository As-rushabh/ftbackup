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
      
        elevation={0}
        square
        sx={{
          border: "none",
          boxShadow: "0",
          borderRadius: 2,
          "&::before": { display: "none" },
          px: 0,
          margin: "0px !important",
        }}
      >
        <AccordionSummary
          m={0}
          expandIcon={<ExpandMoreIcon />}
          sx={{
            border: "none",
            boxShadow: "0",
            borderRadius: 2,
            "&::before": { display: "none" },
            px: 0,
            py: 0,
            minHeight: "unset !important", 
            "& .MuiAccordionSummary-content": {
              margin: 0, 
            },
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              margin: "0px !important", 
          
            }}
            m={0}
          >
            Note
          </Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ pt: 1, pb: 0 }}>
          {Note ? (
            <Typography
              variant="body1"
              sx={{
                whiteSpace: "pre-wrap",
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
