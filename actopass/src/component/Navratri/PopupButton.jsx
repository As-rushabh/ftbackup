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
    <Box>
      {/* Custom animated button (CSS Modules) */}
      <button className={styles.button} onClick={() => setOpen(true)}>
        Join as a Khelaiya!
        <div className={styles.hoverEffect}>
          <div></div>
        </div>
      </button>

      {/* Popup dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="popup-dialog-title"
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ py: 3, textAlign: "center" }}>
          <Typography variant="h5">{heading}</Typography>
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
            spacing={2}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-evenly",
              flexWrap: "wrap",
            }}
          >
            {images?.map((img, idx) => (
              <MuiLink
                key={idx}
                href={img.link}
                target="_blank"
                rel="noopener noreferrer"
                underline="none"
                sx={{ width: { xs: "50%", md: "40%" }, mt: "0px !important", display: "flex" }}
              >
                <Box
                  component="img"
                  src={img.src}
                  alt={img.alt || `Image ${idx + 1}`}
                  sx={{ width: "100%", height: "auto", borderRadius: 1 }}
                />
              </MuiLink>
            ))}
          </Stack>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
