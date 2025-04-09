import { Box, Typography, Button, Stack, Container } from "@mui/material";
import { FaApple } from "react-icons/fa";
import { IoLogoGooglePlaystore } from "react-icons/io5";

const AppDownloadBanner = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        alignItems: "center",
        backgroundImage:
          "url('https://actopass.co.in/cdn/shop/files/DOWNLOAD_APP_7322c28f-30b4-437c-8517-055c27d75f09.png?v=1736224723')",
        backgroundSize: "100% 100%",
        backgroundPosition: "center",
        height: { xs: "200px", md: "300px" },
        marginTop: 4,
      }}
    >
      {/* Left Section */}
      <Box
        sx={{
          flex: "1 1 400px",
          mb: { xs: 4, md: 0 },
          maxWidth: "500px",
          textAlign: "left", // or "center" if you want all centered
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center" mt={18} ml={12}>
          <Button
            variant="contained"
            startIcon={<IoLogoGooglePlaystore />}
            sx={{
              backgroundColor: "#fff",
              color: "#000",
              boxShadow: 2,
              "&:hover": { backgroundColor: "#f1f1f1" },
            }}
          >
            Google Play
          </Button>
          <Button
            variant="contained"
            startIcon={<FaApple />}
            sx={{
              backgroundColor: "#fff",
              color: "#000",
              boxShadow: 2,
              "&:hover": { backgroundColor: "#f1f1f1" },
            }}
          >
            App Store
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default AppDownloadBanner;
