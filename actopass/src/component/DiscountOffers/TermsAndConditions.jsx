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

  const termsTrigger = (
    <Stack
      direction="row"
      spacing={1}
      alignItems="center"
      onClick={handleOpen}
      sx={{
        cursor: "pointer",
        width: "fit-content",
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
          overflow: { xs: "hidden", md: "visible" },
          whiteSpace: { xs: "nowrap", md: "normal" },
          textOverflow: { xs: "ellipsis", md: "unset" },
          display: "block",
          maxWidth: { xs: "120px", md: "none" },
          cursor: "pointer",
        }}
      >
        View Terms & Conditions
      </Typography>
    </Stack>
  );

  return (
    <Box>
      {termsTrigger}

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
