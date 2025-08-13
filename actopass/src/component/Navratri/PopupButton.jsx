import { useState } from "react";
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Stack,
  Link as MuiLink,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import styles from "../Navratri/PopupButton.module.css"; // <-- CSS Module

export default function PopupButton({ heading, subheading, images }) {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ width: "100%" }}>
      {/* Custom animated button (CSS Modules) */}
      {/* <button className={styles.button} onClick={() => setOpen(true)}>
        Join as a Khelaiya!
        <div className={styles.hoverEffect}>
          <div></div>
        </div>
      </button> */}
      <button
        className={styles["khelaiya-popup-btn"]}
        onClick={() => setOpen(true)}
      >
        Join as a Khelaiya!
      </button>


      {/* Popup dialog */}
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
            variant="h5"
            sx={{
              fontFamily: "baltster !important",
              typography: { xs: "h6", sm: "h6", md: "h5" },
            }}
          >
            {heading}
          </Typography>
          <Typography variant="subtitle1" color="#000">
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

        <DialogContent dividers>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
            alignItems="center"
            sx={{
              flexWrap: "wrap",
              gap: {xs: 0, md: 2},
            }}
          >
            {images?.map((img, idx) => (
              <MuiLink
                key={idx}
                href={img.link}
                target="_blank"
                rel="noopener noreferrer"
                underline="none"
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: { xs: "70%", sm: "40%", md: "30%" }, // Responsive width
                  maxWidth: "250px",
                }}
              >
                <Box
                  component="img"
                  src={img.src}
                  alt={img.alt || `Image ${idx + 1}`}
                  sx={{
                    width: "100%",
                    height: "auto",
                    objectFit: "contain",
                  }}
                />
              </MuiLink>
            ))}
          </Stack>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
