import React from "react";
import { Box, Typography, Container, Button, Stack, useTheme, useMediaQuery } from "@mui/material";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { useNavigate } from "react-router-dom";
import { images } from "../image";
import { theme } from "../../utils/Fonts";
export default function OffersBannerV2() {
  const navigate = useNavigate();

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          flexDirection: isMobile ? "column" : "row",
          minHeight: "auto",
          backgroundImage: `url(${
            isMobile ? images.mainbannerrfidmobile : images.mainbannerrfidmobile
          })`, // You can change this
          backgroundSize: "cover",
          backgroundPosition: "center",
          overflow: "hidden",
          boxShadow: 3,
          borderRadius: "15px",
          mb: 4,
          mt: 4,
          px: 2,
          py: 11,
        }}
      >
        <Box
          sx={{
            flex: 1,
            // bgcolor: 'rgba(0, 0, 0, 0.7)',
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "flexStart",
            alignItems: "center",
            px: 4,
            py: isMobile ? 4 : 0,
          }}
        >
          <Typography
            variant="h5"
            sx={{
              color: "#000",
              maxWidth: 500,
              margin: "0 auto",
              fontWeight: 600,
            }}
          >
            Anyone who sells goods or services.
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: "#555",
              maxWidth: "80%",
              margin: "0 auto",
              fontWeight: 300,
            }}
          >
            Event management is a complex task that requires meticulous planning
            and execution
          </Typography>
        </Box>
      </Box>
    </Box>
    // <Box
    //   sx={{
    //     width: "100%",
    //     background: "linear-gradient(90deg, #7c4dff, #e91e63)",
    //     color: "#fff",
    //     py: { xs: 6, md: 8 },
    //     borderRadius: 0.5,
    //     mb: 4,
    //     boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
    //     position: "relative",
    //     overflow: "hidden",
    //   }}
    // >
    //   <Container maxWidth="lg">
    //     <Box
    //       display="flex"
    //       alignItems="center"
    //       flexDirection={{ xs: "column", md: "row" }}
    //       justifyContent="space-between"
    //       gap={4}
    //     >
    //       {/* Left Content */}
    //       <Box flex={1}>
    //         <Typography
    //           variant="h4"
    //           fontWeight={700}
    //           sx={{
    //             mb: 1,
    //             textTransform: "uppercase",
    //             textAlign: "center",
    //             letterSpacing: 1,
    //             fontSize: { xs: "1.75rem", md: "2.25rem" },
    //           }}
    //         >
    //           Grab Exclusive Ticket Offers
    //         </Typography>
    //         <Typography
    //           variant="body1"
    //           sx={{ opacity: 0.95,  fontSize: "1rem", textAlign: "center", }}
    //         >
    //           Save big on your favorite events, concerts, festivals, and more!
    //           Enjoy limited-time deals on passes, credit cards, and wallets.
    //         </Typography>

    //         {/* <Button
    //           variant="contained"
    //           size="large"
    //           sx={{
    //             mt: 3,
    //             backgroundColor: "#fff",
    //             color: "#e91e63",
    //             fontWeight: 700,
    //             borderRadius: "30px",
    //             textTransform: "capitalize",
    //             px: 4,
    //             py: 1.2,
    //             boxShadow: 3,
    //             "&:hover": {
    //               backgroundColor: "#fce4ec",
    //             },
    //           }}
    //           startIcon={<LocalOfferIcon />}
    //           onClick={() => navigate("/explore")}
    //         >
    //           View Active Offers
    //         </Button> */}
    //       </Box>

    //       {/* Right Event Illustration */}
    //       {/* <Box
    //         flexShrink={0}
    //         sx={{
    //           width: 180,
    //           height: 180,
    //           backgroundColor: "#fff",
    //           padding: "20px",
    //           borderRadius: "50%",
    //           display: "flex",
    //           alignItems: "center",
    //           justifyContent: "center",
    //           overflow: "hidden",
    //           boxShadow: 6,
    //           animation: "floatUpDown 3s ease-in-out infinite", // Add this line
    //           transition: "transform 0.3s ease",
    //         }}
    //       >
    //         <img
    //           src={images.ticket3d || images.logo}
    //           alt="Offers"
    //           style={{
    //             width: "100%",
    //             height: "auto",
    //             objectFit: "cover",
    //           }}
    //         />
    //       </Box> */}
    //     </Box>
    //   </Container>
    // </Box>
  );
}
