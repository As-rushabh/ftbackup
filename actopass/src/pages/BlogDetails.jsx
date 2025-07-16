import React from "react";
import {
  Container,
  Typography,
  Box,
  CardMedia,
  Divider,
  Button,
  useTheme,
  Paper,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useParams, useNavigate } from "react-router-dom";

const blogs = []; // Placeholder

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();

  const blog = blogs.find((b) => b.id === id);

  return (
    <Box>
      {/* Hero Banner with Overlay */}
      <Box
        sx={{
          position: "relative",
          height: { xs: 240, sm: 360, md: 500 },
          width: "100%",
          overflow: "hidden",
          mt: 1,
        }}
      >
        <CardMedia
          component="img"
          image="https://www.fastticket.live/cdn/shop/articles/Blog2_720x.png?v=1740473786"
          alt="Blog Cover"
          sx={{
            height: "100%",
            width: "100%",
            objectFit: "cover",
            filter: "brightness(0.65)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            color: "#fff",
            px: 2,
          }}
        >
          <Box>
            <Typography
              variant="h3"
              fontWeight={700}
              sx={{
                textShadow: "0px 2px 6px rgba(0,0,0,0.6)",
                fontSize: { xs: "1.75rem", md: "2.5rem" },
              }}
            >
              How to Sell More Event Tickets Online
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                mt: 2,
                fontStyle: "italic",
                color: "rgba(255,255,255,0.85)",
              }}
            >
              April 8, 2025 • by Shukan Mall
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Content */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Back Button */}
        {/* <Button
          variant="outlined"
          color="primary"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/blog")}
          sx={{
            mb: 4,
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 500,
          }}
        >
          Back to Blogs
        </Button> */}

        <Box
          elevation={1}
          sx={{
            borderRadius: 3,
            bgcolor: theme.palette.background.paper,
            // boxShadow: theme.shadows[2],
          }}
        >
          <Box
            sx={{
              color: theme.palette.text.primary,
              typography: "body1",
              lineHeight: 1.9,
              fontSize: "1.05rem",
            }}
          >
            <p>
              In today’s digital age, selling tickets online is more than just
              putting them on a website. With the right strategy, you can reach
              a larger audience and maximize your event’s success.
            </p>
            <p>
              Start by choosing a reliable platform that allows for smooth
              transactions and mobile optimization. Make sure your event page is
              visually appealing and contains all key information.
            </p>
            <p>
              Leverage social media, email marketing, and partnerships to spread
              the word. Encourage early bird offers and discounts to increase
              conversions.
            </p>
            <p>
              With consistent promotion and good customer engagement, you'll see
              a significant boost in ticket sales.
            </p>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
