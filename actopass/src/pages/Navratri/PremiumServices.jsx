import {
  Box,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

const PremiumServices = ({ services = [] }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        backgroundColor: "#481277",
        pt: { xs: 6, md: 8 },
        pb: { xs: 2, md: 8 },
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant={isMobile ? "h5" : "h4"}
          align="center"
          color="white"
          gutterBottom
          sx={{ fontFamily: "baltster !important" }}
        >
          Our Premium Services
        </Typography>
        <Typography
          variant="subtitle1"
          align="center"
          color="white"
          gutterBottom
          sx={{ mb: { xs: "40px", md: "40px" } }}
        >
          Because You Deserve the Best!
        </Typography>
      </Container>

      <Container maxWidth="lg">
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-evenly",
            gap: 2,
            mt: 4,
          }}
        >
          {services.map((item) => (
            <Box
              key={item.PerminumServicesid}
              sx={{
                width: { xs: "46%", sm: "48%", md: "20%" },
                background:
                  "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
                border: "3px solid transparent !important",
                borderRadius: "25px !important",
                padding: "12px 24px",
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "column",
                alignItems: "center",
                backgroundColor: "transparent",
              }}
            >
              <Box
                component="img"
                src={item.Icon}
                alt={item.ServicesName}
                // sx={{ width: 40, height: 40, mb: 1 }}
                sx={{ mb: 1 }}
              />
              <Typography
                variant="subtitle1"
                color="white"
                align="center"
                // sx={{ width: 40, height: 40, mb: 1 }}
                sx={{ mb: 1 }}
              >
                {item.ServicesName}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default PremiumServices;
