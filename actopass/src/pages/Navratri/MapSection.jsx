import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Modal,
  IconButton,
  useTheme,
  useMediaQuery,
  Container,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
// import image from "../../images/images"; // ✅ your image file
import { images } from "../../component/image";

const MapSection = () => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <Container maxWidth="lg" sx={{ mt: 8 }}>
        <Typography
          variant={isMobile ? "h5" : "h4"}
          align="center"
          color="white"
          gutterBottom
          sx={{ fontFamily: "baltster !important" }}
        >
          Venue
        </Typography>
        <Typography
          variant="subtitle1"
          align="center"
          color="white"
          gutterBottom
          sx={{ mb: {xs: "40px", md: "40px" }}}
        >
          Where the Vibes Begin
        </Typography>
      </Container>

      <Container maxWidth="lg">
        <Box
          sx={{
            position: "relative",
            height: isMobile ? "50vh" : "60vh",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <Box
            component="img"
            src={images.navratrimap}
            alt="Venue Preview"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              maskImage:
                "linear-gradient(to bottom, black 60%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 60%, transparent 100%)",
            }}
          />

          <Button
            variant="contained"
            sx={{
              mt: 2,
              mb: 4,
              zIndex: 2,
              backgroundColor: "#fff",
              color: "#000",
              fontWeight: 600,
              "&:hover": {
                backgroundColor: "#f5f5f5",
              },
            }}
            onClick={handleOpen}
          >
            View Full Map
          </Button>
        </Box>
      </Container>

      {/* Modal View */}
      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.95)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <IconButton
            onClick={handleClose}
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              color: "#fff",
              backgroundColor: "rgba(0,0,0,0.5)",
              "&:hover": {
                backgroundColor: "rgba(0,0,0,0.7)",
              },
            }}
          >
            <CloseIcon />
          </IconButton>

          <Box
            component="img"
            src={images.navratrimap}
            alt="Full Venue Map"
            sx={{
              maxWidth: "90%",
              maxHeight: "90%",
              objectFit: "contain",
              borderRadius: 2,
              boxShadow: 4,
            }}
          />
        </Box>
      </Modal>
    </>
  );
};

export default MapSection;
