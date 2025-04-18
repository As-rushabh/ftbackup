import React from "react";
import {
  Container,
  Typography,
  Box,
  CardMedia,
  Divider,
  Button,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useParams, useNavigate } from "react-router-dom";

const blogs = [];

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const blog = blogs.find((b) => b.id === id);

  return (
    <Container maxWidth="lg" sx={{ py: 0 }}>
      {/* Back Button */}
      <Button
        variant="outlined"
        sx={{ mb: 2 }}
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/blog")}
      >
        Back to Blog
      </Button>

      <Typography variant="h4" fontWeight="bold" gutterBottom>
        How to Sell More Event Tickets Online
      </Typography>

      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        April 8, 2025 • by Shukan Mall
      </Typography>

      <CardMedia
        component="img"
        image="https://actopass.co.in/cdn/shop/articles/Blog2_720x.png?v=1740473786"
        alt="Blog Cover"
        sx={{
          borderRadius: 2,
          my: 3,
          maxHeight: 500,
          objectFit: "cover",
        }}
      />

      <Divider sx={{ my: 4 }} />

      <Box sx={{ typography: "body1", lineHeight: 1.8, color: "text.primary" }}>
        <p>
          In today’s digital age, selling tickets online is more than just
          putting them on a website. With the right strategy, you can reach a
          larger audience and maximize your event’s success.
        </p>
        <p>
          Start by choosing a reliable platform that allows for smooth
          transactions and mobile optimization. Make sure your event page is
          visually appealing and contains all key information.
        </p>
        <p>
          Leverage social media, email marketing, and partnerships to spread the
          word. Encourage early bird offers and discounts to increase
          conversions.
        </p>
        <p>
          With consistent promotion and good customer engagement, you'll see a
          significant boost in ticket sales.
        </p>
      </Box>
    </Container>
  );
}
