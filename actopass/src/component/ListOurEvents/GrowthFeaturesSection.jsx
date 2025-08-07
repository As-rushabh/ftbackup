import { Box, Typography, Grid, Paper, Container } from "@mui/material";
import { styled } from "@mui/system";
import SecurityIcon from "@mui/icons-material/Security";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import LanguageIcon from "@mui/icons-material/Language";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import BarChartIcon from "@mui/icons-material/BarChart";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const features = [
  {
    icon: <SecurityIcon fontSize="large" />,
    title: "Secure Digital Ticketing",
  },
  {
    icon: <QrCodeScannerIcon fontSize="large" />,
    title: "Entry points with automated,\ntouchless scanning mobile app",
  },
  {
    icon: <EventAvailableIcon fontSize="large" />,
    title: "Real-Time Attendance System",
  },
  {
    icon: <LanguageIcon fontSize="large" />,
    title: "Sponsors linktree for more sponsor visibility",
  },
  {
    icon: <WarningAmberIcon fontSize="large" />,
    title: "Automated capacity alerts and pre-event planning",
  },
  {
    icon: <LocalOfferIcon fontSize="large" />,
    title: "Early bird discounts and offer management system",
  },
  {
    icon: <ConfirmationNumberIcon fontSize="large" />,
    title: "Box office features",
  },
  {
    icon: <BarChartIcon fontSize="large" />,
    title: "Advance reporting system",
  },
  {
    icon: <LocationOnIcon fontSize="large" />,
    title: "Utilize FastTicket for sales tracking and feedback analysis",
  },
];

// Styled card box
const FeatureCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  textAlign: "center",
  borderRadius: "20px",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
  minHeight: "180px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
}));

export default function GrowthFeaturesSection() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ px: 3, py: 10, bgcolor: "#fff" }}>
        <Typography
          variant="h3"
          fontWeight="bold"
          sx={{
            fontSize: "72px",
            background: "-webkit-linear-gradient(#8466f1, #f6e6e6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: 1,
            opacity: 0.5,
            pb: "10px",
            mb: "10px",
          }}
        >
          5X Growth
        </Typography>

        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          Unlock your potential with FastTicket’s advanced event management tools.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",

            mb: 5,
          }}
        >
          Unlock your event’s full potential with FastTicket. Our advanced event
          management tools are designed to streamline processes, increase
          efficiency, and drive growth. Whether you're organizing a concert,
          seminar, or sports event, FastTicket provides the features you need to
          scale your success and achieve 5X growth.
        </Typography>

        <Grid container spacing={4}>
          {features.map((item, idx) => (
            <Grid
              size={{ xs: 12, sm: 6, md: 4 }}
              key={idx}
              justifyContent="center"
            >
              <FeatureCard
                sx={{
                  borderRadius: "25px",
                  //   padding: "60px 40px 30px",
                  backgroundColor: "#f4f4f4",
                  boxShadow: "0px 0px 4px 0px rgba(0, 0, 0, 0.478)",
                  textAlign: "center",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: "0px 0px 4px 0px rgba(0, 0, 0, 0.60)",
                    backgroundColor: "#ffffff",
                  },
                }}
              >
                <Typography
                  variant="h3"
                  sx={{
                    mb: 2,
                    fontSize: "48px",
                    color: "#8466f1",
                    display: "flex",
                    justifyContent: "space-evenly",
                  }}
                >
                  {item.icon}
                </Typography>
                <Typography fontWeight={700} fontSize="18px">
                  {item.title}
                </Typography>
              </FeatureCard>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
