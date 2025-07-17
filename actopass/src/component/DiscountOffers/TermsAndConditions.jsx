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

const TermsAndConditions = ({ termsHtml }) => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const plainText =
    termsHtml
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 100) + "...";

  const termsTrigger = (
    <Stack
      direction="row"
      spacing={1}
      alignItems="center"
      onClick={handleOpen}
      sx={{
        cursor: "pointer",
        width: "fit-content",
        "&:hover": {
          textDecoration: "underline",
          color: theme.palette.primary.dark,
        },
      }}
    >
      <InfoIcon color="primary" fontSize="small" />
      <Typography variant="body2" color="primary">
        View Terms & Conditions
      </Typography>
    </Stack>
  );

  return (
    <Box>
      {/* Tooltip on desktop, plain click on mobile */}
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
          <Box dangerouslySetInnerHTML={{ __html: termsHtml }} />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default TermsAndConditions;
