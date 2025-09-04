import {
  Box,
  Typography,
  Grid,
  Divider,
  Container,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { images } from "../image";

const FounderSection = () => {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Container
      maxWidth="xxl"
      sx={{
        background: "linear-gradient(to bottom, #ffe5ec, #fdfdfd)",
        my: { xs: 1, md: 4 },
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          px: { xs: 2, md: 6 },
          py: { xs: 4, md: 8 },
        }}
      >
        {/* Section Heading */}
        {/* <Typography
          variant={isXs ? "h5" : "h4"}
          fontWeight={700}
          align="center"
          sx={{ mb: {xs: 4, md: 6} }}
        >
          From Dream to Reality
        </Typography> */}
        <Grid container spacing={4} alignItems="center">
          {/* Left Side - Image */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              sx={{
                borderRadius: "24px",
                overflow: "hidden",
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <img
                src={images.founder}
                alt="Kishan Vaghasia"
                style={{
                  width: "100%",
                  maxWidth: "400px",
                  height: "auto",
                  objectFit: "cover",
                  borderRadius: "16px",
                }}
                width="100%"
                height="auto"
                loading="lazy"
              />
            </Box>
          </Grid>

          {/* Right Side - Text */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="h6" fontWeight={700}>
              Kishan Vaghasiya
            </Typography>
            <Typography variant="body1" mt={2} color="text.secondary">
              Over the past year, I’ve been working on something close to my
              heart – an online ticketing platform designed to make events
              smoother and more enjoyable for everyone. After being a part of
              big events like Darshan Raval Live, King’s Concert, and Suvarn
              Navratri in Surat and Ahmedabad, I saw the struggles organizers
              face – high platform fees, crowd control issues, and slow ticket
              sales can make everything harder than it needs to be.
            </Typography>
            <Typography variant="body1" mt={2} color="text.secondary">
              That’s why I decided to create a solution. After a lot of effort
              and dedication, we’re finally ready to share it with the world.
              Just like how smart systems can help businesses boost their
              results by giving them better insights and control, our platform
              is all about simplifying the process for event organizers and
              helping them create memorable experiences, without the usual
              stress.
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Box sx={{ display: "flex", gap: 4, alignItems: "center" }}>
              <img
                src={images.Companys}
                alt="Actoscript"
                style={{
                  width: "max-content",
                  maxWidth: "100%",
                  height: "auto",
                }}
                width="300"
                height="150"
                loading="lazy"
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Container>
  );
};

export default FounderSection;
