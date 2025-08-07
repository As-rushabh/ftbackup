// import { useState } from "react";
// import {
//   Box,
//   Fab,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   IconButton,
//   Typography,
//   Stack,
//   Link as MuiLink,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import AddIcon from "@mui/icons-material/Add";

// export default function FloatingPopupButton({
//   heading,
//   subheading,
//   images,
//   fabColor = "primary",
//   fabIcon = <AddIcon />,
// }) {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       {/* Fixed floating button */}
//       <Fab
//         color={fabColor}
//         onClick={() => setOpen(true)}
//         sx={{
//           position: "fixed",
//           top: 8,
//           right: 16,
//           width: "max-content",
//           borderRadius: "10px",
//           px: 2,
//           zIndex: (theme) => theme.zIndex.tooltip + 1,
//         }}
//       >
//         Kheliaya Booking
//         {/* {fabIcon} */}
//       </Fab>

//       {/* Popup dialog */}
//       <Dialog
//         open={open}
//         onClose={() => setOpen(false)}
//         aria-labelledby="popup-dialog-title"
//         fullWidth
//         maxWidth="sm"
//       >
//         <DialogTitle
//           id="popup-dialog-title"
//           sx={{ pr: 6 /* space for close button */ }}
//         >
//           <Typography variant="h5" component="h2">
//             {heading}
//           </Typography>
//           <Typography variant="subtitle1" color="text.secondary">
//             {subheading}
//           </Typography>

//           <IconButton
//             aria-label="close"
//             onClick={() => setOpen(false)}
//             sx={{ position: "absolute", right: 8, top: 8 }}
//           >
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent dividers>
//           <Stack
//             spacing={2}
//             // alignItems="stretch"
//             sx={{ flexDirection: "row", alignItems: "center", justifyContent: "space-evenly" }}
//           >
//             {images.map((img, index) => (
//               <MuiLink
//                 key={index}
//                 href={img.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 underline="none"
//                 width="40% !important"
//                 marginTop= "0px !important"
//               >
//                 <Box
//                   component="img"
                  
//                   src={img.src}
//                   alt={img.alt || `Image ${index + 1}`}
//                   sx={{
//                     width: "100%",
//                     height: "auto",
//                     borderRadius: 1,
//                       display: "block",
                    
//                   }}
//                 />
//               </MuiLink>
//             ))}
//           </Stack>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }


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
          <Typography variant="subtitle1" color="text.secondary">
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
                sx={{ width: { xs: "100%", md: "40%" }, mt: "0px !important" }}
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
