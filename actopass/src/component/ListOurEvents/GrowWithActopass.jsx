import { Box, Typography, Stack, Paper, Container } from "@mui/material";
import { images } from "../image";

const GrowWithActopass = () => {
  return (
    <Box
      sx={{
        bgcolor: "#ffeaf6",
        pt: 10,
        px: 3,
      }}
    >
      <Container maxWidth="md">
        <Box>
          <Box sx={{ position: "relative", display: "inline-block", mb: 4 }}>
            <Typography
              variant="h4"
              fontWeight="bold"
              sx={{ textAlign: "left" }}
            >
              Grow <br /> with Actopass
            </Typography>

            {/* Curved Arrow (SVG/Image) */}
            <Box
              component="img"
              src={images.arrowround}
              alt="Curved Arrow"
              sx={{
                position: "absolute",
                bottom: -100,
                left: "0",
                // transform: "translateX(-50%)",
                width: "100px",
              }}
            />
          </Box>

          {/* Bar Section */}
          <Stack
            direction="row"
            justifyContent="center"
            alignItems="flex-end"
            spacing={0}
            sx={{ mt: 6 }}
          >
            {/* 1st Bar */}
            <Paper
              elevation={0}
              sx={{
                bgcolor: "#cdbdff",
                width: "25%",
                height: 250,
                borderRadius: "60px 60px 0 0",
                px: 2,
                py: 4,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                textAlign: "center",
                position: "relative",
              }}
            >
              <Typography variant="h5" fontWeight="bold">
                27%
              </Typography>
              <Typography fontWeight="bold" mt={1}>
                Improved Efficiency
              </Typography>
              <Typography variant="body2" mt={1}>
                Boost output with streamlined processes.
              </Typography>
              {/* Image Overlay */}
              <Box
                component="img"
                src={images.GROW}
                alt="Piggy Bank"
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "100px",
                }}
              />
            </Paper>

            {/* 2nd Bar */}
            <Paper
              elevation={0}
              sx={{
                bgcolor: "#b3ecff",
                width: "25%",
                height: 300,
                borderRadius: "60px 60px 0 0",
                px: 2,
                py: 4,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                textAlign: "center",
                position: "relative",
              }}
            >
              <Typography variant="h5" fontWeight="bold">
                65%
              </Typography>
              <Typography fontWeight="bold" mt={1}>
                Higher Sponsor Reach
              </Typography>
              <Typography variant="body2" mt={1}>
                Boost visibility with integrated sponsor links.
              </Typography>
              {/* Image Overlay */}
              <Box
                component="img"
                src={images.ASSETS}
                alt="Piggy Bank"
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "100px",
                }}
              />
            </Paper>

            {/* 3rd Bar with Image */}
            <Paper
              elevation={0}
              sx={{
                bgcolor: "#ffc8d2",
                width: "25%",
                height: 350,
                borderRadius: "60px 60px 0 0",
                px: 2,
                py: 4,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                textAlign: "center",
                position: "relative",
              }}
            >
              <Typography variant="h5" fontWeight="bold">
                71%
              </Typography>
              <Typography fontWeight="bold" mt={1}>
                Cost Savings
              </Typography>
              <Typography variant="body2" mt={1}>
                Track and optimize ad spending with advanced reporting.
              </Typography>
              {/* Image Overlay */}
              <Box
                component="img"
                src={images.girl}
                alt="Piggy Bank"
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "100px",
                }}
              />
            </Paper>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default GrowWithActopass;
