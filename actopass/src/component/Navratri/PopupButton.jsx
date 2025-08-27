import { useState } from "react";
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import styles from "../Navratri/PopupButton.module.css";

export default function PopupButton({ heading, subheading }) {
  const [open, setOpen] = useState(false);

  // Links
  const playStoreLink =
    "https://play.google.com/store/apps/details?id=com.actopass&amp;pcampaignid=web_share";
  const appStoreLink =
    "https://apps.apple.com/in/app/fast-tickets/id6504971466";

  // Detect platform
  const getStoreLink = () => {
    const ua = navigator.userAgent || navigator.vendor || window.opera;
    if (/android/i.test(ua)) {
      return playStoreLink;
    }
    if (/iPad|iPhone|iPod/.test(ua) && !window.MSStream) {
      return appStoreLink;
    }
    // fallback → Play Store
    return playStoreLink;
  };

  const handleStoreRedirect = () => {
    window.open(getStoreLink(), "_blank");
  };

  return (
    <Box sx={{ width: "100%" }}>
      {/* Trigger Button */}
      <button
        className={styles["khelaiya-popup-btn"]}
        onClick={(e) => {
          e.currentTarget.blur(); // 👈 Prevent focus conflict
          setOpen(true);
        }}
      >
        Join as a Khelaiya!
      </button>

      {/* Popup */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="popup-dialog-title"
        fullWidth
        maxWidth="sm"
        sx={{
          "& .MuiPaper-root": {
            border: "3px solid #481277",
            borderRadius: 5,
          },
        }}
      >
        <DialogTitle sx={{ py: 3, textAlign: "center" }}>
          <Typography
            component="div" // ✅ Prevents rendering <h5>/<h6> inside <h2>
            sx={{
              fontFamily: "baltster !important",
              typography: { xs: "h6", sm: "h6", md: "h5" },
            }}
          >
            {heading}
          </Typography>

          <Typography
            variant="subtitle1"
            color="#000"
            component="p" // ✅ Makes subtitle render as <p>, avoiding nesting issues
          >
            {subheading}
          </Typography>

          <IconButton
            aria-label="close"
            onClick={() => setOpen(false)}
            sx={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ textAlign: "center" }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={handleStoreRedirect}
            sx={{
              borderRadius: 3,
              px: 4,
              py: 1.5,
              textTransform: "none",
              fontSize: "1rem",
            }}
          >
            Get the App
          </Button>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
