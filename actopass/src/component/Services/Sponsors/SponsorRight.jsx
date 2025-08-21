import React from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { images } from "../../image";

export default function SponsorRight({
  title,
  description,
  listItems,
  buttonText,
  image,
  onButtonClick,
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Container maxWidth="lg" sx={{ pt: 3, pb: 3 }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          columnGap: "20px",
        }}
      >
        {/* Image Section */}
        <Box
          sx={{
            width: { xs: "100%", md: "45%" },
            textAlign: isMobile ? "center" : "left",
            mt: isMobile ? 2 : 0,
          }}
        >
          <Box
            component="img"
            src={image}
            alt="Invitation Box"
            sx={{
              width: "100%",
              height: "auto",
            }}
          />
        </Box>

        {/* Text Section */}
        <Box
          sx={{
            width: { xs: "100%", md: "45%" },
            textAlign: "left",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            {title}
          </Typography>
          <Typography variant="body1" sx={{ mb: 3, color: "#555" }}>
            {description}
          </Typography>
          {/* <Typography variant="body1" sx={{ mb: 2, color: '#555' }}>
                          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem' }}>
                              {(listItems || []).map((item, index) => (
                                  <li key={index}>{item}</li>
                              ))}
                          </ul>
                      </Typography> */}
          <Box
                      component="ul"
                      sx={{
                        listStyleType: "disc",
                        pl: "1.5rem",
                        mb: 2,
                        color: "#555",
                      }}
                    >
                      {(listItems || []).map((item, index) => (
                        <Box
                          component="li"
                          key={index}
                          sx={{
                            mb: 1,
                          }}
                        >
                          {item}
                        </Box>
                      ))}
                    </Box>
          <Button
            variant="outlined"
            href="https://wa.me/919898953581" // replace with your number (country code + number, no spaces or + sign)
            target="_blank"
          >
            {buttonText}
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
