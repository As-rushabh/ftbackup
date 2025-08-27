import React, { useState } from "react";
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Stack,
  IconButton,
  useMediaQuery,
  useTheme,
  Tooltip,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import CloseIcon from "@mui/icons-material/Close";

const TermsAndConditions = ({ termsHtml = "", description = "" }) => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // Ensure strings
  const safeTerms = String(termsHtml || "");
  const safeDescription = String(description || "");

  // Plain-text preview for tooltip (strip tags, collapse spaces)
  const plainText =
    (safeTerms
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 100) || "") + (safeTerms ? "..." : "");

  const termsTrigger = (
    <Stack
      direction="row"
      spacing={1}
      alignItems="center"
      onClick={handleOpen}
      sx={{
        cursor: "pointer",
        width: "fit-content",
        // "&:hover": {
        //   textDecoration: "underline",
        //   color: theme.palette.primary.dark,
        // },
      }}
    >
      <InfoIcon
        color="primary"
        fontSize="small"
        sx={{
          fontSize: { xs: 16, sm: 18, md: 18 },
          color: "primary.main",
        }}
      />
      <Typography
        variant="body2"
        color="primary.main"
        sx={{
          fontSize: { xs: "12px", md: "12px" },
          fontWeight: 800,
          textDecoration: "underline",
          // Ellipsis only on mobile
          overflow: { xs: "hidden", md: "visible" },
          whiteSpace: { xs: "nowrap", md: "normal" },
          textOverflow: { xs: "ellipsis", md: "unset" },
          display: "block",
          maxWidth: { xs: "120px", md: "none" }, // adjust width for mobile ellipsis
          cursor: "pointer",
        }}
      >
        View Terms & Conditions
      </Typography>
    </Stack>
  );

  return (
    <Box>
      {isMobile ? (
        termsTrigger
      ) : (
        <Tooltip title={plainText} arrow>
          {termsTrigger}
        </Tooltip>
      )}

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        fullScreen={isMobile}
        maxWidth="md"
        scroll="paper"
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            pr: 2,
          }}
        >
          <Typography variant="h6">Terms & Conditions</Typography>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent
          dividers
          sx={{
            typography: "body2",
            maxHeight: isMobile ? "100vh" : "70vh",
            overflowY: "auto",
          }}
        >
          {/* IMPORTANT: use __html (double underscore) */}
          <Box
            sx={{ fontSize: "20px", fontWeight: "600", mb: 1 }}
            dangerouslySetInnerHTML={{
              __html: safeDescription.replace(/\r\n/g, "<br />"),
            }}
          />
          <Box
            dangerouslySetInnerHTML={{
              __html: safeTerms,
            }}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default TermsAndConditions;
