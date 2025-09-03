import { useState } from "react";
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Button,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import styles from "../Navratri/PopupButton.module.css";
import { images } from "../image"; // 👈 Add your playstore & appstore images here

export default function PopupButton({ heading, subheading }) {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // ✅ Detect Mobile

  // Links
  const playStoreLink =
    "https://play.google.com/store/apps/details?id=com.actopass&pcampaignid=web_share";
  const appStoreLink =
    "https://apps.apple.com/in/app/fast-tickets/id6504971466";

  // Detect platform for mobile button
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
          e.currentTarget.blur();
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
            component="div"
            sx={{
              fontFamily: "baltster !important",
              typography: { xs: "h6", sm: "h6", md: "h5" },
            }}
          >
            {heading}
          </Typography>

          <Typography variant="subtitle1" color="#000" component="p">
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
          {isMobile ? (
            // ✅ Mobile view → Single button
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
          ) : (
            // ✅ Desktop view → Two images side by side
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: 2,
                mt: 1,
              }}
            >
              <Box
                component="img"
                src={images.playstoreimg}
                alt="Get it on Google Play"
                sx={{
                  width: 160,
                  height: "auto",
                  cursor: "pointer",
                }}
                onClick={() => window.open(playStoreLink, "_blank")}
              />
              <Box
                component="img"
                src={images.appstoreimg}
                alt="Download on the App Store"
                sx={{
                  width: 160,
                  height: "auto",
                  cursor: "pointer",
                }}
                onClick={() => window.open(appStoreLink, "_blank")}
              />
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}
